import React from 'react';
import { motion } from 'framer-motion';

const RoleBasedRoutingInfo = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gray-800 rounded-xl p-6 mb-8"
    >
      <h2 className="text-xl font-bold text-white mb-4">Role-Based Routing System</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gray-700/50 rounded-lg p-4">
          <h3 className="text-lg font-semibold text-pink-400 mb-3">Client Users</h3>
          <ul className="text-gray-300 space-y-2 text-sm">
            <li>• <strong>Email Pattern:</strong> Any email (except .co)</li>
            <li>• <strong>Examples:</strong> john@gmail.com, client@company.com</li>
            <li>• <strong>Redirects to:</strong> /client-dashboard</li>
            <li>• <strong>Features:</strong> Hire freelancers, post projects, manage payments</li>
          </ul>
        </div>
        
        <div className="bg-gray-700/50 rounded-lg p-4">
          <h3 className="text-lg font-semibold text-pink-400 mb-3">Freelancer Users</h3>
          <ul className="text-gray-300 space-y-2 text-sm">
            <li>• <strong>Email Pattern:</strong> Emails ending with .co</li>
            <li>• <strong>Examples:</strong> freelancer@demo.co, dev@freelance.co</li>
            <li>• <strong>Redirects to:</strong> /freelancer-dashboard</li>
            <li>• <strong>Features:</strong> Find work, build portfolio, get paid</li>
          </ul>
        </div>
      </div>
      
      <div className="mt-6 p-4 bg-gray-700/50 rounded-lg">
        <h3 className="text-lg font-semibold text-pink-400 mb-2">How It Works</h3>
        <ol className="text-gray-300 space-y-2 text-sm">
          <li>1. <strong>Signup:</strong> User enters email → System auto-detects role</li>
          <li>2. <strong>Login:</strong> System checks email pattern → Determines user type</li>
          <li>3. <strong>Redirect:</strong> User is sent to appropriate dashboard</li>
          <li>4. <strong>Default:</strong> All non-.co emails default to client role</li>
        </ol>
      </div>
      
      <div className="mt-4 p-4 bg-pink-500/10 border border-pink-500/20 rounded-lg">
        <h3 className="text-lg font-semibold text-pink-400 mb-2">Demo Accounts</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-gray-300"><strong>Client:</strong> client@demo.com / password123</p>
            <p className="text-gray-400 text-xs">→ Redirects to Client Dashboard</p>
          </div>
          <div>
            <p className="text-gray-300"><strong>Freelancer:</strong> freelancer@demo.co / password123</p>
            <p className="text-gray-400 text-xs">→ Redirects to Freelancer Dashboard</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default RoleBasedRoutingInfo;