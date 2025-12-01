import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const RazorpayPaymentStatus = ({ payment, onClose }) => {
  const [paymentDetails, setPaymentDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (payment?.razorpayPaymentId) {
      fetchPaymentDetails();
    } else {
      setLoading(false);
    }
  }, [payment]);

  const fetchPaymentDetails = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/razorpay/${payment._id}/details`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        setPaymentDetails(data);
      }
    } catch (error) {
      console.error('Error fetching payment details:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Escrowed': return 'text-yellow-400';
      case 'Released': return 'text-green-400';
      case 'Refunded': return 'text-red-400';
      case 'Disputed': return 'text-orange-400';
      default: return 'text-gray-400';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Escrowed': return '⏳';
      case 'Released': return '✅';
      case 'Refunded': return '↩';
      case 'Disputed': return '⚠';
      default: return '⏸';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-pink-500"></div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gray-800 rounded-xl p-6 max-w-2xl w-full"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">Payment Status</h2>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-white"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="space-y-6">
        {/* Payment Status */}
        <div className="bg-gray-700/50 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <span className="text-gray-300">Status:</span>
            <span className={`font-semibold ${getStatusColor(payment.status)}`}>
              {getStatusIcon(payment.status)} {payment.status}
            </span>
          </div>
        </div>

        {/* Payment Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gray-700/50 rounded-lg p-4">
            <h3 className="text-white font-medium mb-3">Payment Information</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Amount:</span>
                <span className="text-white">₹{payment.amount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Currency:</span>
                <span className="text-white">{payment.currency}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Method:</span>
                <span className="text-white">{payment.paymentMethod}</span>
              </div>
              {payment.razorpayPaymentId && (
                <div className="flex justify-between">
                  <span className="text-gray-400">Payment ID:</span>
                  <span className="text-white font-mono text-xs">{payment.razorpayPaymentId}</span>
                </div>
              )}
            </div>
          </div>

          <div className="bg-gray-700/50 rounded-lg p-4">
            <h3 className="text-white font-medium mb-3">Fee Breakdown</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Platform Fee:</span>
                <span className="text-gray-400">-₹{payment.fees.platformFee.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Processing Fee:</span>
                <span className="text-gray-400">-₹{payment.fees.processingFee.toFixed(2)}</span>
              </div>
              <hr className="border-gray-600" />
              <div className="flex justify-between font-semibold">
                <span className="text-pink-400">Freelancer Receives:</span>
                <span className="text-pink-400">₹{payment.fees.freelancerAmount.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Razorpay Details */}
        {paymentDetails?.razorpayDetails && (
          <div className="bg-gray-700/50 rounded-lg p-4">
            <h3 className="text-white font-medium mb-3">Razorpay Details</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Order ID:</span>
                <span className="text-white font-mono text-xs">{paymentDetails.razorpayDetails.order_id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Payment Status:</span>
                <span className="text-white">{paymentDetails.razorpayDetails.status}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Method:</span>
                <span className="text-white">{paymentDetails.razorpayDetails.method}</span>
              </div>
              {paymentDetails.razorpayDetails.created_at && (
                <div className="flex justify-between">
                  <span className="text-gray-400">Created:</span>
                  <span className="text-white">
                    {new Date(paymentDetails.razorpayDetails.created_at * 1000).toLocaleString()}
                  </span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Milestone Information */}
        {payment.milestone && (
          <div className="bg-gray-700/50 rounded-lg p-4">
            <h3 className="text-white font-medium mb-3">Milestone Information</h3>
            <div className="space-y-2 text-sm">
              <div>
                <span className="text-gray-400">Title:</span>
                <span className="text-white ml-2">{payment.milestone.title}</span>
              </div>
              {payment.milestone.description && (
                <div>
                  <span className="text-gray-400">Description:</span>
                  <span className="text-white ml-2">{payment.milestone.description}</span>
                </div>
              )}
              {payment.milestone.dueDate && (
                <div>
                  <span className="text-gray-400">Due Date:</span>
                  <span className="text-white ml-2">
                    {new Date(payment.milestone.dueDate).toLocaleDateString()}
                  </span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex space-x-4">
          {payment.status === 'Escrowed' && (
            <button className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors">
              Release Payment
            </button>
          )}
          {payment.status === 'Escrowed' && (
            <button className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors">
              Request Refund
            </button>
          )}
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default RazorpayPaymentStatus;