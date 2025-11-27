// src/components/TeamGoals.js
import React from 'react';
import './TeamGoals.css';

const TeamGoals = () => {
  const goals = [
    {
      id: 1,
      title: 'Q1 Revenue Target',
      target: 1000000,
      current: 750000,
      unit: '$',
      deadline: '2024-03-31',
      team: 'Sales'
    },
    {
      id: 2,
      title: 'Product Launch',
      target: 1,
      current: 0.7,
      unit: '',
      deadline: '2024-02-15',
      team: 'Product'
    },
    {
      id: 3,
      title: 'Employee Training',
      target: 50,
      current: 35,
      unit: 'employees',
      deadline: '2024-04-30',
      team: 'HR'
    },
    {
      id: 4,
      title: 'Customer Satisfaction',
      target: 95,
      current: 88,
      unit: '%',
      deadline: '2024-06-30',
      team: 'Support'
    }
  ];

  const calculateProgress = (current, target) => {
    return (current / target) * 100;
  };

  const getDaysUntil = (deadline) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate - today;
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const getProgressColor = (progress) => {
    if (progress >= 90) return '#10b981';
    if (progress >= 70) return '#3b82f6';
    if (progress >= 50) return '#f59e0b';
    return '#ef4444';
  };

  return (
    <div className="team-goals">
      <div className="goals-header">
        <h2>Team Goals & Progress</h2>
        <div className="goals-summary">
          <span className="summary-item">
            <strong>{goals.length}</strong> Active Goals
          </span>
        </div>
      </div>

      <div className="goals-grid">
        {goals.map(goal => {
          const progress = calculateProgress(goal.current, goal.target);
          const daysUntil = getDaysUntil(goal.deadline);
          
          return (
            <div key={goal.id} className="goal-card">
              <div className="goal-header">
                <h3>{goal.title}</h3>
                <span className="goal-team">{goal.team}</span>
              </div>

              <div className="goal-progress">
                <div className="progress-info">
                  <span className="current">
                    {goal.unit}{goal.current.toLocaleString()}
                  </span>
                  <span className="target">
                    / {goal.unit}{goal.target.toLocaleString()}
                  </span>
                </div>
                <div className="progress-bar">
                  <div 
                    className="progress-fill"
                    style={{ 
                      width: `${Math.min(progress, 100)}%`,
                      backgroundColor: getProgressColor(progress)
                    }}
                  ></div>
                </div>
                <div className="progress-percentage">
                  {progress.toFixed(1)}%
                </div>
              </div>

              <div className="goal-meta">
                <div className="meta-item">
                  <span className="meta-label">Deadline</span>
                  <span className="meta-value">
                    {new Date(goal.deadline).toLocaleDateString()}
                  </span>
                </div>
                <div className="meta-item">
                  <span className="meta-label">Days Left</span>
                  <span 
                    className="meta-value"
                    style={{ 
                      color: daysUntil < 30 ? '#ef4444' : '#6b7280' 
                    }}
                  >
                    {daysUntil}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TeamGoals;