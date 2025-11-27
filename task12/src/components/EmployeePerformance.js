// src/components/EmployeePerformance.js
import React from 'react';
import './EmployeePerformance.css';

const EmployeePerformance = ({ employees }) => {
  // Generate performance metrics
  const performanceData = employees.map(employee => ({
    ...employee,
    productivity: Math.floor(Math.random() * 40) + 60, // 60-100%
    quality: Math.floor(Math.random() * 30) + 70, // 70-100%
    attendance: Math.floor(Math.random() * 25) + 75, // 75-100%
    overall: 0 // calculated below
  })).map(emp => ({
    ...emp,
    overall: Math.round((emp.productivity + emp.quality + emp.attendance) / 3)
  })).sort((a, b) => b.overall - a.overall);

  const getPerformanceColor = (score) => {
    if (score >= 90) return '#10b981';
    if (score >= 80) return '#3b82f6';
    if (score >= 70) return '#f59e0b';
    return '#ef4444';
  };

  const getPerformanceLabel = (score) => {
    if (score >= 90) return 'Excellent';
    if (score >= 80) return 'Good';
    if (score >= 70) return 'Average';
    return 'Needs Improvement';
  };

  return (
    <div className="employee-performance">
      <div className="performance-header">
        <h2>Employee Performance</h2>
        <div className="performance-legend">
          <div className="legend-item">
            <span className="legend-color excellent"></span>
            <span>Excellent (90-100)</span>
          </div>
          <div className="legend-item">
            <span className="legend-color good"></span>
            <span>Good (80-89)</span>
          </div>
          <div className="legend-item">
            <span className="legend-color average"></span>
            <span>Average (70-79)</span>
          </div>
        </div>
      </div>

      <div className="performance-grid">
        {performanceData.map((employee, index) => (
          <div key={employee.id} className="performance-card">
            <div className="performance-rank">#{index + 1}</div>
            
            <div className="employee-basic">
              <div 
                className="employee-avatar"
                style={{ 
                  backgroundColor: `hsl(${employee.id * 137.5 % 360}, 70%, 50%)` 
                }}
              >
                {employee.avatar}
              </div>
              <div className="employee-info">
                <h4>{employee.name}</h4>
                <p>{employee.position}</p>
                <span className="department-tag">{employee.department}</span>
              </div>
            </div>

            <div className="performance-score">
              <div 
                className="score-circle"
                style={{ 
                  '--score': employee.overall,
                  '--color': getPerformanceColor(employee.overall)
                }}
              >
                <span>{employee.overall}%</span>
              </div>
              <div className="score-label">
                {getPerformanceLabel(employee.overall)}
              </div>
            </div>

            <div className="performance-metrics">
              <div className="metric">
                <span className="metric-label">Productivity</span>
                <div className="metric-bar">
                  <div 
                    className="metric-fill"
                    style={{ 
                      width: `${employee.productivity}%`,
                      backgroundColor: getPerformanceColor(employee.productivity)
                    }}
                  ></div>
                </div>
                <span className="metric-value">{employee.productivity}%</span>
              </div>
              
              <div className="metric">
                <span className="metric-label">Quality</span>
                <div className="metric-bar">
                  <div 
                    className="metric-fill"
                    style={{ 
                      width: `${employee.quality}%`,
                      backgroundColor: getPerformanceColor(employee.quality)
                    }}
                  ></div>
                </div>
                <span className="metric-value">{employee.quality}%</span>
              </div>
              
              <div className="metric">
                <span className="metric-label">Attendance</span>
                <div className="metric-bar">
                  <div 
                    className="metric-fill"
                    style={{ 
                      width: `${employee.attendance}%`,
                      backgroundColor: getPerformanceColor(employee.attendance)
                    }}
                  ></div>
                </div>
                <span className="metric-value">{employee.attendance}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EmployeePerformance;