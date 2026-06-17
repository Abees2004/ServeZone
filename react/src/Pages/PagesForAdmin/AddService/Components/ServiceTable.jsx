import { useEffect, useState } from 'react';

import ServiceModal from './ServiceModal';


const ServiceTable = ({services}) => {
  const [selectedservice, setSelectedservice] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleView = (service) => {
    setSelectedservice(service);
    setIsModalOpen(true);
  };

  return (
    <section className="lg:col-span-2 bg-white p-6 rounded-xl shadow-md">
      <h2 className="text-xl font-bold text-gray-800 mb-6 border-b pb-3">Existing services</h2>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">service</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Description</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {services.map((service) => (
              <tr key={service.id} className="hover:bg-gray-50 transition">
                <td className="px-6 py-4 font-medium text-gray-900">{service.name}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{service.description}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 text-xs font-bold rounded-full ${service.status ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {service.status ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm space-x-3">
                  <button onClick={() => handleView(service)} className="text-blue-600 hover:underline font-semibold">View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ServiceModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        service={selectedservice} 
      />
    </section>
  );
};

export default ServiceTable;