import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import RoleBasedRoutingInfo from '../components/RoleBasedRoutingInfo';

const RoleBasedRoutingDemo = () => {
  const navigate = useNavigate();
  const [testEmail, setTestEmail] = useState('');
  const [detectedRole, setDetectedRole] = useState('');

  const testEmailRole = (email) => {
    if (!email) {
      setDetectedRole('');
      return;
    }
    
    const role = email.toLowerCase().endsWith('.co') ? 'freelancer' : 'client';
    setDetectedRole(role);
  };

  const handleEmailChange = (e) => {
    const email = e.target.value;
    setTestEmail(email);
    testEmailRole(email);
  };

  const testLogin = (email = 'password123') => {
    // Simulate login with the test email
    const role = email.toLowerCase().endsWith('.co') ? 'freelancer' : 'client';
    const dashboardRoute = role === 'freelancer' ? '/freelancer-dashboard' : '/client-dashboard';
    
    // Store test data
    localStorage.setItem('testEmail', email);
    localStorage.setItem('testRole', role);
    
    // Navigate to appropriate dashboard
    navigate(dashboardRoute);
  };

  return (
    <div className="min-h-screen bg-gray-900 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-white mb-4">
            Role-Based Routing Demo
          </h1>
          <p className="text-gray-400 mb-6">
            Test how the system automatically detects user roles based on email patterns
          </p>
        </motion.div>

        {/* Role Information */}
        <RoleBasedRoutingInfo />

        {/* Email Testing */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gray-800 rounded-xl p-6 mb-8"
        >
          <h2 className="text-xl font-bold text-white mb-4">Test Email Detection</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-pink-400 mb-2">
                Enter Email to Test
              </label>
              <input
                type="email"
                value={testEmail}
                onChange={handleEmailChange}
                placeholder="Enter email (e.g., user@gmail.com or freelancer@demo.co)"
                className="w-full px-4 py-3 rounded-lg bg-gray-700 border border-violet-600 text-white focus:ring-2 focus:ring-pink-500 outline-none"
              />
            </div>

            {detectedRole && (
              <div className="p-4 bg-gray-700/50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    detectedRole === 'freelancer' ? 'bg-pink-500' : 'bg-blue-500'
                  }`}>
                    <span className="text-white font-semibold text-sm">
                      {detectedRole === 'freelancer' ? 'F' : 'C'}
                    </span>
                  </div>
                  <div>
                    <p className="text-white font-medium">
                      Detected Role: <span className="text-pink-400">{detectedRole}</span>
                    </p>
                    <p className="text-gray-400 text-sm">
                      Will redirect to: {detectedRole === 'freelancer' ? '/freelancer-dashboard' : '/client-dashboard'}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {/* Quick Test Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-gray-800 rounded-xl p-6"
        >
          <h2 className="text-xl font-bold text-white mb-4">Quick Test</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              onClick={() => testLogin('client@demo.com')}
              className="p-4 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
            >
              <div className="text-center">
                <div className="text-2xl mb-2">👔</div>
                <h3 className="font-semibold">Test Client Login</h3>
                <p className="text-sm opacity-90">client@demo.com</p>
                <p className="text-xs opacity-75 mt-1">→ Client Dashboard</p>
              </div>
            </button>

            <button
              onClick={() => testLogin('freelancer@demo.co')}
              className="p-4 bg-pink-500 hover:bg-pink-600 text-white rounded-lg transition-colors"
            >
              <div className="text-center">
                <div className="text-2xl mb-2">👨‍💻</div>
                <h3 className="font-semibold">Test Freelancer Login</h3>
                <p className="text-sm opacity-90">freelancer@demo.co</p>
                <p className="text-xs opacity-75 mt-1">→ Freelancer Dashboard</p>
              </div>
            </button>
          </div>

          <div className="mt-6 p-4 bg-gray-700/50 rounded-lg">
            <h3 className="text-lg font-semibold text-pink-400 mb-2">Test Scenarios</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <h4 className="text-white font-medium mb-2">Client Emails:</h4>
                <ul className="text-gray-300 space-y-1">
                  <li>• john@gmail.com</li>
                  <li>• client@company.com</li>
                  <li>• user@example.org</li>
                  <li>• test@demo.net</li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-medium mb-2">Freelancer Emails:</h4>
                <ul className="text-gray-300 space-y-1">
                  <li>• dev@freelance.co</li>
                  <li>• designer@creative.co</li>
                  <li>• writer@content.co</li>
                  <li>• freelancer@demo.co</li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default RoleBasedRoutingDemo;