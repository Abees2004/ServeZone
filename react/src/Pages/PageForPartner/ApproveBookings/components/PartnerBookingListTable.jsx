
import React from 'react';
import axiosInstance from '../../../../axiosInstance/axios';

const PartnerbookingListTable = ({ bookings, onStatusUpdate, onShowDetails }) => {
    if (!Array.isArray(bookings) || bookings.length === 0) {
        return <div className="p-10 text-center bg-white rounded-xl shadow">No partner requests found.</div>;
    }

    const handleApiAction = (booking, newStatus) => {
        axiosInstance.patch(`api/bookings/partner-bookings-update/${booking.id}/`, { status: newStatus })
            .then(() => {
                onStatusUpdate(booking.id, newStatus); 
            })
            .catch(err => console.error("Update error:", err));
    };

    const StatusBadge = ({ status }) => {
        let classes = "px-2 inline-flex text-xs leading-5 font-semibold rounded-full ";
        let label = 'Pending';
        if (status === 'A') { classes += "bg-green-100 text-green-800"; label = 'Accepted'; }
        else if (status === 'R') { classes += "bg-red-100 text-red-800"; label = 'Rejected'; }
        else if (status === 'W') { classes += "bg-blue-100 text-blue-800"; label = 'Waiting'; }
        else { classes += "bg-yellow-100 text-yellow-800"; label = 'Pending'; }
        
        return <span className={classes}>{label}</span>;
    };

    return (
        <section className="mb-10 bg-white p-4 md:p-6 rounded-xl shadow-md border-t-4 border-blue-500">
            <h2 className="text-lg md:text-xl font-bold text-gray-800 mb-6 flex justify-between items-center">
                Partner Approval Queue
                <span className="text-sm font-normal text-gray-500">{bookings.length} Total Requests</span>
            </h2>

            <div className="overflow-x-auto hidden sm:block">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Time</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Location</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {bookings.map((booking) => (
                            <tr key={booking.id} className="hover:bg-gray-50 transition">
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">#{booking.id}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{booking.user.username}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{booking.date}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{booking.time_slot}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{booking.street_name},{booking.city},{booking.pincode}</td>
                                <td className="px-6 py-4 whitespace-nowrap"><StatusBadge status={booking.status} /></td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-right space-x-3">
                                    <button onClick={() => onShowDetails(booking)} className="text-blue-600 hover:text-blue-900">View</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Mobile View */}
            <div className="sm:hidden space-y-4">
                {bookings.map((booking) => (
                    <div key={booking.id} className="bg-white p-4 shadow rounded-lg border border-gray-200">
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-xs font-bold text-gray-400">#{booking.id}</span>
                            <StatusBadge status={booking.status} />
                        </div>
                        <p className="font-bold text-gray-900 mb-4">{booking.bookingname}</p>
                        <div className="flex justify-between items-center pt-3 border-t">
                            <button onClick={() => onShowDetails(booking)} className="text-blue-600 text-sm">Details</button>
                            <div className="space-x-3">
                                <button onClick={() => handleApiAction(booking, 'A')} className="text-green-600 text-sm font-bold">Approve</button>
                                <button onClick={() => handleApiAction(booking, 'R')} className="text-red-600 text-sm font-bold">Reject</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default PartnerbookingListTable;