import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createGig } from '../services/api';

const AddGig = ({ user }) => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: 'Web Development',
        price: '',
        deliveryTime: '',
    });
    const [tags, setTags] = useState([]);
    const [tagInput, setTagInput] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const categories = [
        'Web Development', 'Mobile Development', 'UI/UX Design',
        'Graphic Design', 'Content Writing', 'Digital Marketing',
        'Video Editing', 'Data Entry', 'SEO', 'Other'
    ];

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleTagKeyDown = (e) => {
        if (e.key === 'Enter' && tagInput.trim()) {
            e.preventDefault();
            if (!tags.includes(tagInput.trim())) {
                setTags([...tags, tagInput.trim()]);
            }
            setTagInput('');
        }
    };

    const removeTag = (tagToRemove) => {
        setTags(tags.filter(t => t !== tagToRemove));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        if (!user || user.role !== 'freelancer') {
            setError('Only freelancers can post gigs');
            setLoading(false);
            return;
        }

        try {
            await createGig({
                ...formData,
                price: Number(formData.price),
                deliveryTime: Number(formData.deliveryTime),
                tags,
                freelancerId: user._id,
                freelancerName: user.name
            });
            navigate('/gigs');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to create gig');
        } finally {
            setLoading(false);
        }
    };

    if (!user || user.role !== 'freelancer') {
        return (
            <div className="empty-state" style={{ marginTop: '4rem' }}>
                <div className="empty-state-icon">🔒</div>
                <div className="empty-state-title">Access Denied</div>
                <div className="empty-state-text">Only freelancers can post gigs. Please register as a freelancer.</div>
            </div>
        );
    }

    return (
        <div className="add-gig-page">
            <div className="add-gig-card">
                <h1 className="auth-title" style={{ textAlign: 'center', marginBottom: '0.5rem' }}>Post a New Gig</h1>
                <p className="auth-subtitle" style={{ textAlign: 'center' }}>
                    Showcase your skills and start earning
                </p>

                {error && <div className="alert alert-error">{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">Gig Title</label>
                        <input
                            type="text"
                            name="title"
                            className="form-input"
                            placeholder="I will build a responsive website using React"
                            value={formData.title}
                            onChange={handleChange}
                            required
                            id="gig-title"
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Category</label>
                        <select
                            name="category"
                            className="form-select"
                            value={formData.category}
                            onChange={handleChange}
                            id="gig-category"
                        >
                            {categories.map(cat => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Description</label>
                        <textarea
                            name="description"
                            className="form-textarea"
                            placeholder="Describe your gig in detail — what you offer, your experience, deliverables..."
                            value={formData.description}
                            onChange={handleChange}
                            required
                            rows={5}
                            id="gig-description"
                        />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div className="form-group">
                            <label className="form-label">Price (₹)</label>
                            <input
                                type="number"
                                name="price"
                                className="form-input"
                                placeholder="500"
                                value={formData.price}
                                onChange={handleChange}
                                min="5"
                                required
                                id="gig-price"
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Delivery Time (days)</label>
                            <input
                                type="number"
                                name="deliveryTime"
                                className="form-input"
                                placeholder="3"
                                value={formData.deliveryTime}
                                onChange={handleChange}
                                min="1"
                                required
                                id="gig-delivery"
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Tags (press Enter to add)</label>
                        <div className="tags-input-container">
                            {tags.map((tag, index) => (
                                <span key={index} className="tag-chip">
                                    {tag}
                                    <button type="button" onClick={() => removeTag(tag)}>×</button>
                                </span>
                            ))}
                            <input
                                type="text"
                                className="tags-input"
                                placeholder={tags.length === 0 ? "e.g. react, nodejs, responsive..." : ""}
                                value={tagInput}
                                onChange={(e) => setTagInput(e.target.value)}
                                onKeyDown={handleTagKeyDown}
                                id="gig-tags-input"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="form-btn btn-primary"
                        disabled={loading}
                        id="gig-submit"
                        style={{ marginTop: '0.5rem' }}
                    >
                        {loading ? 'Publishing...' : '🚀 Publish Gig'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AddGig;
