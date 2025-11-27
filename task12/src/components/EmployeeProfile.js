// src/components/EmployeeProfile.js
import React from 'react';
import './EmployeeProfile.css';

const EmployeeProfile = ({ employee, onClose }) => {
  if (!employee) return null;

  const getStatusColor = (status) => {
    return status === 'active' ? '#10b981' : '#ef4444';
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="profile-modal-overlay">
      <div className="profile-modal-content">
        <div className="profile-header">
          <div className="profile-main-info">
            <div 
              className="profile-avatar"
              style={{ 
                backgroundColor: `hsl(${employee.id * 137.5 % 360}, 70%, 50%)` 
              }}
            >
              {employee.avatar}
            </div>
            <div className="profile-details">
              <h2>{employee.name}</h2>
              <p className="profile-position">{employee.position}</p>
              <span 
                className="profile-status"
                style={{ backgroundColor: getStatusColor(employee.status) }}
              >
                {employee.status}
              </span>
            </div>
          </div>
          <button className="close-profile-btn" onClick={onClose}>×</button>
        </div>

        <div className="profile-content">
          <div className="profile-section">
            <h3>Contact Information</h3>
            <div className="contact-grid">
              <div className="contact-item">
                <span className="contact-label">Email:</span>
                <span className="contact-value">{employee.email}</span>
              </div>
              <div className="contact-item">
                <span className="contact-label">Phone:</span>
                <span className="contact-value">{employee.phone}</span>
              </div>
              <div className="contact-item">
                <span className="contact-label">Department:</span>
                <span className="contact-value">{employee.department}</span>
              </div>
              <div className="contact-item">
                <span className="contact-label">Join Date:</span>
                <span className="contact-value">{formatDate(employee.joinDate)}</span>
              </div>
            </div>
          </div>

          <div className="profile-section">
            <h3>Employment Details</h3>
            <div className="details-grid">
              <div className="detail-card">
                <span className="detail-label">Salary</span>
                <span className="detail-value">${employee.salary.toLocaleString()}</span>
              </div>
              <div className="detail-card">
                <span className="detail-label">Status</span>
                <span 
                  className="detail-value status"
                  style={{ color: getStatusColor(employee.status) }}
                >
                  {employee.status}
                </span>
              </div>
              <div className="detail-card">
                <span className="detail-label">Employee ID</span>
                <span className="detail-value">EMP-{employee.id.toString().padStart(4, '0')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeProfile;