import React, { useEffect, useState } from 'react';
import Sidebar from '../../../Component/Sidebar';
import PartnerbookingDetailsModal from './components/PartnerBookingDetailsModal';
import PartnerbookingListTable from './components/PartnerBookingListTable';
import axiosInstance from '../../../axiosInstance/axios';
import PageLoader, { PageError } from '../../../Component/PageLoader';

const PartnerPendingOrders = () => {
    const [bookings, setbookings] = useState([]);
    const [selectedbooking, setSelectedbooking] = useState(null);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [refresh, setRefresh] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchPendingOrders = () => {
        setLoading(true);
        setError(null);
        axiosInstance.get(`api/bookings/partner-bookings-pending/`)
            .then(res => setbookings(res.data))
            .catch(err => {
                console.error("Error fetching bookings:", err);
                setError(err.response?.data?.error?.message || 'Failed to load pending orders.');
            })
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        fetchPendingOrders();
    }, [refresh]);

    const handleStatusUpdate = (bookingId, newStatus) => {
        setbookings(prevbookings =>
            prevbookings.map(booking =>
                booking.id === bookingId ? { ...booking, status: newStatus } : booking
            )
        );

        setSelectedbooking(prev => {
            if (prev && prev.id === bookingId) {
                return { ...prev, status: newStatus };
            }
            return prev;
        });
    };

    const handleShowDetails = (booking) => setSelectedbooking(booking);
    const handleCloseModal = () => setSelectedbooking(null);
    const toggleSidebar = () => setIsSidebarOpen(prev => !prev);

    return (
        <div className="bg-gray-100 font-sans min-h-screen">
            <div className="flex h-screen overflow-hidden">
                <Sidebar
                    isOpen={isSidebarOpen}
                    onClose={() => setIsSidebarOpen(false)}
                    activeSection="Partners"
                />

                <div className="flex-1 flex flex-col overflow-y-auto">
                    <header className="bg-white p-4 md:p-6 shadow-md flex justify-between items-center sticky top-0 z-10">
                        <div className="flex items-center">
                            <button onClick={toggleSidebar} className="sm:hidden p-2 mr-2 text-gray-600">
                                <i className="fa-solid fa-bars"></i>
                            </button>
                            <h1 className="text-xl md:text-2xl font-bold text-gray-800">Partner Pending Orders</h1>
                        </div>
                        <div className="text-xs text-gray-500 hidden md:block">
                            System Date: {new Date().toLocaleDateString()}
                        </div>
                    </header>

                    <main className="p-4 md:p-10 flex-1">
                        {loading ? (
                            <PageLoader message="Loading pending orders..." />
                        ) : error ? (
                            <PageError message={error} onRetry={fetchPendingOrders} />
                        ) : (
                            <PartnerbookingListTable
                                bookings={bookings}
                                onStatusUpdate={handleStatusUpdate}
                                onShowDetails={handleShowDetails}
                            />
                        )}
                    </main>
                </div>
            </div>

            <PartnerbookingDetailsModal
                booking={selectedbooking}
                refresh={setRefresh}
                onClose={handleCloseModal}
                onStatusUpdate={handleStatusUpdate}
            />
        </div>
    );
};

export default PartnerPendingOrders;