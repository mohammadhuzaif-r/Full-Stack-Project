import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import './Sign.css';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios';

function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const onSubmit = async (e) => {
        e.preventDefault();
        if (!email || !password) {
            toast.error('Please enter email and password');
            return;
        }
        try {
            const { data } = await axios.post('http://localhost:5000/api/auth/login', {
                email,
                password
            });
            if (data?.token) {
                localStorage.setItem('token', data.token);
            }
            const role = data?.user?.role;
            if (role === 'admin') {
                toast.success('Logged in successfully');
                setTimeout(() => {
                    navigate('/dashboard');
                }, 800);
            } else if (role === 'user') {
                toast.success('Logged in successfully');
                setTimeout(() => {
                    navigate('/user-dashboard');
                }, 800);
            } else {
                toast.error('Access denied');
            }
        } catch (err) {
            const msg = err?.response?.data?.message || 'Login failed';
            toast.error(msg);
        }
    };

    return (
        <>
        <div class="login-container">
            <div class="login-card">
                <h1 class="title">AlMukarramah</h1>
                <p class="subtitle">User Management System</p>

                <form className="login-form" onSubmit={onSubmit}>
                    <label for="email">Email Address</label>
                    <input type="email" id="email" placeholder="your@email.com" required value={email} onChange={(e)=>setEmail(e.target.value)} />

                    <div class="password-container">
                        <label for="password">Password</label>
                        <a href="#" class="forgot-link">Forgot password?</a>
                    </div>
                    <input type="password" id="password" placeholder="********" required value={password} onChange={(e)=>setPassword(e.target.value)} />

                    <div class="checkbox-container">
                        <input type="checkbox" id="consent" />
                        <label for="consent">
                            I consent to the processing of my personal data according to the
                            <a href="#">Privacy Policy</a>
                        </label>
                    </div>

                    <button type="submit" class="btn">Log In</button>
                </form>

                <p class="switch-text">
                    Don’t have an account? <Link to="/signup">Sign Up</Link>
                </p>

                <p class="admin-text">
                    Contact your administrator if you need access
                </p>

                <footer class="footer">
                    <p> 2025 AlMukarramah. All rights reserved.</p>
                    <div class="footer-links">
                        <a href="#">Privacy Policy</a> |
                        <a href="#">Terms of Use</a>
                    </div>
                </footer>
            </div>
        </div>
        <ToastContainer position="top-right" autoClose={1200} hideProgressBar />
        </>
    );
};

export default Login;