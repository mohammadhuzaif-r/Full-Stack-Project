import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FiLogOut, FiUpload } from 'react-icons/fi'; 
import CustomComponents from "../components/CustomComponents";
import api from "../api/axios";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios';
import Swal from 'sweetalert2';

import './AdminDashboard.css';

function AdminDashboard() {
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState("Users"); 
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [users, setUsers] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const { data } = await api.get('/users');
        setUsers(data || []);
      } catch (err) {
        console.error('Error fetching users', err);
      }
    };
    if (currentUser?.role === 'admin') {
      fetchUsers();
    }
  }, [currentUser]);

  useEffect(() => {
    const fetchMe = async () => {
      try {
        const { data } = await api.get('/users/me');
        setCurrentUser(data || null);
      } catch (err) {
        console.debug('Could not fetch current user', err?.response?.status);
      }
    };
    fetchMe();
  }, []);

  const handleSignOut = () => {
    localStorage.removeItem("token");
    toast.success("Signed out successfully");
    setTimeout(() => {
      navigate("/");
    }, 800);
  };
  
  const getMenuItemStyle = (itemName) => {
    return itemName === activeMenu ? "menu-item active" : "menu-item";
  };

  return (
    <div className="dashboard">
      <div className="sidebar">
        <h2 className="logo">AlMukarramah</h2>
        <div className="role">{currentUser?.role === 'admin' ? 'Admin' : 'User'}</div>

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
          {currentUser?.role === 'admin' && (
            <>
              <div 
                className={getMenuItemStyle("Users")}
                onClick={() => setActiveMenu("Users")}
              >
                Users
              </div>
              <div 
                className={getMenuItemStyle("Settings")}
                onClick={() => setActiveMenu("Settings")}
              >
                Settings
              </div>
            </>
          )}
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
            <div className="user-box">{currentUser?.name || 'John Doe'}</div>
          </div>
        </div>

        <div className="content">
          <h1 className="content-title">{currentUser?.role === 'admin' ? 'Admin Dashboard' : 'Dashboard'}</h1>
          <p>Welcome back, {currentUser?.name || 'John'}. Here’s what’s happening today.</p>

          <div className="cards">
            <div className="card">
              <div className="left-content">
                <h2 className="card-title">Active users</h2>
                <div className="card-count">{currentUser?.role === 'admin' ? users.length : '-'}</div>
                <p className="card-description">⬆️12%  vs last month</p>
              </div>
              <div className="right-icon">
                <FiUpload className="icon" size={20} color="#ffb84d" />
              </div>
            </div>
          </div>

          {currentUser?.role === 'admin' ? (
            <div className="projects">
              <div className="projects-header">
                <h3>Active Users</h3>
                <a
                  href="#"
                  className="projects-header-link"
                  onClick={(e) => {
                    e.preventDefault();
                    setIsModalOpen(true);
                  }}
                >
                  Create users
                </a>
              </div>
              <div className="projects-body">
                {users.length === 0 ? (
                  <p>No users displayed</p>
                ) : (
                  <div style={{overflowX:'auto'}}>
                    <table className="users-table">
                      <thead>
                        <tr>
                          <th className="table-header">Name</th>
                          <th className="table-header">Email</th>
                          <th className="table-header">Role</th>
                          <th className="table-header">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {users.map((u, idx) => (
                          <tr key={u._id || idx}>
                            <td className="table-cell">{u.name}</td>
                            <td className="table-cell">{u.email}</td>
                            <td className="table-cell">{u.role || 'user'}</td>
                            <td className="table-cell actions-cell">
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingIndex(idx);
                                  setIsModalOpen(true);
                                }}
                                className="action-button action-button-primary"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={async () => {
                                  const result = await Swal.fire({
                                    title: 'Do you want to delete this user?',
                                    text: 'This action cannot be undone.',
                                    icon: 'warning',
                                    showCancelButton: true,
                                    confirmButtonText: 'Yeah',
                                    cancelButtonText: 'No'
                                  });
                                  if (result.isConfirmed) {
                                    try {
                                      const id = u._id;
                                      if (id) await api.delete(`/users/${id}`);
                                      setUsers((prev) => prev.filter((_, i) => i !== idx));
                                      if (editingIndex === idx) {
                                        setEditingIndex(null);
                                        setIsModalOpen(false);
                                      }
                                      toast.success('User deleted');
                                    } catch (err) {
                                      console.error('Delete failed', err);
                                      toast.error('Failed to delete user');
                                    }
                                  }
                                }}
                                className="action-button action-button-danger"
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="projects">
              <div className="projects-header">
                <h3>My Profile</h3>
              </div>
              <div className="projects-body">
                <div style={{padding: '12px 0'}}>
                  <div><strong>Name:</strong> {currentUser?.name || 'User'}</div>
                  <div><strong>Email:</strong> {currentUser?.email || '-'}</div>
                  <div><strong>Role:</strong> {currentUser?.role || 'user'}</div>
                </div>
              </div>
            </div>
          )}
        </div>
        {currentUser?.role === 'admin' && (
          <CustomComponents
            isOpen={isModalOpen}
            initialData={editingIndex !== null ? users[editingIndex] : null}
            onClose={() => {
              setIsModalOpen(false);
              setEditingIndex(null);
            }}
            onCreate={async (formData) => {
              try {
                const payload = {
                  name: formData.name,
                  email: formData.email,
                  password: formData.password,
                  role: formData.role || 'user'
                };
                const { data } = await axios.post('http://localhost:5000/api/auth/signup', payload);
                if (data && data.user) {
                  setUsers((prev) => [...prev, data.user]);
                  toast.success('User created successfully');
                  setIsModalOpen(false);
                  setEditingIndex(null);
                } else {
                  toast.error('Failed to create user');
                }
              } catch (err) {
                const msg = err?.response?.data?.message || 'Error creating user';
                toast.error(msg);
              }
            }}
            onUpdate={async (updated) => {
              try {
                const id = users[editingIndex]?._id;
                if (id) {
                  const { data } = await api.put(`/users/${id}`, updated);
                  setUsers((prev) => prev.map((u, i) => (i === editingIndex ? data : u)));
                  toast.success('User updated');
                } else {
                  setUsers((prev) => prev.map((u, i) => (i === editingIndex ? { ...u, ...updated } : u)));
                }
              } catch (err) {
                console.error('Update failed', err);
                toast.error('Failed to update user');
              } finally {
                setEditingIndex(null);
                setIsModalOpen(false);
              }
            }}
          />
        )}
      </div>
      <ToastContainer position="top-right" autoClose={1200} hideProgressBar />
    </div>
  );
}

export default AdminDashboard;