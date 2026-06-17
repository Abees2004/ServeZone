import React, { useEffect, useState } from 'react';
import Navbar from '../../../Component/Navbar';
import Sidebar from './components/Sidebar';
import OverviewTab from './components/OverviewTab';
import EditProfileTab from './components/EditProfileTab';
import axiosInstance from '../../../axiosInstance/axios';
import PageLoader, { PageError } from '../../../Component/PageLoader';

const ProfilePage = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [userDetails, setUserDetails] = useState();
  const [refresh, setRefresh] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Get logged-in user's ID from localStorage (set during login)
  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?.id;

  const fetchProfile = () => {
    if (!userId) {
      setError("User session not found. Please log in again.");
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    axiosInstance.get(`/api/users/user-profile/`)
      .then(res => {
        setUserDetails(res.data);
      })
      .catch(err => {
        console.error('Error fetching profile:', err);
        setError(err.response?.data?.error?.message || 'Failed to load profile.');
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchProfile();
  }, [refresh]);

  return (
    <div className="min-h-screen antialiased text-slate-900 bg-[#FAF9F6]">
      <Navbar />

      {/* Header Section */}
      <div className="relative pt-12 pb-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full opacity-30">
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">Profile</h1>
          <p className="text-slate-500 mt-2 font-medium">Customize your ordering experience and security.</p>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 -mt-20 relative z-20 mb-20">
        {loading ? (
          <PageLoader message="Loading profile..." />
        ) : error ? (
          <PageError message={error} onRetry={fetchProfile} />
        ) : (
          <div className="flex flex-col lg:flex-row gap-8 lg:px-10">

            <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} user={userDetails} />

            <div className="lg:w-3/4">
              <div className="bg-white/70 backdrop-blur-xl border border-white/80 shadow-2xl shadow-black/5 rounded-[26px] p-8 md:p-12 min-h-[500px]">
                {activeTab === 'overview' ? <OverviewTab user={userDetails} /> : <EditProfileTab refresh={setRefresh} userId={userId} />}
              </div>
            </div>

          </div>
        )}
      </main>
    </div>
  );
};

export default ProfilePage;