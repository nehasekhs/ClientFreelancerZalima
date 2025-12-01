import axios from "axios";
import { useState } from "react";

function Payment({ amount }) {
  const [loading, setLoading] = useState(false);

  const checkoutHandler = async () => {
    try {
      const { data: { key } } = await axios.get("http://localhost:5000/api/getkey");

      const { data: { order } } = await axios.post(
        "http://localhost:5000/api/checkout",
        { amount,userId:"12345" }
      );

      const options = {
        key,
        amount: order.amount,
        currency: "INR",
        name: "Freelancer App",
        description: "Payment for Service",
        order_id: order.id,

        handler: async function (response) {
          await axios.post("http://localhost:5000/api/payment/verify", {
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
          });

          // Show success animation before redirect
          setLoading(true);

          setTimeout(() => {
            window.location.href = `/payment-success?reference=${response.razorpay_payment_id}`;
          }, 1500);
        },

        prefill: {
          name: "Client User",
          email: "client@example.com",
          contact: "9876543210",
        },

        theme: { color: "#8B5CF6" },
      };

      const razor = new window.Razorpay(options);
      razor.open();
    } catch (error) {
      console.error("Payment Error:", error);
      alert("Something went wrong!");
    }
  };

  return (
    <>
      {/* Beautiful Animated Loader */}
      {loading && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-2xl shadow-2xl text-center animate-fadeIn">
            <div className="animate-bounce">
              <svg width="90" height="90" viewBox="0 0 24 24" fill="none"
                className="text-green-500 mx-auto">
                <path d="M20 6L9 17L4 12" stroke="green" strokeWidth="2.5"
                  strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h2 className="mt-4 text-xl font-bold text-gray-700">
              Payment Verified!
            </h2>
            <p className="text-gray-500 text-sm mt-1">
              Redirecting to success page...
            </p>
          </div>
        </div>
      )}

      <button
        onClick={checkoutHandler}
        className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
      >
        Pay ₹{amount}
      </button>
    </>
  );
}

export default Payment;
