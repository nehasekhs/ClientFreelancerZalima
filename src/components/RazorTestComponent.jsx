import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { createRazorpayOrder, openRazorpayCheckout } from '../utils/razorpay';

const RazorpayTestComponent = () => {
  const [loading, setLoading] = useState(false);
  const [testData, setTestData] = useState({
    amount: '100',
    projectTitle: 'Test Project',
    freelancerName: 'Test Freelancer',
    freelancerEmail: 'test@example.com'
  });

  const handleTestPayment = async () => {
    setLoading(true);
    
    try {
      // Create test payment data
      const paymentData = {
        projectId: '507f1f77bcf86cd799439011', // Mock ObjectId
        freelancerId: '507f1f77bcf86cd799439012', // Mock ObjectId
        amount: parseFloat(testData.amount),
        paymentMethod: 'Razorpay',
        milestone: {
          title: 'Test Milestone',
          description: 'This is a test payment for Razorpay integration',
          dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
        },
        autoRelease: false,
        autoReleaseDays: 7
      };

      // Create Razorpay order
      const orderData = await createRazorpayOrder(paymentData);
      
      // Open Razorpay checkout
      await openRazorpayCheckout(orderData, {
        customerName: testData.freelancerName,
        customerEmail: testData.freelancerEmail,
        onSuccess: (verificationResult) => {
          console.log('✅ Test payment successful:', verificationResult);
          alert('Test payment successful! Check console for details.');
          setLoading(false);
        },
        onError: (error) => {
          console.error('❌ Test payment failed:', error);
          alert('Test payment failed: ' + error.message);
          setLoading(false);
        },
        onDismiss: () => {
          console.log('Test payment modal dismissed');
          setLoading(false);
        }
      });
      
    } catch (error) {
      console.error('Error in test payment:', error);
      alert('Test payment error: ' + error.message);
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gray-800 rounded-xl p-6 max-w-md mx-auto"
    >
      <h2 className="text-2xl font-bold text-white mb-6 text-center">
        Razorpay Integration Test
      </h2>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-pink-400 mb-2">
            Amount (₹)
          </label>
          <input
            type="number"
            value={testData.amount}
            onChange={(e) => setTestData({...testData, amount: e.target.value})}
            className="w-full px-4 py-3 rounded-lg bg-gray-700 border border-violet-600 text-white focus:ring-2 focus:ring-pink-500 outline-none"
            placeholder="Enter test amount"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-pink-400 mb-2">
            Project Title
          </label>
          <input
            type="text"
            value={testData.projectTitle}
            onChange={(e) => setTestData({...testData, projectTitle: e.target.value})}
            className="w-full px-4 py-3 rounded-lg bg-gray-700 border border-violet-600 text-white focus:ring-2 focus:ring-pink-500 outline-none"
            placeholder="Enter project title"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-pink-400 mb-2">
            Freelancer Name
          </label>
          <input
            type="text"
            value={testData.freelancerName}
            onChange={(e) => setTestData({...testData, freelancerName: e.target.value})}
            className="w-full px-4 py-3 rounded-lg bg-gray-700 border border-violet-600 text-white focus:ring-2 focus:ring-pink-500 outline-none"
            placeholder="Enter freelancer name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-pink-400 mb-2">
            Freelancer Email
          </label>
          <input
            type="email"
            value={testData.freelancerEmail}
            onChange={(e) => setTestData({...testData, freelancerEmail: e.target.value})}
            className="w-full px-4 py-3 rounded-lg bg-gray-700 border border-violet-600 text-white focus:ring-2 focus:ring-pink-500 outline-none"
            placeholder="Enter freelancer email"
          />
        </div>

        <button
          onClick={handleTestPayment}
          disabled={loading || !testData.amount}
          className="w-full px-6 py-3 bg-pink-500 hover:bg-pink-600 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg transition-colors font-medium"
        >
          {loading ? 'Processing...' : 'Test Razorpay Payment'}
        </button>

        <div className="text-center text-sm text-gray-400">
          <p>This will open Razorpay checkout modal</p>
          <p>Use test credentials for testing</p>
        </div>
      </div>

      <div className="mt-6 p-4 bg-gray-700/50 rounded-lg">
        <h3 className="text-white font-medium mb-2">Test Credentials</h3>
        <div className="text-sm text-gray-300 space-y-1">
          <p><strong>Card:</strong> 4111 1111 1111 1111</p>
          <p><strong>CVV:</strong> Any 3 digits</p>
          <p><strong>Expiry:</strong> Any future date</p>
          <p><strong>UPI:</strong> success@razorpay</p>
        </div>
      </div>
    </motion.div>
  );
};

export default RazorpayTestComponent;