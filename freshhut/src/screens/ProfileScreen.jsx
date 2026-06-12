// src/screens/ProfileScreen.jsx

import React, { useState, useEffect } from 'react'; 
import { api } from '../services/api'; 
import { FaUserEdit } from 'react-icons/fa'; // Only need FaUserEdit icon now

const initialProfileState = {
    username: '',
    email: '',
    fullName: '',
    role: '',
};

export default function ProfileScreen() {
    const [profile, setProfile] = useState(initialProfileState);
    const [updateForm, setUpdateForm] = useState(initialProfileState);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    
    const userId = sessionStorage.getItem('userId');
    
    const fetchProfileData = () => {
        setLoading(true);
        api.getUserProfile(userId)
            .then(data => {
                setProfile(data);
                setUpdateForm({
                    username: data.username,
                    email: data.email,
                    fullName: data.fullName,
                    role: data.role,
                }); 
                setLoading(false);
            })
            .catch(err => {
                setError('Failed to fetch profile details.');
                console.error('Profile fetch failed:', err);
                setLoading(false);
            });
    };

    useEffect(() => {
        if (userId) {
            fetchProfileData();
        } else {
            setError('User not authenticated. Please log in.');
            setLoading(false);
        }
    }, [userId]);

    const handleChange = (e) => {
        setUpdateForm({ ...updateForm, [e.target.name]: e.target.value });
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');
        
        try {
            const updateData = {
                username: updateForm.username, 
                email: updateForm.email,
                fullName: updateForm.fullName,
            };

            await api.updateUserProfile(userId, updateData);
            
            fetchProfileData();
            
            setMessage('Profile updated successfully!');
            
        } catch (err) {
            const msg = err.response?.data?.message || 'Update failed. Check inputs.';
            setError(msg);
        }
    };

    if (loading) {
        return <div className="p-4">Loading user profile...</div>;
    }

    if (error && !userId) {
        return <div className="alert alert-danger p-4">Please log in to view your profile.</div>;
    }
    
    return (
        <div className="w-100 p-4" style={{ minHeight: '100vh', margin: '0 auto' }}>
            
            <div className="d-flex w-100 bg-white shadow-lg rounded-4 overflow-hidden" style={{ height: 'auto', minHeight: '650px' }}>
                
                {/* 🟢 LEFT DECORATIVE BAR (35% width) */}
                <div className="bg-brand flex-shrink-0 d-flex flex-column align-items-center justify-content-center p-5" style={{ width: '35%' }}>
                    <h1 className="text-white fw-bold display-4 text-center">
                        Your Profile
                    </h1>
                    <p className="text-white text-center mt-3">
                        Review and manage your account details securely.
                    </p>
                </div>

                {/* 📝 RIGHT CONTENT (65% width) */}
                <div className="flex-grow-1 p-5 d-flex flex-column">
                    <h2 className="fw-bold mb-4 text-brand">My Account</h2>
                    {error && <div className="alert alert-danger small">{error}</div>}
                    {message && <div className="alert alert-success small">{message}</div>}
                    
                    <div className="row g-4 flex-grow-1">
                        
                        {/* 1. VIEW PROFILE CARD (Stacked - col-12) */}
                        <div className="col-12"> 
                            <div className="product-card p-0 h-100 border rounded-3 overflow-hidden shadow-sm">
                                
                                {/* Header Panel */}
                                <div className="bg-brand-light p-4 border-bottom border-brand">
                                    {/* ⚡ FINAL FIX: Clean ID Display */}
                                    <h4 className="mb-0 fw-bold text-brand">
                                        <FaUserEdit className="me-2"/> Current Details ID: {profile.id || userId}
                                    </h4>
                                </div>
                                
                                {/* Body Panel */}
                                <div className="p-4 bg-white">
                                    {/* ⚡ FIX: Added spacing (mb-3) */}
                                    <p className="mb-3"><strong>Username:</strong> {profile.username}</p>
                                    <p className="mb-3"><strong>Full Name:</strong> {profile.fullName || 'N/A'}</p>
                                    <p className="mb-3"><strong>Email:</strong> {profile.email}</p>
                                    <p className="mb-0"><strong>Role:</strong> <span className="badge bg-brand">{profile.role || 'CUSTOMER'}</span></p>
                                </div>
                            </div>
                        </div>

                        {/* 2. UPDATE PROFILE CARD (Stacked - col-12) */}
                        <div className="col-12"> 
                            <div className="product-card p-4 h-100 shadow-sm">
                                <h4 className="mb-3 fw-bold">Update Account Information</h4>
                                <form onSubmit={handleUpdate}>
                                    <div className="mb-3">
                                        <label htmlFor="username" className="form-label">Username</label>
                                        <input 
                                            type="text" 
                                            className="form-control" 
                                            name="username" 
                                            id="username" 
                                            value={updateForm.username} 
                                            onChange={handleChange} 
                                            required 
                                            readOnly
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label htmlFor="fullName" className="form-label">Full Name</label>
                                        <input type="text" className="form-control" name="fullName" id="fullName" value={updateForm.fullName || ''} onChange={handleChange} required />
                                    </div>
                                    <div className="mb-3">
                                        <label htmlFor="email" className="form-label">Email</label>
                                        <input type="email" className="form-control" name="email" id="email" value={updateForm.email} onChange={handleChange} required />
                                    </div>
                                    
                                    <button type="submit" className="btn btn-brand w-100 mt-3">Save Changes</button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}