import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Sidebar = ({ isOpen, onClose }) => {
    const { pathname } = useLocation();
    const navigate = useNavigate();

    const linkBase = "flex items-center space-x-3 p-3 rounded-xl transition-all duration-200 group";
    const activeStyle = "bg-indigo-600 text-white shadow-md shadow-indigo-900/20";
    const inactiveStyle = "text-slate-400 hover:bg-slate-800 hover:text-white";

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
                    className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-40 sm:hidden"
                    onClick={onClose}
                />
            )}

            <aside className={`
                fixed top-0 left-0 h-screen w-64 bg-slate-900 text-white z-50
                flex flex-col border-r border-slate-800 transform transition-transform duration-300 ease-in-out
                ${isOpen ? 'translate-x-0' : '-translate-x-full'} sm:static sm:translate-x-0
            `}>
                
                <div className="p-6 mb-4 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center">
                            <i className="fa-solid fa-shop text-white text-xs"></i>
                        </div>
                        <span className="text-xl font-bold tracking-tight">Partner<span className="text-indigo-400">Hub</span></span>
                    </div>
                    <button onClick={onClose} className="sm:hidden text-slate-400 hover:text-white">
                        <i className="fa-solid fa-xmark text-xl"></i>
                    </button>
                </div>

                <nav className="flex-1 px-4 space-y-2">
                    
                    <Link to="/partner/dashboard" className={`${linkBase} ${pathname === '/partner/dashboard' ? activeStyle : inactiveStyle}`}>
                        <i className={`fa-solid fa-chart-pie w-5 text-center ${pathname === '/partner/dashboard' ? 'text-white' : 'group-hover:text-indigo-400'}`}></i>
                        <span className="text-sm font-medium">Dashboard</span>
                    </Link>

                    <Link to="/partner/addservices" className={`${linkBase} ${pathname === '/partner/addservices' ? activeStyle : inactiveStyle}`}>
                        <i className={`fa-solid fa-utensils w-5 text-center ${pathname === '/partner/addservices' ? 'text-white' : 'group-hover:text-indigo-400'}`}></i>
                        <span className="text-sm font-medium">Categories</span>
                    </Link>

                    <Link to="/partner/pendingorders" className={`${linkBase} ${pathname === '/partner/pendingorders' ? activeStyle : inactiveStyle}`}>
                        <i className={`fa-solid fa-list-check w-5 text-center ${pathname === '/partner/pendingorders' ? 'text-white' : 'group-hover:text-indigo-400'}`}></i>
                        <span className="text-sm font-medium">Pending Orders</span>
                    </Link>

                    <Link to="/partner/bookings" className={`${linkBase} ${pathname === '/partner/bookings' ? activeStyle : inactiveStyle}`}>
                        <i className={`fa-solid fa-list-check w-5 text-center ${pathname === '/partner/bookings' ? 'text-white' : 'group-hover:text-indigo-400'}`}></i>
                        <span className="text-sm font-medium">Bookings</span>
                    </Link>

                    <Link to="/partner/requests" className={`${linkBase} ${pathname === '/partner/requests' ? activeStyle : inactiveStyle}`}>
                        <i className={`fa-solid fa-clipboard-check w-5 text-center ${pathname === '/partner/requests' ? 'text-white' : 'group-hover:text-indigo-400'}`}></i>
                        <span className="text-sm font-medium">Accept Orders</span>
                    </Link>


                </nav>

                <div className="p-4 mt-auto border-t border-slate-800">
                    <div className="py-3">
                    <Link to="/partner/profile" className={`${linkBase} ${pathname === '/partner/profile' ? activeStyle : inactiveStyle}`}>
                        <i className={`fa-solid fa-user-gear w-5 text-center ${pathname === '/partner/profile' ? 'text-white' : 'group-hover:text-indigo-400'}`}></i>
                        <span className="text-sm font-medium">My Profile</span>
                    </Link>
                    </div>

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

export default Sidebar;