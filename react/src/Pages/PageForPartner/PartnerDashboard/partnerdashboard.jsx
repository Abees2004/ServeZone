import React, { useState, useEffect } from 'react';
import Sidebar from '../../../Component/Sidebar';
import axiosInstance from '../../../axiosInstance/axios';
import PageLoader, { PageError } from '../../../Component/PageLoader';

const PartnerDashboard = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  const [metrics, setMetrics] = useState([]);

  const [bookings, setBookings] = useState([]);

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchDashboardData = () => {
    setIsLoading(true);
    setError(null);
    axiosInstance.get('api/analytics/partner-dashboard/')
      .then(res => {
        const data = res.data;
        
        const fetchedMetrics = [
          { id: 1, label: 'Total Revenue', value: `$${data.total_amount}`, change: 'Completed Orders', isPositive: true, icon: 'fa-solid fa-wallet', bgClass: 'bg-blue-50 text-blue-600' },
          { id: 2, label: 'Total Orders', value: String(data.total_orders), change: 'All Bookings', isPositive: true, icon: 'fa-regular fa-calendar-plus', bgClass: 'bg-blue-50 text-blue-600' },
          { id: 3, label: 'Approved Orders', value: String(data.approved_orders), change: 'Active', isPositive: true, icon: 'fa-solid fa-circle-check', bgClass: 'bg-blue-50 text-blue-600' },
          { id: 4, label: 'Pending Orders', value: String(data.pending_orders), change: 'Needs Action', isPositive: false, icon: 'fa-solid fa-clock-rotate-left', bgClass: 'bg-gray-100 text-gray-500' }
        ];
        
        setMetrics(fetchedMetrics);
        setBookings(data.recent_bookings || []);
      })
      .catch(err => {
        console.error('Error fetching partner dashboard:', err);
        setError(err.response?.data?.error?.message || 'Failed to load partner dashboard.');
      })
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  return (
    <div className="bg-gray-100 font-sans">
      <style jsx global>{`
        .card-shadow { box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05); }
        .text-primary { color: #3b82f6; }
        .bg-accent { background-color: #1f2937; }
        .bg-danger { background-color: #ef4444; }
      `}</style>

      <div className="flex h-screen overflow-hidden">
        
        <Sidebar 
          activeLink="Dashboard" 
          isOpen={isSidebarOpen} 
          onClose={() => setIsSidebarOpen(false)} 
        />

        <div className="flex-1 flex flex-col overflow-y-auto">
          
          <header className="bg-white p-6 shadow-md flex justify-between items-center sticky top-0 z-10">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setIsSidebarOpen(true)} 
                className="lg:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 border border-gray-200 transition duration-150"
                aria-label="Open Sidebar"
              >
                <i className="fa-solid fa-bars text-xl"></i>
              </button>

              <h1 className="text-xl md:text-3xl font-bold text-gray-800">
                Dashboard Overview 📊
              </h1>
            </div>

            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-500 font-medium hidden sm:block">
                Last Updated: {new Date().toLocaleDateString()}
              </div>

              <button className="py-2 px-4 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition duration-150 shadow-sm">
                Refresh Matrix
              </button>
            </div>
          </header>          <main className="p-6 md:p-10 flex-1 space-y-8">
            
            {isLoading ? (
              <PageLoader message="Syncing partner dashboard data..." />
            ) : error ? (
              <PageError message={error} onRetry={fetchDashboardData} />
            ) : (
              <>
                {/* Dynamic Bento Metrics Cards Grid */}
                <section aria-label="Statistical Indicators">
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
                    {metrics.map((card) => (
                      <div key={card.id} className="bg-white p-6 rounded-xl border border-gray-200 card-shadow flex flex-col justify-between transition hover:shadow-md duration-200">
                        <div className="flex justify-between items-start mb-4">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${card.bgClass}`}>
                            <i className={`${card.icon} text-base`}></i>
                          </div>
                          <span className={`text-xs font-bold px-2 py-1 rounded-lg text-indigo-700 bg-indigo-50`}>
                            {card.change}
                          </span>
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-0.5">{card.label}</p>
                          <p className="text-2xl font-bold text-gray-800">{card.value}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Premium, Dynamic Bookings Manifest Section */}
                <section className="space-y-6">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                      <h2 className="text-xl font-bold text-gray-800 tracking-tight">Live Booking Manifest</h2>
                      <p className="text-xs text-gray-400 font-medium">Monitor active appointments, transaction volumes, and status details</p>
                    </div>
                    <div className="flex items-center gap-2 w-full sm:w-auto">
                      <a href="/partner/bookings" className="flex-1 sm:flex-initial text-xs font-bold text-blue-600 bg-blue-50 hover:bg-blue-100 px-4 py-2.5 rounded-xl transition duration-150 text-center">
                        See All History
                      </a>
                    </div>
                  </div>

                  {/* Dynamic Table Architecture Container */}
                  <div className="bg-white border border-gray-200 card-shadow rounded-2xl overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-gray-50 border-b border-gray-200 text-gray-400 text-[11px] font-bold uppercase tracking-wider">
                            <th className="p-4 pl-6">Client Profile</th>
                            <th className="p-4">Schedule Frame</th>
                            <th className="p-4">Financial Ledger</th>
                            <th className="p-4">Processing Node</th>
                            <th className="p-4 pr-6 text-right">Operations</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 text-sm">
                          {bookings.length === 0 ? (
                            <tr>
                              <td colSpan="5" className="p-8 text-center text-gray-500 font-medium">
                                No recent bookings found for your services.
                              </td>
                            </tr>
                          ) : (
                            bookings.map((booking) => {
                              const icon = booking.icon || 'fa-solid fa-user';
                              const iconBg = booking.iconBg || 'from-indigo-50 to-blue-50 text-indigo-600';
                              return (
                                <tr key={booking.id} className="hover:bg-gray-50/50 transition-colors duration-150">
                                  <td className="p-4 pl-6">
                                    <div className="flex items-center gap-3">
                                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br font-bold flex items-center justify-center border border-gray-100 shadow-sm ${iconBg}`}>
                                        <i className={`${icon} text-sm`}></i>
                                      </div>
                                      <div>
                                        <p className="font-semibold text-gray-800">{booking.name}</p>
                                        <p className="text-xs text-gray-400 font-medium">{booking.email}</p>
                                      </div>
                                    </div>
                                  </td>
                                  <td className="p-4">
                                    <div className="space-y-0.5">
                                      <p className="font-medium text-gray-700 flex items-center gap-1.5">
                                        <i className="fa-regular fa-calendar text-xs text-gray-400"></i> {booking.date}
                                      </p>
                                      <p className="text-xs text-gray-400 flex items-center gap-1.5 pl-0.5">
                                        <i className="fa-regular fa-clock text-[11px]"></i> {booking.time}
                                      </p>
                                    </div>
                                  </td>
                                  <td className="p-4">
                                    <div className="space-y-0.5">
                                      <p className="font-bold text-gray-900">{booking.amount}</p>
                                      <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">{booking.gateway}</p>
                                    </div>
                                  </td>
                                  <td className="p-4">
                                    <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full border ${
                                      booking.statusType === 'success' 
                                        ? 'bg-emerald-50 text-emerald-700 border-emerald-100' 
                                        : 'bg-amber-50 text-amber-700 border-amber-100'
                                    }`}>
                                      <span className={`w-1.5 h-1.5 rounded-full ${
                                        booking.statusType === 'success' ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'
                                      }`}></span> 
                                      {booking.status}
                                    </span>
                                  </td>
                                  <td className="p-4 pr-6 text-right">
                                    <div className="flex justify-end gap-1">
                                      <a href={`/partner/bookings`} className="w-8 h-8 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-blue-600 flex items-center justify-center transition-all" title="Inspect Order Details">
                                        <i className="fa-regular fa-eye text-sm"></i>
                                      </a>
                                    </div>
                                  </td>
                                </tr>
                              );
                            })
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </section>
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default PartnerDashboard;