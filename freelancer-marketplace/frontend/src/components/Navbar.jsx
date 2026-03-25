import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FiBell, FiLogOut, FiPlus, FiMenu, FiSun, FiMoon } from 'react-icons/fi';
import { getNotifications, getUnreadCount, markNotificationRead } from '../services/api';

const Navbar = ({ user, setUser, theme, toggleTheme }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const [showNotifications, setShowNotifications] = useState(false);
    const [notifications, setNotifications] = useState([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const notifRef = useRef(null);

    useEffect(() => {
        if (user) {
            fetchUnreadCount();
        }
    }, [user]);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (notifRef.current && !notifRef.current.contains(event.target)) {
                setShowNotifications(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const fetchUnreadCount = async () => {
        try {
            const data = await getUnreadCount(user._id);
            setUnreadCount(data.count);
        } catch (error) {
            console.error('Error fetching unread count');
        }
    };

    const fetchNotifications = async () => {
        try {
            const data = await getNotifications(user._id);
            setNotifications(data);
        } catch (error) {
            console.error('Error fetching notifications');
        }
    };

    const handleNotificationClick = async () => {
        if (!showNotifications) {
            await fetchNotifications();
        }
        setShowNotifications(!showNotifications);
    };

    const handleMarkRead = async (notifId) => {
        try {
            await markNotificationRead(notifId);
            setNotifications(prev =>
                prev.map(n => n._id === notifId ? { ...n, isRead: true } : n)
            );
            setUnreadCount(prev => Math.max(0, prev - 1));
        } catch (error) {
            console.error('Error marking notification read');
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('user');
        setUser(null);
        navigate('/');
    };

    const getInitials = (name) => {
        return name ? name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) : '?';
    };

    const timeAgo = (date) => {
        const seconds = Math.floor((new Date() - new Date(date)) / 1000);
        if (seconds < 60) return 'Just now';
        if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
        if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
        return `${Math.floor(seconds / 86400)}d ago`;
    };

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link to="/" className="navbar-logo">
                    <span>🚀</span> FreelanceHub
                </Link>

                <div className="navbar-links">
                    <Link to="/" className={`navbar-link ${location.pathname === '/' ? 'active' : ''}`}>
                        Home
                    </Link>
                    <Link to="/gigs" className={`navbar-link ${location.pathname === '/gigs' ? 'active' : ''}`}>
                        Browse Gigs
                    </Link>

                    <button className="theme-toggle" onClick={toggleTheme} title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
                        {theme === 'dark' ? <FiSun /> : <FiMoon />}
                    </button>

                    {user ? (
                        <>
                            {user.role === 'freelancer' && (
                                <Link to="/add-gig" className="navbar-btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                    <FiPlus /> Post Gig
                                </Link>
                            )}
                            <Link to="/orders" className={`navbar-link ${location.pathname === '/orders' ? 'active' : ''}`}>
                                Orders
                            </Link>

                            <div ref={notifRef} style={{ position: 'relative' }}>
                                <button className="notification-badge" onClick={handleNotificationClick} id="notification-bell">
                                    <FiBell />
                                    {unreadCount > 0 && (
                                        <span className="notification-count">{unreadCount}</span>
                                    )}
                                </button>

                                {showNotifications && (
                                    <div className="notifications-dropdown">
                                        <div className="notifications-header">
                                            <span>Notifications</span>
                                            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                                {unreadCount} unread
                                            </span>
                                        </div>
                                        {notifications.length === 0 ? (
                                            <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                                                No notifications yet
                                            </div>
                                        ) : (
                                            notifications.map(notif => (
                                                <div
                                                    key={notif._id}
                                                    className={`notification-item ${!notif.isRead ? 'unread' : ''}`}
                                                    onClick={() => handleMarkRead(notif._id)}
                                                >
                                                    <div className="notification-item-title">{notif.title}</div>
                                                    <div className="notification-item-message">{notif.message}</div>
                                                    <div className="notification-item-time">{timeAgo(notif.createdAt)}</div>
                                                </div>
                                            ))
                                        )}
                                    </div>
                                )}
                            </div>

                            <div className="user-menu">
                                <Link to={`/profile/${user._id}`} className="user-avatar" title={user.name}>
                                    {getInitials(user.name)}
                                </Link>
                                <button className="navbar-link" onClick={handleLogout} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                    <FiLogOut /> Logout
                                </button>
                            </div>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="navbar-btn btn-outline">Log In</Link>
                            <Link to="/register" className="navbar-btn btn-primary">Sign Up</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
