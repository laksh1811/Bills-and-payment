"use client";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div
      className="w-screen h-screen bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/image.png')" }}
    >
      {/* Your dashboard content here */}
      <div className="px-20 py-20">
        <div
          className="relative bg-white/20 backdrop-blur-xl
        border border-black/30
        p-10 rounded-3xl shadow-2xl
        w-[380px] text-center
        transition-transform duration-300
        hover:scale-105 items-center justify-center px-10  mb-5"
        >
          <h1 className="text-3xl font-extrabold text-white mb-5 ">
            Add Bills & Payments
          </h1>
          <button
            onClick={() => navigate("/add")}
            className="group flex items-center justify-center gap-3
          w-full py-3 rounded-xl font-semibold
          bg-white text-gray-700
          shadow-lg
          transition-all duration-300
          hover:bg-gradient-to-r hover:from-blue-500 hover:to-black
          hover:text-white hover:shadow-2xl mb-7"
          >
            Add
          </button>
        </div>
        <div
          className="relative bg-white/20 backdrop-blur-xl
        border border-black/30
        p-10 rounded-3xl shadow-2xl
        w-[380px] text-center
        transition-transform duration-300
        hover:scale-105"
        >
          <h1 className="text-3xl font-extrabold text-white mb-5">
            Check Bills & Payments
          </h1>

          <button
            onClick={() => navigate("/check")}
            className="group flex items-center justify-center gap-3
          w-full py-3 rounded-xl font-semibold
          bg-white text-gray-700
          shadow-lg
          transition-all duration-300
          hover:bg-gradient-to-r hover:from-blue-500 hover:to-black
          hover:text-white hover:shadow-2xl mb-7"
          >
            Check
          </button>
        </div>
      </div>
    </div>
  );
}
export default Dashboard;
