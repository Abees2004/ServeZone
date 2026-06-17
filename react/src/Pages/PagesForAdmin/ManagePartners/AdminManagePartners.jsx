import React, { useEffect, useState } from 'react';
import PartnerUserDetailsModal from './Components/PartnerUserDetailsModal';
import PartnerUserListTable from './Components/PartnerUserListTable';
import AdminSidebar from '../../../Component/AdminSidebar';
import axiosInstance from '../../../axiosInstance/axios';
import PageLoader, { PageError } from '../../../Component/PageLoader';

const AdminManagePartners = () => {
    const [users, setUsers] = useState([]);
    const [selectedUser, setSelectedUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchPartners = () => {
        setLoading(true);
        setError(null);
        axiosInstance.get(`/api/partner/mangae-partners-list/`)
            .then(res => {
                setUsers(res.data);
            })
            .catch(err => {
                console.error("Error fetching partners:", err);
                setError(err.response?.data?.error?.message || 'Failed to load partners.');
            })
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        fetchPartners();
    }, []);

    const handleToggleBlock = (userId, action) => {
        const newIsActive = action === 'unblock';

        setUsers(prevUsers =>
            prevUsers.map(user =>
                user.id === userId
                    ? { ...user, is_active: newIsActive }
                    : user
            )
        );

        setSelectedUser(prev => {
            if (prev && prev.id === userId) {
                return { ...prev, is_active: newIsActive };
            }
            return prev;
        });
    };

    const handleShowDetails = (user) => {
        setSelectedUser(user);
    };

    const handleCloseModal = () => {
        setSelectedUser(null);
    };

    return (
        <div className="bg-gray-100 font-sans">
            <style jsx global>{`
                /* Inject necessary Tailwind custom definitions */
                .card-shadow { box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05); }
                .text-primary { color: #3b82f6; }
                .bg-accent { background-color: #1f2937; }
                .bg-danger { background-color: #ef4444; }
            `}</style>

            <div className="flex h-screen overflow-hidden">
                <AdminSidebar activeLink="Users" />

                <div className="flex-1 flex flex-col overflow-y-auto">
                    
                    <header className="bg-white p-6 shadow-md flex justify-between items-center sticky top-0 z-10">
                        <h1 className="text-3xl font-bold text-gray-800">Partner Management 👥</h1>
                        <div className="flex items-center space-x-4">
                            <div className="text-sm text-gray-500 font-medium">Last Updated: {new Date().toLocaleDateString()}</div>
                            <button className="py-2 px-4 bg-primary text-white rounded-lg text-sm hover:bg-blue-600 transition duration-150">
                                Add New User
                            </button>
                        </div>
                    </header>

                    <main className="p-6 md:p-10 flex-1">
                        {loading ? (
                            <PageLoader message="Loading partners..." />
                        ) : error ? (
                            <PageError message={error} onRetry={fetchPartners} />
                        ) : (
                            <PartnerUserListTable
                                users={users}
                                onToggleBlock={handleToggleBlock}
                                onShowDetails={handleShowDetails}
                            />
                        )}
                    </main>
                </div>
            </div>

            <PartnerUserDetailsModal
                user={selectedUser}
                onClose={handleCloseModal}
                onToggleBlock={handleToggleBlock}
            />
        </div>
    );
};

export default AdminManagePartners;