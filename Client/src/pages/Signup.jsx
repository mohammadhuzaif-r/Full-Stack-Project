import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './Sign.css';

function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('');
  const handleSignup = async (e) => {
  e.preventDefault();
  
  try {
    const response = await axios.post(
      'http://localhost:5000/api/auth/signup', 
      { name, email, password, role }         
    );
    console.log('Signup successful:', response.data); 
  } catch (error) {
   
    console.error('Signup failed:', error.response.data); 
  }
};

    return (
      <div><h1 class="created-by">Huzaif</h1>
      <div class="login-container">
        <div class="login-card">
          <h1 class="title">AlMukarramah</h1>
          <p class="subtitle">User Management System</p>

          <form onSubmit={handleSignup} className="login-form">
            <label htmlFor="name">Full Name</label>
        <input type="text" id="name" placeholder="Your full name" required value={name} onChange={(e) => setName(e.target.value)} />

        <label htmlFor="email">Email Address</label>
        <input type="email" id="email" placeholder="your@email.com" required value={email} onChange={(e) => setEmail(e.target.value)} />

        <label htmlFor="password">Password</label>
        <input type="password" id="password" placeholder="********" required value={password} onChange={(e) => setPassword(e.target.value)} />

        <label htmlFor="confirm">Confirm Password</label>
        <input type="password" id="confirm" placeholder="********" required />

        <label htmlFor="role-select">Select Role:</label>
        <select id="role-select" name="user_role" value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="" disabled selected>Select Role</option>
          <option value="admin">admin</option>
          <option value="user">user</option>
          </select>

        <div className="checkbox-container">
          <input type="checkbox" id="agree" required />
          <label htmlFor="agree">
            I agree to the <a href="#">Terms of Use</a> and
            <a href="#">Privacy Policy</a>.
          </label>
        </div>

        <button type="submit" className="btn">Sign Up</button>
      </form>

      <p class="switch-text">
        Already have an account? <Link to="/">Log In</Link>
      </p>

      <footer class="footer">
        <p>© 2025 AlMukarramah. All rights reserved.</p>
        <div class="footer-links">
          <a href="#">Privacy Policy</a> |
          <a href="#">Terms of Use</a>
        </div>
      </footer>
    </div>
  </div>
  
  </div>
    );
};

export default Signup;