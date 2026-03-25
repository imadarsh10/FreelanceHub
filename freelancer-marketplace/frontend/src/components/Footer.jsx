import React from 'react';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div>
                    <div className="footer-brand">🚀 FreelanceHub</div>
                    <p className="footer-description">
                        Connect with top freelancers worldwide. Get your projects done with quality and speed.
                    </p>
                </div>
                <div>
                    <h4 className="footer-title">For Clients</h4>
                    <span className="footer-link">Browse Gigs</span>
                    <span className="footer-link">Post a Project</span>
                    <span className="footer-link">How It Works</span>
                    <span className="footer-link">Trust & Safety</span>
                </div>
                <div>
                    <h4 className="footer-title">For Freelancers</h4>
                    <span className="footer-link">Create a Gig</span>
                    <span className="footer-link">Manage Orders</span>
                    <span className="footer-link">Seller Tips</span>
                    <span className="footer-link">Community</span>
                </div>
                <div>
                    <h4 className="footer-title">Company</h4>
                    <span className="footer-link">About Us</span>
                    <span className="footer-link">Careers</span>
                    <span className="footer-link">Privacy Policy</span>
                    <span className="footer-link">Terms of Service</span>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; 2024 FreelanceHub. All rights reserved. Built with ❤️ for freelancers.</p>
            </div>
        </footer>
    );
};

export default Footer;
