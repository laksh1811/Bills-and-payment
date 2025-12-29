import { useState } from "react";
import { client } from "../sanity/sanityClient";
import { auth } from "../firebase";

const AddBillModal = ({ closeModal, refreshBills }) => {
  const [billName, setBillName] = useState("");
  const [amount, setAmount] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!billName || !amount || !dueDate) {
      alert("Fill all fields");
      return;
    }

    setLoading(true);
    const userId = auth?.currentUser?.uid || localStorage.getItem("userId");
    auth.signOut();

    try {
      await client.create({
        _type: "reminders",
        title: billName,
        amount: Number(amount),
        dueDate,
        user: {
          _type: "reference",
          _ref: userId,
        },
      });

      refreshBills();
      closeModal();
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
      <div className="bg-white rounded-xl p-8 w-[400px]">
        <input
          placeholder="Bill Name"
          className="w-full mb-4 border p-2 rounded text-black"
          value={billName}
          onChange={(e) => setBillName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Amount (₹)"
          className="w-full mb-4 border p-2 rounded text-black"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <input
          type="date"
          className="w-full mb-6 border p-2 rounded text-black"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />

        <button
          onClick={handleSave}
          disabled={loading}
          className="w-full bg-slate-900 text-white py-2 rounded"
        >
          {loading ? "Saving..." : "Save Bill"}
        </button>
      </div>
    </div>
  );
};

export default AddBillModal;
