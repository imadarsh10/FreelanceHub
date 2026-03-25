import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiArrowRight, FiSearch } from 'react-icons/fi';
import GigCard from '../components/GigCard';
import { getAllGigs } from '../services/api';

const Home = ({ user }) => {
    const navigate = useNavigate();
    const [featuredGigs, setFeaturedGigs] = useState([]);
    const [loading, setLoading] = useState(true);

    const categories = [
        { name: 'Web Development', icon: '🌐', count: '1.2k+ gigs' },
        { name: 'Mobile Development', icon: '📱', count: '850+ gigs' },
        { name: 'UI/UX Design', icon: '🎨', count: '1.5k+ gigs' },
        { name: 'Graphic Design', icon: '✏️', count: '2k+ gigs' },
        { name: 'Content Writing', icon: '📝', count: '900+ gigs' },
        { name: 'Digital Marketing', icon: '📢', count: '750+ gigs' },
        { name: 'Video Editing', icon: '🎬', count: '600+ gigs' },
        { name: 'SEO', icon: '🔍', count: '500+ gigs' },
    ];

    useEffect(() => {
        fetchFeaturedGigs();
    }, []);

    const fetchFeaturedGigs = async () => {
        try {
            const data = await getAllGigs({ sort: 'rating' });
            setFeaturedGigs(data.slice(0, 6));
        } catch (error) {
            console.error('Error fetching gigs');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-content">
                    <div className="hero-badge">
                        ✨ The #1 Freelancer Marketplace
                    </div>
                    <h1 className="hero-title">
                        Find the Perfect <br />
                        <span className="gradient-text">Freelance Services</span><br />
                        for Your Business
                    </h1>
                    <p className="hero-subtitle">
                        Connect with talented freelancers worldwide. From web development to graphic design,
                        get your projects done with quality, speed, and confidence.
                    </p>
                    <div className="hero-buttons">
                        <button
                            className="hero-btn hero-btn-primary"
                            onClick={() => navigate('/gigs')}
                            id="hero-browse-btn"
                        >
                            Browse Gigs <FiArrowRight />
                        </button>
                        {!user && (
                            <button
                                className="hero-btn hero-btn-secondary"
                                onClick={() => navigate('/register')}
                                id="hero-join-btn"
                            >
                                Join as Freelancer
                            </button>
                        )}
                    </div>
                    <div className="hero-stats">
                        <div className="hero-stat">
                            <h3>10K+</h3>
                            <p>Active Freelancers</p>
                        </div>
                        <div className="hero-stat">
                            <h3>50K+</h3>
                            <p>Projects Completed</p>
                        </div>
                        <div className="hero-stat">
                            <h3>4.9★</h3>
                            <p>Average Rating</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Categories */}
            <section className="categories-section">
                <div className="section-header">
                    <h2 className="section-title">Browse by Category</h2>
                    <p className="section-subtitle">Find the right service for every need</p>
                </div>
                <div className="categories-grid">
                    {categories.map((cat, index) => (
                        <div
                            key={index}
                            className="category-card"
                            onClick={() => navigate(`/gigs?category=${encodeURIComponent(cat.name)}`)}
                        >
                            <div className="category-icon">{cat.icon}</div>
                            <div className="category-name">{cat.name}</div>
                            <div className="category-count">{cat.count}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Featured Gigs */}
            <section className="categories-section">
                <div className="section-header">
                    <h2 className="section-title">Top Rated Gigs</h2>
                    <p className="section-subtitle">Handpicked services loved by our community</p>
                </div>
                {loading ? (
                    <div className="spinner-container">
                        <div className="spinner"></div>
                    </div>
                ) : featuredGigs.length > 0 ? (
                    <div className="gigs-grid">
                        {featuredGigs.map(gig => (
                            <GigCard key={gig._id} gig={gig} />
                        ))}
                    </div>
                ) : (
                    <div className="empty-state">
                        <div className="empty-state-icon">🔍</div>
                        <div className="empty-state-title">No gigs yet</div>
                        <div className="empty-state-text">Be the first to post a gig!</div>
                    </div>
                )}
                {featuredGigs.length > 0 && (
                    <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                        <button
                            className="hero-btn hero-btn-secondary"
                            onClick={() => navigate('/gigs')}
                        >
                            View All Gigs <FiArrowRight />
                        </button>
                    </div>
                )}
            </section>
        </div>
    );
};

export default Home;
