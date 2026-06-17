import React, { useEffect, useState } from 'react';
import Sidebar from '../../../Component/Sidebar';
import ProfileDisplay from './components/ProfileDisplay'
import ProfileForm from './components/ProfileForm';
import axiosInstance from '../../../axiosInstance/axios';
import PageLoader, { PageError } from '../../../Component/PageLoader';

const PartnerProfile = () => {
  const [activeTab, setActiveTab] = useState('view');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [partnerDetails, setpartnerDetails] = useState();
  const [refresh, setRefresh] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // TODO: Replace hardcoded ID with dynamic partner service provider ID
  const id = 1;

  const fetchPartnerProfile = () => {
    setLoading(true);
    setError(null);
    axiosInstance.get(`/api/services/partner-service-providers/${id}/`)
      .then(res => {
        setpartnerDetails(res.data);
      })
      .catch(err => {
        console.error('Error fetching partner profile:', err);
        setError(err.response?.data?.error?.message || 'Failed to load partner profile.');
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchPartnerProfile();
  }, [refresh]);

  if (loading) {
    return (
      <div className="flex h-screen overflow-hidden bg-gray-50 font-sans">
        <Sidebar isOpen={false} onClose={() => {}} />
        <main className="flex-1 h-full overflow-y-auto">
          <PageLoader message="Loading partner profile..." />
        </main>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-screen overflow-hidden bg-gray-50 font-sans">
        <Sidebar isOpen={false} onClose={() => {}} />
        <main className="flex-1 h-full overflow-y-auto">
          <PageError message={error} onRetry={fetchPartnerProfile} />
        </main>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50 font-sans relative">


      
      {/* 1. Sidebar Component */}
      <Sidebar 
        isOpen={isMobileSidebarOpen} 
        onClose={() => setIsMobileSidebarOpen(false)} 
        activeSection="Partners"
      />
      
      {/* 2. Main Content Area */}
      <main className="flex-1 h-full overflow-y-auto transition-all duration-300">
        
        {/* Mobile Header / Toggle Bar */}
        <div className="sm:hidden flex items-center justify-between p-4 bg-white border-b border-slate-200 sticky top-0 z-30">
          <span className="font-bold text-blue-600">partnerPanel</span>
          <button 
            onClick={() => setIsMobileSidebarOpen(true)}
            className="p-2 bg-slate-100 rounded-lg text-slate-600 active:scale-95 transition-transform"
          >
            <i className="fa-solid fa-bars-staggered text-xl"></i>
          </button>
        </div>

        <div className="p-4 md:p-12 max-w-5xl mx-auto">
          
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-800">{partnerDetails.name}</h1>
            <p className="text-slate-500">Manage how your customers see your business.</p>
          </div>

          {/* Tab Navigation */}
          <div className="flex border-b border-slate-200 mb-8 space-x-8 overflow-x-auto no-scrollbar">
            <button 
              onClick={() => setActiveTab('view')}
              className={`pb-4 text-xs md:text-sm whitespace-nowrap transition-all border-b-2 ${
                activeTab === 'view' 
                ? 'font-bold text-orange-600 border-orange-600' 
                : 'font-medium text-slate-500 border-transparent hover:text-slate-700'
              }`}
            >
              <i className="fas fa-eye mr-2"></i> VIEW DETAILS
            </button>
            <button 
              onClick={() => setActiveTab('edit')}
              className={`pb-4 text-xs md:text-sm whitespace-nowrap transition-all border-b-2 ${
                activeTab === 'edit' 
                ? 'font-bold text-orange-600 border-orange-600' 
                : 'font-medium text-slate-500 border-transparent hover:text-slate-700'
              }`}
            >
              <i className="fas fa-pen-to-square mr-2"></i> EDIT DETAILS
            </button>
          </div>

          {/* Conditional Rendering of Tabs */}
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
            {activeTab === 'view' ? <ProfileDisplay partner={partnerDetails}/> : <ProfileForm refresh={setRefresh} />}
          </div>
        </div>
      </main>
    </div>
  );
};

export default PartnerProfile;