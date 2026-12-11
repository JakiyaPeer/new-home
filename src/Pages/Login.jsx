import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post(
                'http://localhost:3000/api/users/login',
                { email, password }
            );

            // Backend token அனுப்பினால் மட்டும் இதை பயன்படுத்தவும்:
            // localStorage.setItem('token', response.data.token);

            navigate('/dashboard');
        } catch (error) {
            alert(
                error.response?.data?.message ||
                'Login failed. Please check your email and password.'
            );
        }
    };

    return (
        <div className="login-container">
            <h2>Welcome Back!</h2>
            <p className="subtitle">Please login to your account</p>

            <form onSubmit={handleLogin}>
                <div className="input-box">
                    <label htmlFor="email">Username / Email</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="Enter your registered email"
                        autoComplete="username"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                <div className="input-box">
                    <label htmlFor="password">Password</label>
                    <div className="password-field">
                        <input
                            type={showPassword ? 'text' : 'password'}
                            id="password"
                            name="password"
                            placeholder="Enter your password"
                            autoComplete="current-password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />

                        <button
                            type="button"
                            className="eye"
                            onClick={() => setShowPassword((shown) => !shown)}
                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                        >
                            {showPassword ? '🙈' : '👁️'}
                        </button>
                    </div>
                </div>

                <div className="options">
                    <label className="remember" htmlFor="remember">
                        <input type="checkbox" id="remember" name="remember" />
                        Keep me logged in
                    </label>

                    <div className="forgot">
                        <a href="/forgot-password">Forgot Password?</a>
                        <br />
                        <button type="button" onClick={() => navigate('/register')}>
                            New User
                        </button>
                    </div>
                </div>

                <button type="submit" className="login-btn">
                    Login
                </button>
            </form>
        </div>
    );
};

export default Login;
