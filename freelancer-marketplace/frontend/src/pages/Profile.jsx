import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getUserProfile, getGigsByFreelancer } from '../services/api';
import GigCard from '../components/GigCard';

const Profile = ({ user: currentUser }) => {
    const { id } = useParams();
    const [profile, setProfile] = useState(null);
    const [gigs, setGigs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProfile();
    }, [id]);

    const fetchProfile = async () => {
        try {
            const data = await getUserProfile(id);
            setProfile(data);
            if (data.role === 'freelancer') {
                const gigsData = await getGigsByFreelancer(id);
                setGigs(gigsData);
            }
        } catch (error) {
            console.error('Error fetching profile');
        } finally {
            setLoading(false);
        }
    };

    const getInitials = (name) => {
        return name ? name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) : '?';
    };

    if (loading) {
        return <div className="spinner-container"><div className="spinner"></div></div>;
    }

    if (!profile) {
        return (
            <div className="empty-state" style={{ marginTop: '4rem' }}>
                <div className="empty-state-icon">😕</div>
                <div className="empty-state-title">Profile not found</div>
            </div>
        );
    }

    return (
        <div className="profile-page">
            <div className="profile-header">
                <div className="profile-avatar-large">
                    {getInitials(profile.name)}
                </div>
                <h1 className="profile-name">{profile.name}</h1>
                <div className="profile-role">{profile.role}</div>
                {profile.location && (
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.5rem' }}>
                        📍 {profile.location}
                    </p>
                )}
                {profile.bio && <p className="profile-bio">{profile.bio}</p>}
                {profile.skills && profile.skills.length > 0 && (
                    <div className="profile-skills">
                        {profile.skills.map((skill, index) => (
                            <span key={index} className="skill-tag">{skill}</span>
                        ))}
                    </div>
                )}
            </div>

            {/* Freelancer's Gigs */}
            {profile.role === 'freelancer' && (
                <div>
                    <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>
                        Gigs by {profile.name}
                    </h2>
                    {gigs.length > 0 ? (
                        <div className="gigs-grid">
                            {gigs.map(gig => (
                                <GigCard key={gig._id} gig={gig} />
                            ))}
                        </div>
                    ) : (
                        <div className="empty-state">
                            <div className="empty-state-icon">📦</div>
                            <div className="empty-state-title">No gigs posted yet</div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default Profile;
