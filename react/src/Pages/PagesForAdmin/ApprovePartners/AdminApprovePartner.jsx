import React, { useEffect, useState } from 'react';
import PartnerUserDetailsModal from './components/PartnerDetailsModal';
import PartnerUserListTable from './components/PartnerListTable';
import AdminSidebar from '../../../Component/AdminSidebar';
import axiosInstance from '../../../axiosInstance/axios';
import PageLoader, { PageError } from '../../../Component/PageLoader';

const AdminApprovePartner = () => {
    const [users, setUsers] = useState([]);
    const [selectedUser, setSelectedUser] = useState(null);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [refresh, setRefresh] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchPartnerRequests = () => {
        setLoading(true);
        setError(null);
        axiosInstance.get(`/api/partner/partner-requests-list/`)
            .then(res => setUsers(res.data))
            .catch(err => {
                console.error("Error fetching users:", err);
                setError(err.response?.data?.error?.message || 'Failed to load partner requests.');
            })
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        fetchPartnerRequests();
    }, [refresh]);

    const handleStatusUpdate = (userId, newStatus) => {
        setUsers(prevUsers =>
            prevUsers.map(user =>
                user.id === userId ? { ...user, status: newStatus } : user
            )
        );

        setSelectedUser(prev => {
            if (prev && prev.id === userId) {
                return { ...prev, status: newStatus };
            }
            return prev;
        });
    };

    const handleShowDetails = (user) => setSelectedUser(user);
    const handleCloseModal = () => setSelectedUser(null);
    const toggleSidebar = () => setIsSidebarOpen(prev => !prev);

    return (
        <div className="bg-gray-100 font-sans min-h-screen">
            <div className="flex h-screen overflow-hidden">
                <AdminSidebar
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
                            <h1 className="text-xl md:text-2xl font-bold text-gray-800">Partner Approval Portal 👥</h1>
                        </div>
                        <div className="text-xs text-gray-500 hidden md:block">
                            System Date: {new Date().toLocaleDateString()}
                        </div>
                    </header>

                    <main className="p-4 md:p-10 flex-1">
                        {loading ? (
                            <PageLoader message="Loading partner requests..." />
                        ) : error ? (
                            <PageError message={error} onRetry={fetchPartnerRequests} />
                        ) : (
                            <PartnerUserListTable
                                users={users}
                                onStatusUpdate={handleStatusUpdate}
                                onShowDetails={handleShowDetails}
                            />
                        )}
                    </main>
                </div>
            </div>

            <PartnerUserDetailsModal
                user={selectedUser}
                refresh={setRefresh}
                onClose={handleCloseModal}
                onStatusUpdate={handleStatusUpdate}
            />
        </div>
    );
};

export default AdminApprovePartner;