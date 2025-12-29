import { useEffect, useState } from "react";
import { client } from "../sanity/sanityClient";
import AddBillModal from "./AddBillModal";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";

const Bills = () => {
  const navigate = useNavigate();

  const [bills, setBills] = useState([]);
  const [open, setOpen] = useState(false);
  const userId = auth?.currentUser?.uid || localStorage.getItem("userId");

  // Fetch bills
  const fetchBills = async () => {
    console.log(userId);
    const query = `*[_type == "reminders" && user._ref == "${userId}"] | order(dueDate asc)`;
    console.log(query);
    const data = await client.fetch(query, { userId });
    setBills(data);
  };

  useEffect(() => {
    fetchBills();
  }, []);
  const Logout = async () => {
    await auth.signOut();
    localStorage.removeItem("userId");
    navigate("/");
  };

  const isPastDate = (date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return new Date(date) < today;
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <div className="p-14 flex justify-between items-center">
        <h1 className="text-6xl font-bold">Check Bills</h1>

        <div>
          <button
            onClick={() => setOpen(true)}
            className="btn btn-wide bg-white text-slate-900 hover:bg-gray-400 mb-3"
          >
            Add Your Bills
          </button>
          <button
            onClick={Logout}
            className="btn btn-wide bg-white text-slate-900 hover:bg-gray-400 pr-10"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Bills Table */}
      <div className="overflow-x-auto rounded-box border border-base-content/5 bg-gray-700 text-white m-10">
        <div className="rounded-xl p-6">
          <div className="grid grid-cols-4 py-3 border-b border-gray-700 font-bold text-white">
            <span>No</span>
            <span>Bill Name</span>
            <span>Amount</span>
            <span>Due Date</span>
          </div>
          {bills.map((bill, index) => (
            <div
              key={bill._id}
              className={`grid grid-cols-4 py-2 ${
                isPastDate(bill.dueDate)
                  ? "text-red-500 font-semibold"
                  : "text-white"
              }`}
            >
              <span>{index + 1}</span>
              <span>{bill.title}</span>
              <span>₹{bill.amount}</span>
              <span>{bill.dueDate}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ✅ React Modal */}
      {open && (
        <AddBillModal
          closeModal={() => setOpen(false)}
          refreshBills={fetchBills}
        />
      )}
    </div>
  );
};

export default Bills;
