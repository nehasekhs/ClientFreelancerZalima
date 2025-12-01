import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';

const ClientProjects = () => {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/projects/client`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        const data = await response.json();
        setProjects(data.projects || []);
      } else {
        // Fallback to mock data
        setMockData();
      }
    } catch (error) {
      console.error('Error fetching projects:', error);
      setMockData();
    } finally {
      setLoading(false);
    }
  };

  const setMockData = () => {
    setProjects([
      {
        id: 1,
        title: 'E-commerce Website Development',
        description: 'Build a modern e-commerce platform with React and Node.js',
        status: 'In Progress',
        budget: 15000,
        deadline: '2024-02-15',
        createdAt: '2024-01-01',
        freelancer: {
          id: 1,
          name: 'Sarah Johnson',
          avatar: null,
          rating: 4.9,
          skills: ['React', 'Node.js', 'MongoDB']
        },
        progress: 65,
        proposals: 12,
        category: 'Web Development',
        skills: ['React', 'Node.js', 'MongoDB', 'Stripe'],
        milestones: [
          { title: 'Design Phase', status: 'Completed', dueDate: '2024-01-15' },
          { title: 'Frontend Development', status: 'In Progress', dueDate: '2024-02-01' },
          { title: 'Backend Development', status: 'Pending', dueDate: '2024-02-10' },
          { title: 'Testing & Deployment', status: 'Pending', dueDate: '2024-02-15' }
        ]
      },
      {
        id: 2,
        title: 'Mobile App UI/UX Design',
        description: 'Design a modern mobile app interface for a fitness tracking app',
        status: 'Completed',
        budget: 8000,
        deadline: '2024-01-30',
        createdAt: '2023-12-15',
        freelancer: {
          id: 2,
          name: 'Mike Chen',
          avatar: null,
          rating: 4.8,
          skills: ['Figma', 'Adobe XD', 'Sketch']
        },
        progress: 100,
        proposals: 8,
        category: 'UI/UX Design',
        skills: ['Figma', 'Adobe XD', 'Mobile Design'],
        milestones: [
          { title: 'Wireframes', status: 'Completed', dueDate: '2024-01-10' },
          { title: 'Visual Design', status: 'Completed', dueDate: '2024-01-20' },
          { title: 'Prototype', status: 'Completed', dueDate: '2024-01-30' }
        ]
      },
      {
        id: 3,
        title: 'Data Analysis Dashboard',
        description: 'Create an interactive dashboard for business analytics using Python and Tableau',
        status: 'Pending',
        budget: 12000,
        deadline: '2024-03-01',
        createdAt: '2024-01-20',
        freelancer: null,
        progress: 0,
        proposals: 5,
        category: 'Data Analysis',
        skills: ['Python', 'Tableau', 'SQL', 'Data Visualization'],
        milestones: [
          { title: 'Data Collection', status: 'Pending', dueDate: '2024-02-15' },
          { title: 'Analysis & Modeling', status: 'Pending', dueDate: '2024-02-25' },
          { title: 'Dashboard Development', status: 'Pending', dueDate: '2024-03-01' }
        ]
      },
      {
        id: 4,
        title: 'Content Marketing Strategy',
        description: 'Develop a comprehensive content marketing strategy for a SaaS startup',
        status: 'In Progress',
        budget: 6000,
        deadline: '2024-02-28',
        createdAt: '2024-01-10',
        freelancer: {
          id: 3,
          name: 'Alex Rodriguez',
          avatar: null,
          rating: 4.7,
          skills: ['Content Writing', 'SEO', 'Social Media']
        },
        progress: 30,
        proposals: 15,
        category: 'Content Writing',
        skills: ['Content Writing', 'SEO', 'Social Media', 'Marketing'],
        milestones: [
          { title: 'Strategy Planning', status: 'Completed', dueDate: '2024-01-25' },
          { title: 'Content Creation', status: 'In Progress', dueDate: '2024-02-15' },
          { title: 'SEO Optimization', status: 'Pending', dueDate: '2024-02-28' }
        ]
      }
    ]);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed': return 'text-green-400 bg-green-400/20';
      case 'In Progress': return 'text-blue-400 bg-blue-400/20';
      case 'Pending': return 'text-yellow-400 bg-yellow-400/20';
      case 'Cancelled': return 'text-red-400 bg-red-400/20';
      default: return 'text-gray-400 bg-gray-400/20';
    }
  };

  const filteredProjects = projects.filter(project => {
    const matchesFilter = filter === 'all' || project.status.toLowerCase().replace(' ', '') === filter;
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handleProjectAction = (projectId, action) => {
    // Handle project actions like edit, delete, etc.
    console.log(`Action: ${action} on project: ${projectId}`);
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
          <h1 className="text-3xl font-bold text-white">My Projects</h1>
          <p className="text-gray-400">Manage and track your project postings</p>
        </div>
        <Link
          to="/post-project"
          className="px-6 py-3 bg-gradient-to-r from-pink-500 to-violet-600 text-white rounded-lg hover:from-pink-600 hover:to-violet-700 transition-all duration-200 font-medium"
        >
          Post New Project
        </Link>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1">
          <input
            type="text"
            placeholder="Search projects..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-pink-500 outline-none"
          />
        </div>
        <div className="flex space-x-2">
          {['all', 'pending', 'inprogress', 'completed'].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === status
                  ? 'bg-pink-500 text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              {status === 'all' ? 'All' : status === 'inprogress' ? 'In Progress' : status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredProjects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700"
          >
            {/* Project Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-white mb-2">{project.title}</h3>
                <p className="text-gray-400 text-sm mb-3">{project.description}</p>
                <div className="flex items-center space-x-4 text-sm text-gray-400">
                  <span>Budget: ${project.budget.toLocaleString()}</span>
                  <span>Deadline: {new Date(project.deadline).toLocaleDateString()}</span>
                  <span>{project.proposals} proposals</span>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                {project.status}
              </span>
            </div>

            {/* Progress Bar */}
            <div className="mb-4">
              <div className="flex items-center justify-between text-sm text-gray-400 mb-2">
                <span>Progress</span>
                <span>{project.progress}%</span>
              </div>
              <div className="w-full bg-gray-600 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-pink-500 to-violet-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${project.progress}%` }}
                />
              </div>
            </div>

            {/* Freelancer Info */}
            {project.freelancer ? (
              <div className="flex items-center space-x-3 mb-4 p-3 bg-gray-700/50 rounded-lg">
                <div className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold">
                    {project.freelancer.name.charAt(0)}
                  </span>
                </div>
                <div className="flex-1">
                  <h4 className="text-white font-medium">{project.freelancer.name}</h4>
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center space-x-1">
                      <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <span className="text-yellow-400 text-sm font-medium">{project.freelancer.rating}</span>
                    </div>
                    <span className="text-gray-400 text-sm">•</span>
                    <span className="text-gray-400 text-sm">{project.freelancer.skills.slice(0, 2).join(', ')}</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mb-4 p-3 bg-gray-700/50 rounded-lg">
                <p className="text-gray-400 text-sm">No freelancer assigned yet</p>
              </div>
            )}

            {/* Skills */}
            <div className="mb-4">
              <div className="flex flex-wrap gap-2">
                {project.skills.map((skill, index) => (
                  <span key={index} className="px-2 py-1 bg-gray-700 text-gray-300 text-xs rounded">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Milestones */}
            <div className="mb-4">
              <h4 className="text-white font-medium mb-2">Milestones</h4>
              <div className="space-y-2">
                {project.milestones.slice(0, 3).map((milestone, index) => (
                  <div key={index} className="flex items-center justify-between text-sm">
                    <span className="text-gray-300">{milestone.title}</span>
                    <span className={`px-2 py-1 rounded text-xs ${getStatusColor(milestone.status)}`}>
                      {milestone.status}
                    </span>
                  </div>
                ))}
                {project.milestones.length > 3 && (
                  <p className="text-gray-400 text-xs">+{project.milestones.length - 3} more milestones</p>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex space-x-2">
              <button
                onClick={() => handleProjectAction(project.id, 'view')}
                className="flex-1 px-3 py-2 bg-gray-700 hover:bg-gray-600 text-white text-sm rounded-lg transition-colors"
              >
                View Details
              </button>
              <button
                onClick={() => handleProjectAction(project.id, 'edit')}
                className="px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-lg transition-colors"
              >
                Edit
              </button>
              <button
                onClick={() => handleProjectAction(project.id, 'delete')}
                className="px-3 py-2 bg-red-600 hover:bg-red-700 text-white text-sm rounded-lg transition-colors"
              >
                Delete
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Empty State */}
      {filteredProjects.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <div className="text-6xl mb-4">📝</div>
          <h3 className="text-xl font-semibold text-white mb-2">No projects found</h3>
          <p className="text-gray-400 mb-6">
            {searchTerm || filter !== 'all' 
              ? 'Try adjusting your search or filter criteria'
              : 'You haven\'t posted any projects yet'
            }
          </p>
          <Link
            to="/post-project"
            className="px-6 py-3 bg-gradient-to-r from-pink-500 to-violet-600 text-white rounded-lg hover:from-pink-600 hover:to-violet-700 transition-all duration-200 font-medium"
          >
            Post Your First Project
          </Link>
        </motion.div>
      )}

      {/* Project Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700"
      >
        <h2 className="text-xl font-semibold text-white mb-4">Project Statistics</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-white">{projects.length}</p>
            <p className="text-gray-400 text-sm">Total Projects</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-green-400">
              {projects.filter(p => p.status === 'Completed').length}
            </p>
            <p className="text-gray-400 text-sm">Completed</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-400">
              {projects.filter(p => p.status === 'In Progress').length}
            </p>
            <p className="text-gray-400 text-sm">In Progress</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-yellow-400">
              {projects.filter(p => p.status === 'Pending').length}
            </p>
            <p className="text-gray-400 text-sm">Pending</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ClientProjects;