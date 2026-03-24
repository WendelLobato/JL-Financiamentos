import React from 'react';
import { Link } from 'react-router-dom';
import './SidebarItem.css';

const SidebarItem = ({ item, isActive }) => {
  return (
    <Link
      to={item.path}
      className={`sidebar-item ${isActive ? 'active' : ''}`}
    >
      <div className="sidebar-item-icon">{item.icon}</div>
      <div className="sidebar-item-content">
        <span className="sidebar-item-text">{item.text}</span>
        {item.description && (
          <span className="sidebar-item-description">{item.description}</span>
        )}
      </div>
    </Link>
  );
};

export default SidebarItem;