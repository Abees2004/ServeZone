import { useEffect, useState } from 'react';

import AdminSidebar from '../../../Component/AdminSidebar';
import axiosInstance from '../../../axiosInstance/axios';
import ServiceTable from './Components/ServiceTable';
import ServiceForm from './Components/ServiceForm';
import ServiceModal from './Components/ServiceModal';

const AdminAddService = () => {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [cateogory,setCateogory]=useState([])
  const [refresh,setRefresh]=useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedservice, setSelectedservice] = useState(null);

  useEffect(()=>{
    axiosInstance.get(`api/services/category/`)
    .then(res=>{
      console.log(res.data)
      setCateogory(res.data)
    })
    .catch(err=>console.log(err))
  },[isModalOpen,refresh])

  const handleViewservice = (service) => {
    setSelectedservice(service);
    setIsModalOpen(true);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-gray-100 font-sans relative">
      
      <AdminSidebar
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
            service Management 
          </h1>
        </header>

        <main className="p-4 md:p-10 overflow-y-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            
            <div className="lg:col-span-2 order-2 lg:order-1">
              <ServiceTable onView={handleViewservice} services={cateogory} />
            </div>

            <div className="lg:col-span-1 order-1 lg:order-2">
              <ServiceForm refresh={setRefresh}/>
            </div>
            
          </div>
        </main>
      </div>

      <ServiceModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        service={selectedservice}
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

export default AdminAddService;