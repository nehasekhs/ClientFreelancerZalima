import React from "react";
import axios from "axios";

function FreelancerCard({ freelancer, onHire, onOverview }) {

  const checkouthandler = async () => {
    try {
      const amount = freelancer.amount* 100; // ⭐ use hourly pay

      const { data: { key } } = await axios.get("http://localhost:5000/api/getkey");

      const { data: { order } } = await axios.post(
        "http://localhost:5000/checkout",
        { amount }
      );

      const options = {
        key,
        amount: order.amount,
        currency: "INR",
        name: "Hire Freelancer",
        description: "Freelancer Hiring Payment",
        image: freelancer.photo,
        order_id: order.id,

        callback_url: "http://localhost:5000/paymentverification",

        prefill: {
          name: freelancer.name,
          email: "client@gmail.com",
          contact: "9876543210",
        },

        theme: { color: "#ff4d8d" },
      };

      const razor = new window.Razorpay(options);
      razor.open();
    } catch (error) {
      console.log("Payment Error:", error);
    }
  };

  return (
    <div className="bg-gray-900/80 border border-gray-700 rounded-2xl p-6 flex gap-6">
      <img
        src={freelancer?.photo}
        alt={freelancer?.name}
        className="w-28 h-28 rounded-xl object-cover border border-gray-700"
      />

      <div className="flex-1">
        <h2 className="text-2xl font-bold text-white">{freelancer?.name}</h2>
        <p className="text-pink-300 font-medium">{freelancer?.title}</p>

        <button
          onClick={checkouthandler}
          className="px-4 py-2 bg-gradient-to-r from-pink-500 to-violet-600 text-white rounded-lg"
        >
          Hire for ₹{freelancer?.hourlyRate}
        </button>

        <button
          onClick={() => onOverview(freelancer)}
          className="px-5 py-3 mt-2 rounded-lg bg-gray-800 text-gray-200 border border-gray-700 hover:bg-gray-700"
        >
          Overview
        </button>
      </div>
    </div>
  );
}

export default FreelancerCard;
