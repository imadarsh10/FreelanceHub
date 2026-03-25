import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FiSearch } from 'react-icons/fi';
import GigCard from '../components/GigCard';
import { getAllGigs } from '../services/api';

const BrowseGigs = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [gigs, setGigs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState(searchParams.get('search') || '');
    const [category, setCategory] = useState(searchParams.get('category') || '');
    const [sort, setSort] = useState('');

    const categories = [
        '', 'Web Development', 'Mobile Development', 'UI/UX Design',
        'Graphic Design', 'Content Writing', 'Digital Marketing',
        'Video Editing', 'Data Entry', 'SEO', 'Other'
    ];

    useEffect(() => {
        fetchGigs();
    }, [category, sort]);

    const fetchGigs = async () => {
        setLoading(true);
        try {
            const params = {};
            if (category) params.category = category;
            if (search) params.search = search;
            if (sort) params.sort = sort;
            const data = await getAllGigs(params);
            setGigs(data);
        } catch (error) {
            console.error('Error fetching gigs');
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        fetchGigs();
    };

    return (
        <div className="page-container">
            <div className="section-header" style={{ textAlign: 'left', marginBottom: '1.5rem' }}>
                <h1 className="section-title">
                    {category ? category : 'All Gigs'}
                </h1>
                <p className="section-subtitle">
                    {gigs.length} gig{gigs.length !== 1 ? 's' : ''} available
                </p>
            </div>

            {/* Filters */}
            <form className="filters-bar" onSubmit={handleSearch}>
                <div className="search-input-wrapper">
                    <FiSearch className="search-icon" />
                    <input
                        type="text"
                        placeholder="Search gigs..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        id="gig-search"
                    />
                </div>
                <select
                    className="filter-select"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    id="gig-category-filter"
                >
                    <option value="">All Categories</option>
                    {categories.filter(c => c).map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                    ))}
                </select>
                <select
                    className="filter-select"
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                    id="gig-sort-filter"
                >
                    <option value="">Sort By</option>
                    <option value="price_low">Price: Low to High</option>
                    <option value="price_high">Price: High to Low</option>
                    <option value="rating">Top Rated</option>
                    <option value="popular">Most Popular</option>
                </select>
                <button type="submit" className="navbar-btn btn-primary" id="gig-search-btn">
                    Search
                </button>
            </form>

            {/* Gigs Grid */}
            {loading ? (
                <div className="spinner-container">
                    <div className="spinner"></div>
                </div>
            ) : gigs.length > 0 ? (
                <div className="gigs-grid">
                    {gigs.map(gig => (
                        <GigCard key={gig._id} gig={gig} />
                    ))}
                </div>
            ) : (
                <div className="empty-state">
                    <div className="empty-state-icon">🔍</div>
                    <div className="empty-state-title">No gigs found</div>
                    <div className="empty-state-text">
                        Try adjusting your search or filters
                    </div>
                </div>
            )}
        </div>
    );
};

export default BrowseGigs;
