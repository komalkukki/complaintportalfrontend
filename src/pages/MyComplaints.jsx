import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import { toast } from 'react-toastify';
import { FileEdit, Trash2, PlusCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const MyComplaints = () => {
    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState(null);
    const [editData, setEditData] = useState({});

    useEffect(() => {
        fetchComplaints();
    }, []);

    const fetchComplaints = async () => {
        try {
            const res = await api.get('/complaints');
            setComplaints(res.data);
        } catch (err) {
            toast.error("Failed to load complaints");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if(!window.confirm("Are you sure you want to delete this complaint?")) return;
        try {
            await api.delete(`/complaints/${id}`);
            toast.success("Complaint deleted");
            fetchComplaints();
        } catch (err) {
            toast.error(err.response?.data?.message || "Delete failed");
        }
    };

    const handleEditStart = (complaint) => {
        setEditing(complaint.id);
        setEditData({ title: complaint.title, description: complaint.description, issueType: complaint.issueType });
    };

    const handleEditSave = async (id) => {
        try {
            await api.put(`/complaints/${id}`, editData);
            toast.success("Complaint updated");
            setEditing(null);
            fetchComplaints();
        } catch (err) {
            toast.error(err.response?.data?.message || "Update failed");
        }
    };

    const getStatusColor = (status) => {
        switch(status) {
            case 'OPEN': return 'bg-blue-100 text-blue-800 border-blue-200';
            case 'IN_PROGRESS': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            case 'RESOLVED': return 'bg-green-100 text-green-800 border-green-200';
            case 'CLOSED': return 'bg-gray-100 text-gray-800 border-gray-200';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    if(loading) return <div className="text-center py-20 text-gray-500">Loading complaints...</div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800 tracking-tight">My Issues</h1>
                    <p className="text-gray-500 mt-1">Track and manage your submitted complaints</p>
                </div>
                <Link to="/raise-complaint" className="bg-primary-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-primary-700 transition flex items-center space-x-2">
                    <PlusCircle size={18} /><span>New Issue</span>
                </Link>
            </div>

            {complaints.length === 0 ? (
                <div className="bg-white p-12 rounded-xl border border-gray-100 shadow-sm text-center">
                    <h3 className="text-lg font-medium text-gray-800">No issues found</h3>
                    <p className="text-gray-500 mt-2">You haven't raised any complaints yet.</p>
                </div>
            ) : (
                <div className="grid gap-4">
                    {complaints.map(c => (
                        <div key={c.id} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm transition hover:shadow-md">
                            {editing === c.id ? (
                                <div className="space-y-4">
                                    <input 
                                        type="text" value={editData.title} 
                                        onChange={e => setEditData({...editData, title: e.target.value})}
                                        className="w-full px-3 py-2 border rounded-md outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                                    />
                                    <select 
                                        value={editData.issueType} 
                                        onChange={e => setEditData({...editData, issueType: e.target.value})}
                                        className="w-full px-3 py-2 border rounded-md outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 bg-white"
                                    >
                                        <option value="TECHNICAL">Technical</option>
                                        <option value="PAYMENT">Payment</option>
                                        <option value="SERVICE">Service</option>
                                        <option value="OTHER">Other</option>
                                    </select>
                                    <textarea 
                                        value={editData.description} 
                                        onChange={e => setEditData({...editData, description: e.target.value})}
                                        className="w-full px-3 py-2 border rounded-md outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500" rows="3"
                                    />
                                    <div className="flex space-x-2">
                                        <button onClick={() => handleEditSave(c.id)} className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 text-sm font-medium transition">Save</button>
                                        <button onClick={() => setEditing(null)} className="bg-gray-100 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-200 text-sm font-medium transition">Cancel</button>
                                    </div>
                                </div>
                            ) : (
                                <div>
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <div className="flex items-center space-x-3 mb-1">
                                                <h3 className="text-lg font-bold text-gray-800">{c.title}</h3>
                                                <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getStatusColor(c.status)}`}>
                                                    {c.status}
                                                </span>
                                            </div>
                                            <div className="flex items-center space-x-4 text-xs font-medium text-gray-500 uppercase tracking-wide">
                                                <span>{c.issueType}</span>
                                                <span>•</span>
                                                <span>{new Date(c.createdAt).toLocaleDateString()}</span>
                                            </div>
                                        </div>
                                        {c.status === 'OPEN' && (
                                            <div className="flex space-x-2">
                                                <button onClick={() => handleEditStart(c)} className="p-1.5 text-gray-400 hover:text-primary-600 rounded bg-gray-50 hover:bg-primary-50 transition border border-transparent hover:border-primary-100">
                                                    <FileEdit size={16} />
                                                </button>
                                                <button onClick={() => handleDelete(c.id)} className="p-1.5 text-gray-400 hover:text-red-600 rounded bg-gray-50 hover:bg-red-50 transition border border-transparent hover:border-red-100">
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                    <p className="text-gray-600 text-sm mt-3 leading-relaxed whitespace-pre-wrap">{c.description}</p>
                                    
                                    {c.adminResponse && (
                                        <div className="mt-4 bg-primary-50 border border-primary-100 p-4 rounded-lg">
                                            <h4 className="text-xs font-bold text-primary-800 uppercase tracking-wide mb-1">Admin Response</h4>
                                            <p className="text-sm text-primary-900">{c.adminResponse}</p>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};
export default MyComplaints;
