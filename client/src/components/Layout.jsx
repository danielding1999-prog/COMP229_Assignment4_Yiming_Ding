import { useState } from 'react';
import './Layout.css';
import { Link } from 'react-router-dom';
import logo from '../assets/brand-logo.webp';
import { useAuth } from '../useAuth';

const Layout = () => {
    const { user, logout } = useAuth();
    const [logoutError, setLogoutError] = useState('');
    const handleLogout = async () => {
        setLogoutError('');
        try {
            await logout();
        } catch (error) {
            setLogoutError(error.message);
        }
    };
    return(
        <div>
            <header className="portfolio-header">
            <img src={logo} alt="Logo" width="336" height="224" decoding="async" style={{ maxWidth: '10%', height: 'auto' }} />
            <h1>My Portfolio</h1>
            <div className="account-links">
                {user
                    ? <><span>{user.name} ({user.role})</span><button type="button" className="nav-button" onClick={handleLogout}>Sign out</button></>
                    : <><Link to="/signin">Sign in</Link><Link to="/signup">Sign up</Link></>}
            </div>
            </header>
            {logoutError && <p className="form-message error" role="alert">{logoutError}</p>}
            <nav className="portfolio-nav">
                <Link to = "/">Home</Link> | <Link to ="/About">About</Link>
                | <Link to ="/Project">Project</Link> | <Link to ="/Education">Education</Link> | <Link to ="/Service">Service</Link>
                | <Link to ="/Contact">Contact</Link> | <Link to ="/Counter">Counter</Link>
            </nav>
        </div>
    )
}

export default Layout;