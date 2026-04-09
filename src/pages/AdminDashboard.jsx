import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import { toast } from 'react-toastify';
import { MessageSquare } from 'lucide-react';

const AdminDashboard = () => {
    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('ALL');
    const [updating, setUpdating] = useState(null);
    const [responseInput, setResponseInput] = useState({});

    useEffect(() => {
        fetchComplaints();
    }, []);

    const fetchComplaints = async () => {
        try {
            const res = await api.get('/complaints/all');
            setComplaints(res.data);
            const initialResponses = {};
            res.data.forEach(c => initialResponses[c.id] = c.adminResponse || '');
            setResponseInput(initialResponses);
        } catch (err) {
            toast.error("Failed to load complaints");
        } finally {
            setLoading(false);
        }
    };

    const handleUpdate = async (id, status) => {
        try {
            setUpdating(id);
            await api.put(`/complaints/${id}/admin`, { 
                status, 
                adminResponse: responseInput[id] 
            });
            toast.success("Complaint updated successfully");
            fetchComplaints();
        } catch (err) {
            toast.error(err.response?.data?.message || "Update failed");
        } finally {
            setUpdating(null);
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

    const filteredComplaints = filter === 'ALL' ? complaints : complaints.filter(c => c.status === filter);

    if (loading) return <div className="text-center py-20 text-gray-500">Loading admin dashboard...</div>;

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800 tracking-tight">Admin Dashboard</h1>
                    <p className="text-gray-500 mt-1">Manage and resolve user issues</p>
                </div>
                <div className="flex items-center space-x-2">
                    <label className="text-sm font-medium text-gray-600">Filter Status:</label>
                    <select 
                        value={filter} 
                        onChange={(e) => setFilter(e.target.value)}
                        className="px-3 py-1.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none text-sm bg-white"
                    >
                        <option value="ALL">All Issues</option>
                        <option value="OPEN">Open</option>
                        <option value="IN_PROGRESS">In Progress</option>
                        <option value="RESOLVED">Resolved</option>
                        <option value="CLOSED">Closed</option>
                    </select>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm whitespace-nowrap">
                        <thead className="bg-gray-50 border-b border-gray-100 text-gray-600 uppercase tracking-wider font-semibold text-xs">
                            <tr>
                                <th className="px-6 py-4">Issue Details</th>
                                <th className="px-6 py-4">Type</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Action & Response</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {filteredComplaints.length === 0 ? (
                                <tr><td colSpan="4" className="text-center py-10 text-gray-500">No issues match the selected filter.</td></tr>
                            ) : filteredComplaints.map(c => (
                                <tr key={c.id} className="hover:bg-gray-50/50 transition align-top">
                                    <td className="px-6 py-4 max-w-sm whitespace-normal">
                                        <p className="font-bold text-gray-800 mb-1">{c.title}</p>
                                        <p className="text-gray-500 text-xs line-clamp-2">{c.description}</p>
                                        <p className="text-gray-400 text-xs mt-2 font-mono">User: {c.userId}</p>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="text-xs font-medium text-gray-600 bg-gray-100 px-2.5 py-1 rounded-md">{c.issueType}</span>
                                        <p className="text-xs text-gray-400 mt-2">{new Date(c.createdAt).toLocaleDateString()}</p>
                                    </td>
                                    <td className="px-6 py-4">
                                        <select 
                                            value={c.status}
                                            onChange={(e) => handleUpdate(c.id, e.target.value)}
                                            disabled={updating === c.id}
                                            className={`text-xs font-bold outline-none rounded-full px-3 py-1 border cursor-pointer ${getStatusColor(c.status)}`}
                                        >
                                            <option value="OPEN" className="bg-white text-gray-800">OPEN</option>
                                            <option value="IN_PROGRESS" className="bg-white text-gray-800">IN PROGRESS</option>
                                            <option value="RESOLVED" className="bg-white text-gray-800">RESOLVED</option>
                                            <option value="CLOSED" className="bg-white text-gray-800">CLOSED</option>
                                        </select>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col space-y-2">
                                            <textarea 
                                                value={responseInput[c.id] || ''}
                                                onChange={(e) => setResponseInput({...responseInput, [c.id]: e.target.value})}
                                                placeholder="Add your response..."
                                                className="w-full text-xs px-3 py-2 border rounded-md focus:border-primary-500 focus:ring-1 focus:ring-primary-500 outline-none transition resize-none"
                                                rows="2"
                                            />
                                            <button 
                                                onClick={() => handleUpdate(c.id, c.status)}
                                                disabled={updating === c.id}
                                                className="self-end bg-primary-50 text-primary-700 hover:bg-primary-100 px-3 py-1.5 rounded text-xs font-semibold flex items-center space-x-1 transition border border-primary-200 disabled:opacity-50"
                                            >
                                                <MessageSquare size={14} /> <span>Save Response</span>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};
export default AdminDashboard;
