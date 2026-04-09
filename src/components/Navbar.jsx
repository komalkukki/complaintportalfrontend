import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LogOut, LayoutDashboard, FileText } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="bg-white shadow-sm border-b sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center space-x-2 text-primary-600 font-bold text-xl tracking-tight">
                            <span>IssuePortal</span>
                        </Link>
                    </div>
                    <div className="flex items-center space-x-4">
                        <span className="text-sm text-gray-500 font-medium hidden sm:block">
                            Welcome, {user.name} ({user.role})
                        </span>
                        
                        {user.role === 'ADMIN' ? (
                            <Link to="/admin" className="text-gray-600 hover:text-primary-600 font-medium flex items-center space-x-1 px-3 py-2 rounded-md hover:bg-gray-50 transition">
                                <LayoutDashboard size={18} /><span>Dashboard</span>
                            </Link>
                        ) : (
                            <>
                                <Link to="/complaints" className="text-gray-600 hover:text-primary-600 font-medium flex items-center space-x-1 px-3 py-2 rounded-md hover:bg-gray-50 transition">
                                    <FileText size={18} /><span>My Complaints</span>
                                </Link>
                                <Link to="/raise-complaint" className="bg-primary-600 text-white font-medium flex items-center px-4 py-2 rounded-md hover:bg-primary-700 transition shadow-sm gap-2">
                                    <span>Raise Issue</span>
                                </Link>
                            </>
                        )}
                        <button 
                            onClick={handleLogout}
                            className="text-gray-600 hover:text-red-600 flex items-center space-x-1 p-2 rounded-md hover:bg-red-50 transition"
                            title="Logout"
                        >
                            <LogOut size={18} />
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
