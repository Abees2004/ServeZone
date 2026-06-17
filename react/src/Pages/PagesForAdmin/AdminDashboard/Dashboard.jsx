import React, { useEffect, useState } from 'react';
import KpiCard from './Components/KpiCard';
import RevenueChart from './Components/RevenueChart';
import ProviderActivityTable from './Components/ProviderActivityTable';
import axiosInstance from '../../../axiosInstance/axios';
import PageLoader, { PageError } from '../../../Component/PageLoader';

import { FiAlertTriangle } from 'react-icons/fi';
import AdminSidebar from '../../../Component/AdminSidebar';

const AdminDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchAdminData = () => {
    setLoading(true);
    setError(null);
    axiosInstance.get('api/analytics/admin-dashboard/')
      .then(res => {
        setData(res.data);
      })
      .catch(err => {
        console.error('Error fetching admin dashboard data:', err);
        setError(err.response?.data?.error?.message || 'Failed to load admin dashboard.');
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  const kpiData = data ? [
    { title: 'Platform Revenue (Total)', value: data.kpis.total_revenue, subText: 'All completed bookings', color: 'text-green-600', borderColor: 'border-green-500' },
    { title: 'New User Signups', value: data.kpis.total_users, subText: `${data.kpis.total_partners} Service Partners`, color: 'text-gray-900', borderColor: 'border-blue-500' },
    { title: 'Active Bookings', value: data.kpis.active_bookings, subText: 'Pending, Waiting & Approved', color: 'text-gray-900', borderColor: 'border-purple-500' },
    { title: 'Partners', value: data.kpis.total_partners , subText: `${data.kpis.pending_partners} Pending Partner Approvals`, color: 'text-yellow-600', borderColor: 'border-yellow-500' },
  ] : [];

  return (
    <div className="flex h-screen overflow-hidden bggray-100 font-sans">
      
      <AdminSidebar/>

      <div className="flex-1 flex flex-col overflow-y-auto">
        
        <header className="bg-white p-6 shadow-md flex justify-between items-center sticky top-0 z-10">
          <h1 className="text-3xl font-bold text-gray-800">Platform Overview 📊</h1>
          <div className="flex items-center space-x-4">
            <div className="text-sm text-gray-500 font-medium">Last Updated: Nov 14, 2025</div>
            <button className="py-2 px-4 bg-blue-500 text-white rounded-lg text-sm hover:bg-blue-600 transition duration-150">
              Run System Check
            </button>
          </div>
        </header>

        <main className="p-6 md:p-10 flex-1">
          {loading ? (
            <PageLoader message="Loading dashboard stats..." />
          ) : error ? (
            <PageError message={error} onRetry={fetchAdminData} />
          ) : (
            <>
              {/* KPI Cards Section */}
              <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                {kpiData.map((kpi, index) => (
                  <KpiCard key={index} {...kpi} />
                ))}
              </section>

              {/* Revenue Chart Section */}
              <RevenueChart data={data?.revenue_trend} />

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* Recent Provider Activity Table */}
                <ProviderActivityTable bookings={data?.recent_bookings} />

                {/* Right Column Widgets */}
                <section className="lg:col-span-1 space-y-8">
                  
                  {/* Action Required Card */}
                  <div className="bg-white p-6 rounded-xl shadow-md border-t-4 border-red-500">
                    <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center space-x-2">
                      <FiAlertTriangle className="w-6 h-6 text-red-500" />
                      <span>Action Required</span>
                    </h2>
                    <ul className="space-y-3 text-sm">
                      <li className="p-3 bg-red-50 rounded-lg border-l-4 border-red-500 flex justify-between items-center">
                        <span className="text-red-800 font-medium">
                          {data?.kpis?.pending_partners} Pending Partner Verifications
                        </span>
                        <a href="/admin/partnerapproval" className="text-red-600 hover:text-red-800 font-semibold">Review</a>
                      </li>
                      <li className="p-3 bg-yellow-50 rounded-lg border-l-4 border-yellow-500 flex justify-between items-center">
                        <span className="text-yellow-800 font-medium">1 Payment Gateway Alert</span>
                        <a href="#" className="text-yellow-600 hover:text-yellow-800 font-semibold">Fix</a>
                      </li>
                    </ul>
                  </div>

                  {/* System Status Card */}
                  <div className="bg-white p-6 rounded-xl shadow-md border-t-4 border-green-500">
                    <h2 className="text-xl font-bold text-gray-800 mb-4">System Status</h2>
                    <ul className="space-y-3 text-sm">
                      <li className="flex justify-between items-center">
                        <span className="text-gray-600">Database Connection:</span>
                        <span className="text-green-600 font-semibold">Operational</span>
                      </li>
                      <li className="flex justify-between items-center">
                        <span className="text-gray-600">Email Queue:</span>
                        <span className="text-green-600 font-semibold">Clear (0 items)</span>
                      </li>
                      <li className="flex justify-between items-center">
                        <span className="text-gray-600">Last Backup:</span>
                        <span className="text-gray-700 font-semibold">1 hour ago</span>
                      </li>
                    </ul>
                    <button className="w-full py-2 mt-4 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 transition duration-150">
                      View Full Log
                    </button>
                  </div>
                </section>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;