import React, { useState } from 'react';
import api from '../api/axios';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const RaiseComplaint = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ title: '', description: '', issueType: 'TECHNICAL' });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => setFormData({...formData, [e.target.name]: e.target.value});

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.post('/complaints', formData);
            toast.success("Complaint submitted successfully!");
            navigate('/complaints');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Submission failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto">
            <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
                <div className="mb-6">
                    <h2 className="text-2xl font-bold text-gray-800 tracking-tight">Raise a New Issue</h2>
                    <p className="text-gray-500 mt-1">Please provide clear details so we can resolve it quickly.</p>
                </div>
                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                        <input 
                            type="text" name="title" required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition"
                            placeholder="Brief summary of the issue"
                            onChange={handleChange} 
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Issue Type</label>
                        <select name="issueType" onChange={handleChange} value={formData.issueType}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none bg-white">
                            <option value="TECHNICAL">Technical Problem</option>
                            <option value="PAYMENT">Payment Issue</option>
                            <option value="SERVICE">Service Quality</option>
                            <option value="OTHER">Other</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                        <textarea 
                            name="description" required rows="5"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition"
                            placeholder="Detailed explanation of what went wrong..."
                            onChange={handleChange} 
                        />
                    </div>
                    
                    <div className="flex space-x-3 pt-2">
                        <button 
                            type="submit" disabled={loading}
                            className="flex-1 bg-primary-600 text-white font-medium py-2.5 rounded-lg hover:bg-primary-700 transition shadow-sm disabled:opacity-70"
                        >
                            {loading ? 'Submitting...' : 'Submit Issue'}
                        </button>
                        <button 
                            type="button" onClick={() => navigate('/complaints')}
                            className="px-6 bg-gray-100 text-gray-700 font-medium py-2.5 rounded-lg hover:bg-gray-200 transition"
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};
export default RaiseComplaint;
