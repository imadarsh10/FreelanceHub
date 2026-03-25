import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiStar, FiClock } from 'react-icons/fi';

const GigCard = ({ gig }) => {
    const navigate = useNavigate();

    const getInitials = (name) => {
        return name ? name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) : '?';
    };

    const getCategoryEmoji = (category) => {
        const emojis = {
            'Web Development': '🌐',
            'Mobile Development': '📱',
            'UI/UX Design': '🎨',
            'Graphic Design': '✏️',
            'Content Writing': '📝',
            'Digital Marketing': '📢',
            'Video Editing': '🎬',
            'Data Entry': '📊',
            'SEO': '🔍',
            'Other': '💼'
        };
        return emojis[category] || '💼';
    };

    return (
        <div className="gig-card" onClick={() => navigate(`/gig/${gig._id}`)} id={`gig-card-${gig._id}`}>
            <div className="gig-card-image">
                <span>{getCategoryEmoji(gig.category)}</span>
                <span className="gig-card-badge">{gig.category}</span>
            </div>
            <div className="gig-card-body">
                <div className="gig-card-seller">
                    <div className="gig-card-seller-avatar">
                        {getInitials(gig.freelancerName)}
                    </div>
                    <span className="gig-card-seller-name">{gig.freelancerName}</span>
                </div>
                <h3 className="gig-card-title">{gig.title}</h3>
                <div className="gig-card-rating">
                    <FiStar className="star" />
                    <strong>{gig.averageRating ? gig.averageRating.toFixed(1) : 'New'}</strong>
                    <span className="count">({gig.reviews ? gig.reviews.length : 0})</span>
                </div>
                <div className="gig-card-footer">
                    <div>
                        <div className="gig-card-price-label">Starting at</div>
                        <div className="gig-card-price">₹{gig.price}</div>
                    </div>
                    <div className="gig-card-delivery">
                        <FiClock /> {gig.deliveryTime}d delivery
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GigCard;
