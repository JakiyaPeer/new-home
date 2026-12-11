
import React from 'react';
import { Link } from 'react-router-dom';


const Home = () => {
    return (
        <div className="home-container">

            {/* Navbar */}
            

            {/* Hero Section */}
            <section className="hero">

                <div className="hero-content">

                    <h1>
                        Welcome To Our Website
                    </h1>

                    <p>
                        Create your account and explore our
                        application. Login to access your
                        personal dashboard.
                    </p>

                    <div className="hero-buttons">

                        

                        <Link to="/login" className="login-link">
                            Login
                        </Link>

                    </div>

                </div>

            </section>

            {/* Features Section */}
            <section className="features">

                <h2>Our Features</h2>

                <div className="feature-cards">

                    <div className="card">
                        <h3>User Registration</h3>
                        <p>Create your own account easily.</p>
                    </div>

                    <div className="card">
                        <h3>Secure Login</h3>
                        <p>Access your account securely.</p>
                    </div>

                    <div className="card">
                        <h3>User Dashboard</h3>
                        <p>Manage your personal information.</p>
                    </div>

                </div>

            </section>

            {/* Footer */}
            <footer className="footer">
                <p>© 2026 MyWebsite. All Rights Reserved.</p>
            </footer>

        </div>
    );
};

export default Home;
