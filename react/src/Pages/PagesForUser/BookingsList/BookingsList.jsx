import React, { useEffect, useState } from 'react';
import Navbar from '../../../Component/Navbar';
import BookingCard from './components/BookingCard';
import axiosInstance from '../../../axiosInstance/axios';
import PageLoader, { PageError } from '../../../Component/PageLoader';

const BookingsList = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchBookings = () => {
    setLoading(true);
    setError(null);
    axiosInstance.get(`/api/bookings/bookings/`)
      .then(res => {
        setBookings(res.data);
      })
      .catch(err => {
        console.error('Error fetching bookings:', err);
        setError(err.response?.data?.error?.message || 'Failed to load bookings.');
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchBookings();
  }, []);


  return (
    <div className="text-slate-900 min-h-screen bg-[radial-gradient(circle_at_top_right,#fdfdff,#f8faff)]">
      <Navbar />

      <main className="max-w-6xl mx-auto px-6 py-12">
        <header className="mb-12">
          <h1 className="text-4xl font-black tracking-tight text-slate-900">Manage Bookings</h1>
          <p className="text-slate-500 font-medium mt-2">Track, reschedule or manage your home services.</p>
        </header>

        {loading ? (
          <PageLoader message="Loading bookings..." />
        ) : error ? (
          <PageError message={error} onRetry={fetchBookings} />
        ) : bookings.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-slate-100">
            <p className="text-slate-400 text-sm font-bold">No bookings found.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8">
            {bookings.map((booking) => (
              <BookingCard key={booking.id} booking={booking} onRefresh={fetchBookings} />
            ))}
          </div>
        )}

        <footer className="py-12 text-center">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em]">
            © 2026 Servicely Technologies Inc.
          </p>
        </footer>
      </main>
    </div>
  );
};

export default BookingsList;