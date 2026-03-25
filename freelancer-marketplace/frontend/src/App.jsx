import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import BrowseGigs from './pages/BrowseGigs';
import AddGig from './pages/AddGig';
import GigDetails from './pages/GigDetails';
import Orders from './pages/Orders';
import Profile from './pages/Profile';

function App() {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    return (
        <div className="App">
            <Navbar user={user} setUser={setUser} />
            <main>
                <Routes>
                    <Route path="/" element={<Home user={user} />} />
                    <Route path="/login" element={<Login setUser={setUser} />} />
                    <Route path="/register" element={<Register setUser={setUser} />} />
                    <Route path="/gigs" element={<BrowseGigs />} />
                    <Route path="/add-gig" element={<AddGig user={user} />} />
                    <Route path="/gig/:id" element={<GigDetails user={user} />} />
                    <Route path="/orders" element={<Orders user={user} />} />
                    <Route path="/profile/:id" element={<Profile user={user} />} />
                </Routes>
            </main>
            <Footer />
            <ToastContainer theme="dark" />
        </div>
    );
}

export default App;
