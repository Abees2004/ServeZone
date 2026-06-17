import React, { useEffect, useState } from 'react';
import { ServiceHero } from './components/ServiceHero';
import { BookingSidebar } from './components/BookingSidebar';
import Navbar from '../../../Component/Navbar';
import { useParams } from 'react-router';
import axiosInstance from '../../../axiosInstance/axios';
import PageLoader, { PageError } from '../../../Component/PageLoader';

export default function ServiceProviderDetails() {
  const [details, setDetails] = useState({});
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { id } = useParams();

  const fetchData = () => {
    setLoading(true);
    setError(null);

    Promise.all([
      axiosInstance.get(`/api/services/service-providers/${id}/`),
      axiosInstance.get(`/api/services/partner-special-services-list/${id}/`),
    ])
      .then(([detailsRes, servicesRes]) => {
        setDetails(detailsRes.data);
        setServices(servicesRes.data);
      })
      .catch(err => {
        console.error('Error fetching service provider:', err);
        setError(err.response?.data?.error?.message || 'Failed to load service provider details.');
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchData();
  }, [id]);

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-[#FAF9F6] py-8 lg:py-12">
          <PageLoader message="Loading provider details..." />
        </div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-slate-50 py-8 lg:py-12">
          <PageError message={error} onRetry={fetchData} />
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-slate-50 py-8 lg:py-12">

        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

            <ServiceHero details={details} service={services} />

            <aside className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-8">
              <BookingSidebar />

              <div className="mt-6 flex items-center justify-center gap-2 text-slate-400">
                <i className="fas fa-shield-alt text-sm"></i>
                <span className="text-xs font-medium uppercase tracking-wider">Secure payment via Razorpay</span>
              </div>
            </aside>

          </div>
        </div>
      </div>
    </>
  );
}