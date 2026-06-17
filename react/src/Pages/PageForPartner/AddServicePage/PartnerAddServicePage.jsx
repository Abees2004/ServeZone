import { useEffect, useState } from 'react';
import Sidebar from '../../../Component/Sidebar';
import ServiceTable from './Components/ServiceTable';
import ServiceForm from './Components/ServiceForm';
import ServiceModal from './Components/ServiceModal';
import axiosInstance from '../../../axiosInstance/axios';
import PageLoader, { PageError } from '../../../Component/PageLoader';


const PartnerAddServicePage = () => {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [refresh, setRefresh] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedservice, setSelectedservice] = useState(null);
  const [services, setservices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchServices = () => {
    setLoading(true);
    setError(null);
    axiosInstance.get(`/api/services/partner-special-services/`)
      .then(res => {
        setservices(res.data);
      })
      .catch(err => {
        console.error('Error fetching services:', err);
        setError(err.response?.data?.error?.message || 'Failed to load services.');
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchServices();
  }, [isModalOpen, refresh]);

  const handleViewservice = (service) => {
    setSelectedservice(service);
    setIsModalOpen(true);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-gray-100 font-sans relative">
      
      <Sidebar 
        isOpen={isMobileSidebarOpen} 
        onClose={() => setIsMobileSidebarOpen(false)} 
        activeSection="Partners"
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white p-4 md:p-6 shadow-md sticky top-0 z-10 flex items-center gap-4">
          <button 
            className="lg:hidden p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-md transition-colors"
            onClick={() => setIsMobileSidebarOpen(true)}
          >
            <i className="fa-solid fa-bars"></i> 
          </button>

          <h1 className="text-xl md:text-3xl font-bold text-gray-800">
            Service Management
          </h1>
        </header>

        <main className="p-4 md:p-10 overflow-y-auto">
          {loading ? (
            <PageLoader message="Loading services..." />
          ) : error ? (
            <PageError message={error} onRetry={fetchServices} />
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
              <div className="lg:col-span-2 order-2 lg:order-1">
                <ServiceTable services={services} onView={handleViewservice} refresh={setRefresh} />
              </div>

              <div className="lg:col-span-1 order-1 lg:order-2">
                <ServiceForm refresh={setRefresh}/>
              </div>
              
            </div>
          )}
        </main>
      </div>

      <ServiceModal
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        service={selectedservice}
        refresh={setRefresh}
      />

      {isMobileSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 lg:hidden transition-opacity"
          onClick={() => setIsMobileSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default PartnerAddServicePage;