import React from 'react';
import './UserCard.css';

function UserCard({ user }) {
  const { name, email, username, company, phone, address } = user;

  return (
    <article className="user-card">
      <div className="card-header">
        <div className="avatar-circle">
          {name.charAt(0).toUpperCase()}
        </div>
        <div className="user-details">
          <h3 className="user-name">{name}</h3>
          <span className="user-handle">@{username}</span>
        </div>
      </div>
      
      <div className="card-body">
        <div className="info-item">
          <span className="info-icon"></span>
          <div className="info-content">
            <span className="info-label">Email: </span>
            <span className="info-value">{email}</span>
          </div>
        </div>
        
        <div className="info-item">
          <span className="info-icon"></span>
          <div className="info-content">
            <span className="info-label">Phone: </span>
            <span className="info-value">{phone}</span>
          </div>
        </div>
        
        <div className="info-item">
          <span className="info-icon"></span>
          <div className="info-content">
            <span className="info-label">Company: </span>
            <span className="info-value">{company.name}</span>
          </div>
        </div>

        <div className="info-item">
          <span className="info-icon"></span>
          <div className="info-content">
            <span className="info-label">City: </span>
            <span className="info-value">{address.city}</span>
          </div>
        </div>
      </div>
      
      <div className="card-footer">
        <span className="status-badge">
          <span className="status-dot"></span>
          Active User
        </span>
      </div>
    </article>
  );
}

export default UserCard;