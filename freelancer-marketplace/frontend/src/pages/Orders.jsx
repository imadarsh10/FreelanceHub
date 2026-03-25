import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiClock, FiDollarSign } from 'react-icons/fi';
import { getOrdersByUser, updateOrderStatus } from '../services/api';

const Orders = ({ user }) => {
    const navigate = useNavigate();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }
        fetchOrders();
    }, [user]);

    const fetchOrders = async () => {
        try {
            const data = await getOrdersByUser(user._id, user.role);
            setOrders(data);
        } catch (error) {
            console.error('Error fetching orders');
        } finally {
            setLoading(false);
        }
    };

    const handleStatusChange = async (orderId, newStatus) => {
        try {
            await updateOrderStatus(orderId, newStatus);
            fetchOrders();
        } catch (error) {
            console.error('Error updating order');
        }
    };

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });
    };

    if (loading) {
        return <div className="spinner-container"><div className="spinner"></div></div>;
    }

    return (
        <div className="orders-page">
            <div className="section-header" style={{ textAlign: 'left', marginBottom: '2rem' }}>
                <h1 className="section-title">My Orders</h1>
                <p className="section-subtitle">
                    {user.role === 'freelancer' ? 'Orders you need to fulfill' : 'Orders you have placed'}
                </p>
            </div>

            {orders.length === 0 ? (
                <div className="empty-state">
                    <div className="empty-state-icon">📋</div>
                    <div className="empty-state-title">No orders yet</div>
                    <div className="empty-state-text">
                        {user.role === 'client'
                            ? 'Browse gigs and place your first order!'
                            : 'Orders from clients will appear here'}
                    </div>
                </div>
            ) : (
                orders.map(order => (
                    <div key={order._id} className="order-card">
                        <div className="order-header">
                            <h3 className="order-title">{order.gigTitle}</h3>
                            <span className={`order-status status-${order.status}`}>
                                {order.status.replace('_', ' ')}
                            </span>
                        </div>

                        <div className="order-details">
                            <div>
                                <div className="order-detail-label">
                                    {user.role === 'freelancer' ? 'Client' : 'Freelancer'}
                                </div>
                                <div>
                                    {user.role === 'freelancer' ? order.clientName : order.freelancerName}
                                </div>
                            </div>
                            <div>
                                <div className="order-detail-label">Amount</div>
                                <div style={{ color: 'var(--success)', fontWeight: 600 }}>₹{order.totalAmount}</div>
                            </div>
                            <div>
                                <div className="order-detail-label">Delivery By</div>
                                <div>{formatDate(order.deliveryDate)}</div>
                            </div>
                        </div>

                        {order.requirements && (
                            <div style={{ marginTop: '1rem', padding: '0.75rem', background: 'var(--bg-glass)', borderRadius: 'var(--radius-sm)' }}>
                                <div className="order-detail-label" style={{ marginBottom: '0.35rem' }}>Requirements</div>
                                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{order.requirements}</p>
                            </div>
                        )}

                        {/* Action Buttons */}
                        <div className="order-actions">
                            {user.role === 'freelancer' && order.status === 'pending' && (
                                <>
                                    <button
                                        className="order-action-btn btn-success"
                                        onClick={() => handleStatusChange(order._id, 'accepted')}
                                    >
                                        Accept Order
                                    </button>
                                    <button
                                        className="order-action-btn btn-danger"
                                        onClick={() => handleStatusChange(order._id, 'cancelled')}
                                    >
                                        Decline
                                    </button>
                                </>
                            )}
                            {user.role === 'freelancer' && order.status === 'accepted' && (
                                <button
                                    className="order-action-btn btn-primary"
                                    onClick={() => handleStatusChange(order._id, 'in_progress')}
                                >
                                    Start Working
                                </button>
                            )}
                            {user.role === 'freelancer' && order.status === 'in_progress' && (
                                <button
                                    className="order-action-btn btn-success"
                                    onClick={() => handleStatusChange(order._id, 'delivered')}
                                >
                                    Mark as Delivered
                                </button>
                            )}
                            {user.role === 'client' && order.status === 'delivered' && (
                                <button
                                    className="order-action-btn btn-success"
                                    onClick={() => handleStatusChange(order._id, 'completed')}
                                >
                                    ✅ Accept Delivery
                                </button>
                            )}
                            {order.status === 'completed' && (
                                <span style={{ color: 'var(--success)', fontWeight: 600, fontSize: '0.9rem' }}>
                                    ✅ Completed on {formatDate(order.completedAt)}
                                </span>
                            )}
                        </div>
                    </div>
                ))
            )}
        </div>
    );
};

export default Orders;
