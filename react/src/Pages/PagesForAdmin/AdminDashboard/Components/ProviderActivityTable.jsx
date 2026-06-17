import React from 'react';

const ProviderActivityTable = ({ bookings = [] }) => (
  <section className="lg:col-span-2 bg-white p-6 rounded-xl shadow-md">
    <h2 className="text-xl font-bold text-gray-800 mb-6 flex justify-between items-center">
      Recent Platform Bookings
      <a href="/admin/bookings" className="text-sm text-blue-500 font-medium hover:text-blue-700">View All</a>
    </h2>

    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Client</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Service</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Provider</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {bookings.length === 0 ? (
            <tr>
              <td colSpan="5" className="px-6 py-4 text-center text-sm text-gray-500">
                No recent bookings found.
              </td>
            </tr>
          ) : (
            bookings.map((row, index) => (
              <tr key={index} className="hover:bg-gray-50 transition duration-100">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{row.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{row.service}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{row.provider}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">{row.amount}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                    row.statusType === 'success' 
                      ? 'bg-green-100 text-green-800' 
                      : row.statusType === 'danger' 
                      ? 'bg-red-100 text-red-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {row.status}
                  </span>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  </section>
);

export default ProviderActivityTable;