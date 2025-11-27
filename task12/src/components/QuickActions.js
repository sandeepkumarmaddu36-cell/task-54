// src/components/QuickActions.js
import React from 'react';
import './QuickActions.css';

const QuickActions = ({ onActionClick }) => {
  const actions = [
    {
      id: 1,
      title: 'Add Employee',
      description: 'Add a new team member',
      icon: '👤',
      color: '#3b82f6',
      action: 'add_employee'
    },
    {
      id: 2,
      title: 'Generate Report',
      description: 'Create employee report',
      icon: '📊',
      color: '#10b981',
      action: 'generate_report'
    },
    {
      id: 3,
      title: 'Schedule Meeting',
      description: 'Plan team meeting',
      icon: '📅',
      color: '#f59e0b',
      action: 'schedule_meeting'
    },
    {
      id: 4,
      title: 'Send Announcement',
      description: 'Notify all employees',
      icon: '📢',
      color: '#ec4899',
      action: 'send_announcement'
    }
  ];

  return (
    <div className="quick-actions">
      <h2>Quick Actions</h2>
      <div className="actions-grid">
        {actions.map((action) => (
          <button
            key={action.id}
            className="action-card"
            onClick={() => onActionClick(action.action)}
            style={{ '--action-color': action.color }}
          >
            <div className="action-icon">
              {action.icon}
            </div>
            <div className="action-content">
              <h3>{action.title}</h3>
              <p>{action.description}</p>
            </div>
            <div className="action-arrow">→</div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;