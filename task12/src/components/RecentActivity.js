// src/components/RecentActivity.js
import React from 'react';
import './RecentActivity.css';

const RecentActivity = ({ employees, onEmployeeClick }) => {
  // Generate recent activity based on employee data
  const activities = employees
    .slice(0, 5)
    .map(employee => ({
      id: employee.id,
      name: employee.name,
      action: Math.random() > 0.5 ? 'updated_profile' : 'completed_task',
      time: `${Math.floor(Math.random() * 12) + 1} hours ago`,
      avatar: employee.avatar,
      department: employee.department
    }));

  const getActionText = (action) => {
    const actions = {
      updated_profile: 'updated their profile',
      completed_task: 'completed a task',
      joined_team: 'joined the team',
      completed_training: 'completed training'
    };
    return actions[action] || 'performed an action';
  };

  const getActionIcon = (action) => {
    const icons = {
      updated_profile: '📝',
      completed_task: '✅',
      joined_team: '👋',
      completed_training: '🎓'
    };
    return icons[action] || '📢';
  };

  return (
    <div className="recent-activity">
      <div className="activity-header">
        <h2>Recent Activity</h2>
        <span className="activity-badge">{activities.length} activities</span>
      </div>
      
      <div className="activity-list">
        {activities.map((activity, index) => (
          <div 
            key={activity.id} 
            className="activity-item"
            onClick={() => onEmployeeClick(employees.find(emp => emp.id === activity.id))}
          >
            <div className="activity-avatar">
              {activity.avatar}
            </div>
            
            <div className="activity-content">
              <div className="activity-message">
                <strong>{activity.name}</strong> {getActionText(activity.action)}
              </div>
              <div className="activity-meta">
                <span className="activity-time">{activity.time}</span>
                <span className="activity-department">{activity.department}</span>
              </div>
            </div>
            
            <div className="activity-icon">
              {getActionIcon(activity.action)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentActivity;