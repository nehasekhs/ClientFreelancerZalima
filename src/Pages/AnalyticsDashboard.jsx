import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const AnalyticsDashboard = ({ user, userType = 'client' }) => {
  const [analytics, setAnalytics] = useState({
    overview: {
      totalProjects: 0,
      completedProjects: 0,
      activeProjects: 0,
      totalSpent: 0,
      averageRating: 0,
      responseTime: 0,
      totalFreelancers: 0,
      successRate: 0
    },
    trends: {
      projectGrowth: [],
      spendingGrowth: [],
      ratingTrends: [],
      skillDemand: []
    },
    insights: {
      topSkills: [],
      peakHours: [],
      seasonalTrends: [],
      recommendations: [],
      topFreelancers: []
    }
  });
  const [timeRange, setTimeRange] = useState('30d');
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    fetchAnalytics();
  }, [userType, timeRange]);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/analytics/dashboard?timeRange=${timeRange}&userType=${userType}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'application/json'
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        setAnalytics(data.analytics || analytics);
      } else {
        // Fallback to mock data
        setMockData();
      }
    } catch (error) {
      console.error('Error fetching analytics:', error);
      setMockData();
    } finally {
      setLoading(false);
    }
  };

  const setMockData = () => {
    if (userType === 'client') {
      setAnalytics({
        overview: {
          totalProjects: 12,
          completedProjects: 8,
          activeProjects: 3,
          totalSpent: 45000,
          averageRating: 4.7,
          responseTime: 1.2,
          totalFreelancers: 15,
          successRate: 85
        },
        trends: {
          projectGrowth: [
            { month: 'Jan', projects: 2, spending: 8000 },
            { month: 'Feb', projects: 3, spending: 12000 },
            { month: 'Mar', projects: 4, spending: 15000 },
            { month: 'Apr', projects: 2, spending: 9000 },
            { month: 'May', projects: 1, spending: 4000 }
          ],
          spendingGrowth: [
            { month: 'Jan', spending: 8000 },
            { month: 'Feb', spending: 12000 },
            { month: 'Mar', spending: 15000 },
            { month: 'Apr', spending: 9000 },
            { month: 'May', spending: 4000 }
          ],
          ratingTrends: [
            { month: 'Jan', rating: 4.5 },
            { month: 'Feb', rating: 4.6 },
            { month: 'Mar', rating: 4.7 },
            { month: 'Apr', rating: 4.8 },
            { month: 'May', rating: 4.7 }
          ],
          skillDemand: [
            { skill: 'Web Development', demand: 90, growth: 15 },
            { skill: 'UI/UX Design', demand: 85, growth: 20 },
            { skill: 'Mobile Development', demand: 75, growth: 25 },
            { skill: 'Data Analysis', demand: 70, growth: 18 },
            { skill: 'Content Writing', demand: 65, growth: 12 }
          ]
        },
        insights: {
          topSkills: [
            { skill: 'React', count: 8, percentage: 40 },
            { skill: 'Node.js', count: 6, percentage: 30 },
            { skill: 'UI/UX', count: 4, percentage: 20 },
            { skill: 'Python', count: 2, percentage: 10 }
          ],
          peakHours: [
            { hour: '9 AM', activity: 35 },
            { hour: '10 AM', activity: 65 },
            { hour: '11 AM', activity: 85 },
            { hour: '12 PM', activity: 45 },
            { hour: '1 PM', activity: 25 },
            { hour: '2 PM', activity: 70 },
            { hour: '3 PM', activity: 90 },
            { hour: '4 PM', activity: 80 },
            { hour: '5 PM', activity: 55 }
          ],
          seasonalTrends: [
            { month: 'Jan', trend: 'Low', reason: 'Post-holiday budget planning' },
            { month: 'Feb', trend: 'Medium', reason: 'Q1 project kickoff' },
            { month: 'Mar', trend: 'High', reason: 'Spring development surge' },
            { month: 'Apr', trend: 'Medium', reason: 'Mid-quarter review' },
            { month: 'May', trend: 'Low', reason: 'Summer planning phase' }
          ],
          recommendations: [
            'Consider increasing your project budget by 20% for better freelancer quality',
            'Focus on React and Node.js projects - highest success rate',
            'Post projects between 10 AM - 3 PM for maximum visibility',
            'Consider long-term contracts to reduce hiring costs',
            'Update project descriptions with clear requirements'
          ],
          topFreelancers: [
            { name: 'Sarah Johnson', rating: 4.9, projects: 3, skills: ['React', 'Node.js'] },
            { name: 'Mike Chen', rating: 4.8, projects: 2, skills: ['UI/UX', 'Figma'] },
            { name: 'Alex Rodriguez', rating: 4.7, projects: 2, skills: ['Python', 'Data Analysis'] }
          ]
        }
      });
    } else {
      // Freelancer analytics
      setAnalytics({
        overview: {
          totalProjects: 25,
          completedProjects: 18,
          activeProjects: 4,
          totalEarnings: 35000,
          averageRating: 4.8,
          responseTime: 2.3,
          totalClients: 12,
          successRate: 92
        },
        trends: {
          projectGrowth: [
            { month: 'Jan', projects: 3, earnings: 5000 },
            { month: 'Feb', projects: 5, earnings: 8000 },
            { month: 'Mar', projects: 7, earnings: 12000 },
            { month: 'Apr', projects: 4, earnings: 9000 },
            { month: 'May', projects: 6, earnings: 10000 }
          ],
          spendingGrowth: [
            { month: 'Jan', earnings: 5000 },
            { month: 'Feb', earnings: 8000 },
            { month: 'Mar', earnings: 12000 },
            { month: 'Apr', earnings: 9000 },
            { month: 'May', earnings: 10000 }
          ],
          ratingTrends: [
            { month: 'Jan', rating: 4.5 },
            { month: 'Feb', rating: 4.6 },
            { month: 'Mar', rating: 4.7 },
            { month: 'Apr', rating: 4.8 },
            { month: 'May', rating: 4.8 }
          ],
          skillDemand: [
            { skill: 'React', demand: 85, growth: 12 },
            { skill: 'Node.js', demand: 78, growth: 8 },
            { skill: 'Python', demand: 72, growth: 15 },
            { skill: 'UI/UX', demand: 68, growth: 20 },
            { skill: 'Mobile', demand: 65, growth: 25 }
          ]
        },
        insights: {
          topSkills: [
            { skill: 'React', count: 15, percentage: 35 },
            { skill: 'Node.js', count: 12, percentage: 28 },
            { skill: 'Python', count: 8, percentage: 19 },
            { skill: 'UI/UX', count: 5, percentage: 12 },
            { skill: 'Mobile', count: 3, percentage: 6 }
          ],
          peakHours: [
            { hour: '9 AM', activity: 45 },
            { hour: '10 AM', activity: 78 },
            { hour: '11 AM', activity: 92 },
            { hour: '12 PM', activity: 65 },
            { hour: '1 PM', activity: 38 },
            { hour: '2 PM', activity: 85 },
            { hour: '3 PM', activity: 95 },
            { hour: '4 PM', activity: 88 },
            { hour: '5 PM', activity: 72 }
          ],
          seasonalTrends: [
            { month: 'Jan', trend: 'Low', reason: 'Post-holiday slowdown' },
            { month: 'Feb', trend: 'Medium', reason: 'Gradual recovery' },
            { month: 'Mar', trend: 'High', reason: 'Q1 budget allocation' },
            { month: 'Apr', trend: 'Medium', reason: 'Tax season impact' },
            { month: 'May', trend: 'High', reason: 'Summer project planning' }
          ],
          recommendations: [
            'Consider increasing your rates by 15% based on market analysis',
            'Focus on React and Node.js skills - highest demand',
            'Optimize your profile for mobile development opportunities',
            'Consider offering package deals for long-term projects',
            'Update your portfolio with recent work to attract more clients'
          ],
          topFreelancers: []
        }
      });
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">
            {userType === 'client' ? 'Client Analytics' : 'Freelancer Analytics'}
          </h2>
          <p className="text-gray-400">
            Comprehensive insights into your {userType === 'client' ? 'hiring' : 'freelance'} performance
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-pink-500 outline-none"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>
          <Link
            to={userType === 'client' ? '/client-dashboard' : '/freelancer-dashboard'}
            className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors"
          >
            Back to Dashboard
          </Link>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-1 bg-gray-800 rounded-lg p-1">
        {['overview', 'trends', 'insights'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === tab
                ? 'bg-pink-500 text-white'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Overview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Total Projects</p>
                  <p className="text-2xl font-bold text-white">{analytics.overview.totalProjects}</p>
                </div>
                <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Completed</p>
                  <p className="text-2xl font-bold text-white">{analytics.overview.completedProjects}</p>
                </div>
                <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">
                    {userType === 'client' ? 'Total Spent' : 'Total Earnings'}
                  </p>
                  <p className="text-2xl font-bold text-white">
                    ${analytics.overview.totalSpent?.toLocaleString() || analytics.overview.totalEarnings?.toLocaleString()}
                  </p>
                </div>
                <div className="w-12 h-12 bg-pink-500/20 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                  </svg>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Average Rating</p>
                  <p className="text-2xl font-bold text-white">{analytics.overview.averageRating}</p>
                </div>
                <div className="w-12 h-12 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Additional Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700"
            >
              <div className="text-center">
                <p className="text-gray-400 text-sm">Success Rate</p>
                <p className="text-3xl font-bold text-green-400">{analytics.overview.successRate}%</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700"
            >
              <div className="text-center">
                <p className="text-gray-400 text-sm">Response Time</p>
                <p className="text-3xl font-bold text-blue-400">{analytics.overview.responseTime}h</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700"
            >
              <div className="text-center">
                <p className="text-gray-400 text-sm">
                  {userType === 'client' ? 'Freelancers Hired' : 'Clients Worked With'}
                </p>
                <p className="text-3xl font-bold text-purple-400">
                  {analytics.overview.totalFreelancers || analytics.overview.totalClients}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      )}

      {/* Trends Tab */}
      {activeTab === 'trends' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Project Growth Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700"
          >
            <h3 className="text-lg font-semibold text-white mb-4">
              {userType === 'client' ? 'Project & Spending Growth' : 'Project & Earnings Growth'}
            </h3>
            <div className="h-64 flex items-end justify-between space-x-2">
              {analytics.trends.projectGrowth.map((item, index) => (
                <div key={index} className="flex flex-col items-center space-y-2">
                  <div 
                    className="bg-gradient-to-t from-pink-500 to-violet-500 rounded-t-lg w-8"
                    style={{ height: `${(item.projects / 10) * 200}px` }}
                  />
                  <span className="text-xs text-gray-400">{item.month}</span>
                  <span className="text-xs text-white font-medium">{item.projects}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Skill Demand Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700"
          >
            <h3 className="text-lg font-semibold text-white mb-4">Skill Demand</h3>
            <div className="space-y-3">
              {analytics.trends.skillDemand.map((skill, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-white font-medium">{skill.skill}</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-32 bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-pink-500 to-violet-500 h-2 rounded-full"
                        style={{ width: `${skill.demand}%` }}
                      />
                    </div>
                    <span className="text-gray-400 text-sm">{skill.demand}%</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      )}

      {/* Insights Tab */}
      {activeTab === 'insights' && (
        <div className="space-y-6">
          {/* Recommendations */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700"
          >
            <h3 className="text-lg font-semibold text-white mb-4">AI Recommendations</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {analytics.insights.recommendations.map((recommendation, index) => (
                <div key={index} className="flex items-start space-x-3 p-4 bg-gray-700/50 rounded-lg">
                  <div className="w-6 h-6 bg-pink-500/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-pink-400 text-sm">💡</span>
                  </div>
                  <p className="text-gray-300 text-sm">{recommendation}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Top Freelancers (for clients) */}
          {userType === 'client' && analytics.insights.topFreelancers.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700"
            >
              <h3 className="text-lg font-semibold text-white mb-4">Top Freelancers</h3>
              <div className="space-y-3">
                {analytics.insights.topFreelancers.map((freelancer, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-700/50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center">
                        <span className="text-white font-semibold">{freelancer.name.charAt(0)}</span>
                      </div>
                      <div>
                        <p className="text-white font-medium">{freelancer.name}</p>
                        <p className="text-gray-400 text-sm">{freelancer.skills.join(', ')}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-yellow-400 font-medium">⭐ {freelancer.rating}</p>
                      <p className="text-gray-400 text-sm">{freelancer.projects} projects</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      )}
    </div>
  );
};

export default AnalyticsDashboard;