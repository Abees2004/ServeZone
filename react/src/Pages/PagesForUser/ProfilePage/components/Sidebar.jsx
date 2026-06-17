import React from 'react';
import { Link, useNavigate } from 'react-router';

const Sidebar = ({ activeTab, setActiveTab,user }) => {
  if (!user){
    return <p>Loading...</p>
  }
  const tabs = [
    { 
      id: 'overview', 
      label: 'Overview', 
      // Grid Icon SVG
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M3 3h7v7H3V3zm11 0h7v7h-7V3zm-11 11h7v7H3v-7zm11 0h7v7h-7v-7z" />
        </svg>
      )
    },
    { 
      id: 'edit', 
      label: 'Edit Profile', 
      // Pencil Icon SVG
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
      )
    },
  ];
  const navigate=useNavigate()
  
  return (
    <div className="lg:w-1/4">
      <div className="bg-white/70 backdrop-blur-xl border border-white/80 shadow-2xl shadow-black/5 rounded-[26px] p-6 space-y-2">
        {/* Profile Header */}
        <div className="px-4 py-6 text-center border-b border-white/50 mb-4">
          <div className="relative w-24 h-24 mx-auto mb-4">
           <img 
              src={user.image}
              className="rounded-3xl object-cover shadow-2xl w-full h-full"
              alt="Profile"
            />

          </div>
          <h2 className="font-bold text-lg text-slate-800">{user.username}</h2>
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Premium Member</span>
        </div>

        {/* Tab Buttons */}
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 group ${
                isActive 
                  ? 'bg-blue-500 text-white shadow-lg shadow-blue-200 font-bold' 
                  : 'text-slate-500 hover:bg-white font-semibold'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          );
        })}

        <div>
                <Link to={`/partner/register`} className='w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 group>hilo</button text-slate-500 hover:bg-white font-semibold'>Partner Register</Link>
        </div>

        {/* Sign Out Button */}
        <div className="pt-2">
          <button   onClick={() => {
              localStorage.clear();
              navigate('/login')
              }}
             className="w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-red-500 font-bold hover:bg-red-50 transition-all">
            {/* Logout Icon SVG */}
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;