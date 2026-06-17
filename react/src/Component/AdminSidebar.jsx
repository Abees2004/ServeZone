import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const AdminSidebar = ({ isOpen, onClose }) => {
    const { pathname } = useLocation();
    const navigate = useNavigate();

    const baseLink = "flex items-center space-x-4 px-4 py-3 rounded-xl transition-all duration-200 group";
    const activeLink = "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20";
    const inactiveLink = "text-slate-400 hover:bg-slate-800 hover:text-white";

    const handleLogout = () => {
        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
        localStorage.removeItem("role");
        localStorage.removeItem("user");
        toast.success("Logged out successfully");
        navigate("/login");
    };

    return (
        <>
            {isOpen && (
                <div 
                    className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 sm:hidden"
                    onClick={onClose}
                />
            )}

            <aside className={`
                fixed top-0 left-0 h-screen w-72 bg-slate-950 text-white z-50
                flex flex-col border-r border-slate-800 transform transition-transform duration-300 ease-in-out
                ${isOpen ? 'translate-x-0' : '-translate-x-full'} sm:static sm:translate-x-0
            `}>
                
                <div className="p-8 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center">
                            <i className="fa-solid fa-bolt text-white text-xs"></i>
                        </div>
                        <span className="text-xl font-bold tracking-tight">Admin<span className="text-indigo-400">Core</span></span>
                    </div>
                    <button onClick={onClose} className="sm:hidden p-1 text-slate-500 hover:text-white">
                        <i className="fa-solid fa-xmark text-xl"></i>
                    </button>
                </div>

                <nav className="flex-1 px-4 space-y-1.5 overflow-y-auto">
                    
                    <Link to="/admin/dashboard" className={`${baseLink} ${pathname === '/admin/dashboard' ? activeLink : inactiveLink}`}>
                        <i className="fa-solid fa-chart-line w-5 text-center"></i>
                        <span className="text-sm font-medium">Dashboard</span>
                    </Link>

                    <Link to="/admin/cateogories" className={`${baseLink} ${pathname === '/admin/cateogories' ? activeLink : inactiveLink}`}>
                        <i className="fa-solid fa-layer-group w-5 text-center"></i>
                        <span className="text-sm font-medium">Categories</span>
                    </Link>

                    <Link to="/admin/bookings" className={`${baseLink} ${pathname === '/admin/bookings' ? activeLink : inactiveLink}`}>
                        <i className="fa-solid fa-calendar-days w-5 text-center"></i>
                        <span className="text-sm font-medium">Bookings</span>
                    </Link>

                    <Link to="/admin/partnerapproval" className={`${baseLink} ${pathname === '/admin/partnerapproval' ? activeLink : inactiveLink}`}>
                        <i className="fa-solid fa-user-check w-5 text-center"></i>
                        <span className="text-sm font-medium">Partner Approval</span>
                    </Link>

                    <Link to="/admin/users" className={`${baseLink} ${pathname === '/admin/users' ? activeLink : inactiveLink}`}>
                        <i className="fa-solid fa-users w-5 text-center"></i>
                        <span className="text-sm font-medium">Users List</span>
                    </Link>

                    <Link to="/admin/partners" className={`${baseLink} ${pathname === '/admin/partners' ? activeLink : inactiveLink}`}>
                        <i className="fa-solid fa-handshake w-5 text-center"></i>
                        <span className="text-sm font-medium">Our Partners</span>
                    </Link>

                </nav>

                <div className="p-4 mt-auto border-t border-slate-800">
                    <button
                        onClick={handleLogout}
                        className="flex items-center space-x-3 w-full px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all duration-200 group cursor-pointer"
                    >
                        <i className="fa-solid fa-right-from-bracket w-5 text-center group-hover:translate-x-0.5 transition-transform"></i>
                        <span className="text-sm font-medium">Logout</span>
                    </button>
                </div>

            </aside>
        </>
    );
};

export default AdminSidebar;