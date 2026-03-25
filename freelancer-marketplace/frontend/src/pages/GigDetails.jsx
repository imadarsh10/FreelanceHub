import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiStar, FiClock, FiCheck, FiUser } from 'react-icons/fi';
import { getGigById, addReview, createOrder } from '../services/api';

const GigDetails = ({ user }) => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [gig, setGig] = useState(null);
    const [loading, setLoading] = useState(true);
    const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });
    const [orderForm, setOrderForm] = useState({ requirements: '' });
    const [showOrderForm, setShowOrderForm] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetchGig();
    }, [id]);

    const fetchGig = async () => {
        try {
            const data = await getGigById(id);
            setGig(data);
        } catch (error) {
            console.error('Error fetching gig');
        } finally {
            setLoading(false);
        }
    };

    const handleReviewSubmit = async (e) => {
        e.preventDefault();
        if (!user) {
            navigate('/login');
            return;
        }

        try {
            await addReview(id, {
                userId: user._id,
                userName: user.name,
                ...reviewForm
            });
            setReviewForm({ rating: 5, comment: '' });
            fetchGig();
            setMessage('Review added successfully!');
            setTimeout(() => setMessage(''), 3000);
        } catch (err) {
            setMessage(err.response?.data?.message || 'Failed to add review');
        }
    };

    const handleOrderSubmit = async (e) => {
        e.preventDefault();
        if (!user) {
            navigate('/login');
            return;
        }
        setSubmitting(true);

        try {
            const deliveryDate = new Date();
            deliveryDate.setDate(deliveryDate.getDate() + gig.deliveryTime);

            await createOrder({
                gigId: gig._id,
                gigTitle: gig.title,
                clientId: user._id,
                clientName: user.name,
                freelancerId: gig.freelancerId,
                freelancerName: gig.freelancerName,
                totalAmount: gig.price,
                requirements: orderForm.requirements,
                deliveryDate: deliveryDate.toISOString()
            });
            setShowOrderForm(false);
            setMessage('Order placed successfully!');
            setTimeout(() => navigate('/orders'), 2000);
        } catch (err) {
            setMessage(err.response?.data?.message || 'Failed to place order');
        } finally {
            setSubmitting(false);
        }
    };

    const getInitials = (name) => {
        return name ? name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) : '?';
    };

    const renderStars = (rating) => {
        return [...Array(5)].map((_, i) => (
            <FiStar key={i} style={{ fill: i < rating ? '#f59e0b' : 'none', color: '#f59e0b' }} />
        ));
    };

    if (loading) {
        return <div className="spinner-container"><div className="spinner"></div></div>;
    }

    if (!gig) {
        return (
            <div className="empty-state" style={{ marginTop: '4rem' }}>
                <div className="empty-state-icon">😕</div>
                <div className="empty-state-title">Gig not found</div>
            </div>
        );
    }

    return (
        <div className="gig-detail-page">
            {message && (
                <div className={`alert ${message.includes('success') ? 'alert-success' : 'alert-error'}`}>
                    {message}
                </div>
            )}

            <div className="gig-detail-header">
                <div className="gig-detail-category">{gig.category}</div>
                <h1 className="gig-detail-title">{gig.title}</h1>
                <div className="gig-detail-seller-info">
                    <div className="gig-detail-seller-avatar">
                        {getInitials(gig.freelancerName)}
                    </div>
                    <div>
                        <div className="gig-detail-seller-name">{gig.freelancerName}</div>
                        <div className="gig-detail-seller-rating">
                            <FiStar className="star" style={{ fill: '#f59e0b' }} />
                            <strong>{gig.averageRating ? gig.averageRating.toFixed(1) : 'New'}</strong>
                            <span>({gig.reviews ? gig.reviews.length : 0} reviews)</span>
                            <span style={{ margin: '0 0.5rem' }}>|</span>
                            <span>{gig.totalOrders} orders completed</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="gig-detail-content">
                {/* Main Content */}
                <div className="gig-detail-main">
                    <div className="gig-detail-description">
                        <h3>About This Gig</h3>
                        <p>{gig.description}</p>
                    </div>

                    {gig.tags && gig.tags.length > 0 && (
                        <div className="gig-detail-tags">
                            {gig.tags.map((tag, index) => (
                                <span key={index} className="gig-detail-tag">{tag}</span>
                            ))}
                        </div>
                    )}

                    {/* Reviews */}
                    <div className="reviews-section">
                        <h3>Reviews ({gig.reviews ? gig.reviews.length : 0})</h3>

                        {gig.reviews && gig.reviews.length > 0 ? (
                            gig.reviews.map((review, index) => (
                                <div key={index} className="review-item">
                                    <div className="review-header">
                                        <div className="review-user">
                                            <div className="review-avatar">{getInitials(review.userName)}</div>
                                            <span className="review-name">{review.userName}</span>
                                        </div>
                                        <div className="review-rating">{renderStars(review.rating)}</div>
                                    </div>
                                    <p className="review-comment">{review.comment}</p>
                                </div>
                            ))
                        ) : (
                            <p style={{ color: 'var(--text-muted)', padding: '1rem 0' }}>No reviews yet</p>
                        )}

                        {/* Add Review Form */}
                        {user && user._id !== gig.freelancerId && (
                            <form onSubmit={handleReviewSubmit} style={{ marginTop: '1.5rem' }}>
                                <h4 style={{ marginBottom: '1rem' }}>Leave a Review</h4>
                                <div className="form-group">
                                    <label className="form-label">Rating</label>
                                    <select
                                        className="form-select"
                                        value={reviewForm.rating}
                                        onChange={(e) => setReviewForm({ ...reviewForm, rating: e.target.value })}
                                        id="review-rating"
                                    >
                                        {[5, 4, 3, 2, 1].map(r => (
                                            <option key={r} value={r}>{r} Star{r > 1 ? 's' : ''}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="form-group">
                                    <textarea
                                        className="form-textarea"
                                        placeholder="Share your experience..."
                                        value={reviewForm.comment}
                                        onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                                        required
                                        rows={3}
                                        id="review-comment"
                                    />
                                </div>
                                <button type="submit" className="navbar-btn btn-primary" id="review-submit">
                                    Submit Review
                                </button>
                            </form>
                        )}
                    </div>
                </div>

                {/* Sidebar */}
                <div className="gig-detail-sidebar">
                    <div className="gig-sidebar-card">
                        <div className="gig-sidebar-price">₹{gig.price}</div>
                        <div className="gig-sidebar-delivery">
                            <FiClock /> {gig.deliveryTime} day{gig.deliveryTime > 1 ? 's' : ''} delivery
                        </div>
                        <div className="gig-sidebar-features">
                            <div className="gig-sidebar-feature">
                                <FiCheck className="check" /> Unlimited Revisions
                            </div>
                            <div className="gig-sidebar-feature">
                                <FiCheck className="check" /> Source File Included
                            </div>
                            <div className="gig-sidebar-feature">
                                <FiCheck className="check" /> Commercial Use
                            </div>
                        </div>

                        {!showOrderForm ? (
                            <button
                                className="gig-sidebar-btn btn-primary"
                                onClick={() => {
                                    if (!user) {
                                        navigate('/login');
                                        return;
                                    }
                                    setShowOrderForm(true);
                                }}
                                id="order-continue-btn"
                            >
                                Continue (₹{gig.price})
                            </button>
                        ) : (
                            <form onSubmit={handleOrderSubmit}>
                                <div className="form-group">
                                    <label className="form-label">Describe your requirements</label>
                                    <textarea
                                        className="form-textarea"
                                        placeholder="Tell the freelancer what you need..."
                                        value={orderForm.requirements}
                                        onChange={(e) => setOrderForm({ requirements: e.target.value })}
                                        required
                                        rows={4}
                                        id="order-requirements"
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="gig-sidebar-btn btn-success"
                                    disabled={submitting}
                                    id="order-submit-btn"
                                >
                                    {submitting ? 'Placing Order...' : '🎉 Place Order'}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GigDetails;
