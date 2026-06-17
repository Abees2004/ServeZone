import React from 'react';
import { useNavigate } from 'react-router';
import axiosInstance from '../../../../axiosInstance/axios';
import { toast } from 'react-toastify';

const PartnerUserDetailsModal = ({ user, onClose, onStatusUpdate,refresh }) => {
    if (!user) return null;

    const handleAction = async (newStatus) => {
        try {
            await axiosInstance.patch(`/api/partner/partner-approve/${user.id}/`,
                { status: newStatus }
            )
            .then(res=>refresh(prev=>!prev))
            .catch(err=>console.log(err));

            onStatusUpdate(user.id, newStatus);
            onClose();
        } catch (err) {
            console.error("PATCH ERROR:", err?.response?.data || err);
            toast.error(`Failed to update partner status.`);
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'A': return 'text-green-600';
            case 'R': return 'text-red-600';
            case 'P': return 'text-yellow-600';
            default: return 'text-yellow-600';
        }
    };

    const getStatusText = (status) => {
        switch (status) {
            case 'A': return 'Accepted';
            case 'R': return 'Rejected';
            case 'P': return 'Pending';
            default: return 'pending';
        }
    };

    return (
        <div 
            className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center z-50 p-4"
            onClick={onClose}
        >
            <div 
                className="bg-white rounded-xl shadow-2xl w-full max-w-sm sm:max-w-lg"
                onClick={e => e.stopPropagation()}
            >
                <div className="p-4 sm:p-6">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4 border-b pb-2">
                        Review Partner Request
                    </h3>
                    
                    <div className="space-y-3 mb-6">
                        <p className="text-sm flex justify-between">
                            <span className="font-semibold text-gray-600">ID:</span>
                            <span className="text-gray-900 font-medium"> #{user.id}</span>
                        </p>
                        <p className="text-sm flex justify-between">
                            <span className="font-semibold text-gray-600">Name:</span>
                            <span className="text-gray-900 font-medium">{user.partner.username}</span>
                        </p>
                        <p className="text-sm flex justify-between">
                            <span className="font-semibold text-gray-600">Email:</span>
                            <span className="text-primary truncate ml-2 font-medium">{user.partner.email}</span>
                        </p>
                        <p className="text-sm flex justify-between">
                            <span className="font-semibold text-gray-600">Company Name:</span>
                            <span className="text-primary truncate ml-2 font-medium">{user.name}</span>
                        </p>
                        <p className="text-sm flex justify-between">
                            <span className="font-semibold text-gray-600">Service:</span>
                            <span className="text-primary truncate ml-2 font-medium">{user.service.name}</span>
                        </p>
                        <p className="text-sm flex justify-between">
                            <span className="font-semibold text-gray-600">Experience:</span>
                            <span className="text-primary truncate ml-2 font-medium">{user.experience}</span>
                        </p>
                        <p className="text-sm flex justify-between">
                            <span className="font-semibold text-gray-600">Price:</span>
                            <span className="text-primary truncate ml-2 font-medium">{user.price}</span>
                        </p>                        
                        <p className="text-sm flex justify-between">
                            <span className="font-semibold text-gray-600">Stat Time:</span>
                            <span className="text-primary truncate ml-2 font-medium">{user.start_time}</span>
                        </p>
                        <p className="text-sm flex justify-between">
                            <span className="font-semibold text-gray-600">End Time:</span>
                            <span className="text-primary truncate ml-2 font-medium">{user.end_time}</span>
                        </p>
                        <p className="text-sm flex justify-between">
                            <span className="font-semibold text-gray-600">Location:</span>
                            <span className="text-primary truncate ml-2 font-medium">{user.street_name},{user.city},{user.pincode}</span>
                        </p>
                        <p className="text-sm flex justify-between">
                            <span className="font-semibold text-gray-600">Current Status:</span>
                            <span className={`font-bold capitalize ${getStatusColor(user.status)}`}>
                                {getStatusText(user.status)}
                            </span>
                        </p>
                    </div>

                    <div className="flex justify-end space-x-3 pt-4 border-t">
                        <button 
                            onClick={onClose} 
                            className="py-2 px-4 bg-gray-200 text-gray-700 rounded-lg text-sm hover:bg-gray-300"
                        >
                            Close
                        </button>

                        <button 
                            onClick={() => handleAction('R')} 
                            className="py-2 px-4 bg-red-500 text-white rounded-lg text-sm hover:bg-red-600 transition"
                        >
                            Reject Order
                        </button>

                        <button 
                            onClick={() => handleAction('A')} 
                            className="py-2 px-4 bg-green-500 text-white rounded-lg text-sm hover:bg-green-600 transition"
                        >
                            Accept Order
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PartnerUserDetailsModal;