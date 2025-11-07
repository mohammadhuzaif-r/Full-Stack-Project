import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiUpload, FiLogOut } from 'react-icons/fi';
import api from '../api/axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './AdminDashboard.css';

export default function UserDashboard() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [me, setMe] = useState(null);
  const [error, setError] = useState(null);
  const [users, setUsers] = useState([]);
  const [activeMenu, setActiveMenu] = useState('Dashboard');
  const [canViewUsers, setCanViewUsers] = useState(true);

  const handleSignOut = () => {
    localStorage.removeItem('token');
    toast.success('Signed out successfully');
    setTimeout(() => {
      navigate('/');
    }, 800);
  };

  useEffect(() => {
    const load = async () => {
      try {
        const { data: meData } = await api.get('/users/me');
        setMe(meData || null);

        if (meData?.role === 'user') {
          try {
            const { data: usersData } = await api.get('/users');
            setUsers(Array.isArray(usersData) ? usersData : []);
          } catch (err) {
            if (err?.response?.status === 403) {
              setCanViewUsers(false);
              setUsers([]);
            } else {
              throw err;
            }
          }
        }
      } catch (error) {
        console.error(error);
        setError('Please login to continue');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const getMenuItemStyle = (itemName) => {
    return itemName === activeMenu ? 'menu-item active' : 'menu-item';
  };

  if (loading) {
    return (
      <div style={{ padding: 24 }}>
        <h2>Loading...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: 24 }}>
        <h2>{error}</h2>
        <button onClick={() => navigate('/login')}>Go to login</button>
      </div>
    );
  }

  if (me && me.role && me.role !== 'user') {
    return (
      <div style={{ padding: 24 }}>
        <h2>Unauthorized</h2>
        <p>This page is only available to users.</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="sidebar">
        <h2 className="logo">AlMukarramah</h2>
        <div className="role">User</div>

        <div className="menu">
          <div 
            className={getMenuItemStyle("Dashboard")}
            onClick={() => setActiveMenu("Dashboard")}
          >
            Dashboard
          </div>
          <div 
            className={getMenuItemStyle("Projects")}
            onClick={() => setActiveMenu("Projects")}
          >
            Projects
          </div>
        </div>

        <div className="signout" onClick={handleSignOut}>
          <FiLogOut size={16} /> 
          Sign Out
        </div>
      </div>

      <div className="main-content">
        <div className="topbar">
          <input 
            type="text" 
            placeholder="Search..." 
            className="search-bar" 
          />
          <div className="profile">
            <span className="notif">🔔</span>
            <div className="user-box">{me?.name || 'User'}</div>
          </div>
        </div>

        <div className="content">
          <h1 className="content-title">User Dashboard</h1>
          <p>Welcome back, {me?.name || 'User'}. Here’s what’s happening today.</p>

          <div className="cards">
            <div className="card">
              <div className="left-content">
                <h2 className="card-title">Active users</h2>
                <div className="card-count">{users.length}</div>
                <p className="card-description">This is a short description of the card content.</p>
              </div>
              <div className="right-icon">
                <FiUpload className="icon" size={20} color="#ffb84d" />
              </div>
            </div>
          </div>

          <div className="projects">
            <div className="projects-header">
              <h3>Users</h3>
            </div>
            <div className="projects-body">
              {!canViewUsers ? (
                <p>You do not have permission to view users.</p>
              ) : users.length === 0 ? (
                <p>No users displayed</p>
              ) : (
                <div style={{overflowX:'auto'}}>
                  <table className="users-table">
                    <thead>
                      <tr>
                        <th className="table-header">Name</th>
                        <th className="table-header">Email</th>
                        <th className="table-header">Role</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((u, idx) => (
                        <tr key={u._id || idx}>
                          <td className="table-cell">{u.name}</td>
                          <td className="table-cell">{u.email}</td>
                          <td className="table-cell">{u.role || 'user'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <ToastContainer position="top-right" autoClose={1200} hideProgressBar />
    </div>
  );
}
 
