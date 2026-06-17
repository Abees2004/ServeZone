import React, { useEffect, useState } from 'react';
import Navbar from '../../../Component/Navbar';
import ServiceHero from './components/ServiceHero';
import LiveJourney from './components/LiveJourney';
import TechnicianCard from './components/TechnicianCard';
import ServiceInfoGrid from './components/ServiceInfoGrid';
import { useParams } from 'react-router';
import axiosInstance from '../../../axiosInstance/axios';
import PageLoader, { PageError } from '../../../Component/PageLoader';
import { toast } from 'react-toastify';
import LoadingSpinner from '../../../Component/LoadingSpinner';

const BookingDetailsPage = () => {

  const [bookingData, setBookingData] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [paying, setPaying] = useState(false);
  const [timeLeft, setTimeLeft] = useState('');
  const [isExpired, setIsExpired] = useState(false);
  const { id } = useParams();

  const isPaid = bookingData.payment_status === 'paid';
  const needsPayment = bookingData.status === 'A' && !isPaid;

  const fetchBooking = () => {
    setLoading(true);
    setError(null);
    axiosInstance.get(`/api/bookings/bookings/${id}/`)
      .then(res => {
        setBookingData(res.data);
      })
      .catch(err => {
        console.error('Error fetching booking details:', err);
        setError(err.response?.data?.error?.message || 'Failed to load booking details.');
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchBooking();
  }, [id]);

  // Countdown timer for payment deadline
  useEffect(() => {
    if (!needsPayment || !bookingData.payment_deadline) return;

    const interval = setInterval(() => {
      const now = new Date();
      const deadline = new Date(bookingData.payment_deadline);
      const diff = deadline - now;

      if (diff <= 0) {
        setIsExpired(true);
        setTimeLeft('Expired');
        clearInterval(interval);
        return;
      }

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const secs = Math.floor((diff % (1000 * 60)) / 1000);
      setTimeLeft(`${hours}h ${mins}m ${secs}s`);
    }, 1000);

    return () => clearInterval(interval);
  }, [needsPayment, bookingData.payment_deadline]);

  const handlePayNow = async () => {
    if (paying) return;
    setPaying(true);

    try {
      const res = await axiosInstance.post('/api/payments/create-order/', {
        booking_id: bookingData.id,
      });

      const { order_id, amount, currency, key_id } = res.data;

      const options = {
        key: key_id,
        amount: amount,
        currency: currency,
        name: "ServeHub",
        description: "Service Booking Payment",
        order_id: order_id,
        handler: async function (response) {
          try {
            const verifyRes = await axiosInstance.post('/api/payments/verify/', {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });

            toast.success(verifyRes.data?.message || "Payment successful! Booking confirmed.");
            fetchBooking();
          } catch (verifyErr) {
            console.error('Payment verification failed:', verifyErr);
            toast.error(
              verifyErr.response?.data?.error?.message ||
              verifyErr.response?.data?.error ||
              "Payment verification failed. Contact support."
            );
          }
        },
        prefill: {
          name: JSON.parse(localStorage.getItem("user"))?.username || "",
          email: JSON.parse(localStorage.getItem("user"))?.email || "",
        },
        theme: {
          color: "#059669",
        },
        modal: {
          ondismiss: function () {
            toast.info("Payment cancelled.");
            setPaying(false);
          },
        },
      };

      const razorpayInstance = new window.Razorpay(options);
      razorpayInstance.on('payment.failed', function (response) {
        console.error('Payment failed:', response.error);
        toast.error(response.error?.description || "Payment failed. Please try again.");
      });
      razorpayInstance.open();

    } catch (err) {
      console.error('Order creation error:', err);
      toast.error(
        err.response?.data?.error?.message ||
        err.response?.data?.error ||
        "Failed to initiate payment. Please try again."
      );
    } finally {
      setPaying(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen pb-20 bg-[#f8fafc] text-slate-900 relative">
        <Navbar />
        <PageLoader message="Loading booking details..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen pb-20 bg-[#f8fafc] text-slate-900 relative">
        <Navbar />
        <PageError message={error} onRetry={fetchBooking} />
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20 bg-[#f8fafc] text-slate-900 relative">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(at_0%_0%,rgba(79,70,229,0.08)_0px,transparent_50%),radial-gradient(at_100%_100%,rgba(192,132,252,0.08)_0px,transparent_50%)]" />

      <Navbar />

      <main className="max-w-7xl mx-auto px-8 grid lg:grid-cols-12 lg:pt-5 gap-12">
        {/* Left Column */}
        <div className="lg:col-span-8">
          <div className="bg-white/70 backdrop-blur-2xl rounded-[3.5rem] overflow-hidden border border-white/80 shadow-2xl [clip-path:polygon(0%_0%,100%_0%,100%_68%,98%_70%,98%_76%,100%_78%,100%_100%,0%_100%,0%_78%,2%_76%,2%_70%,0%_68%)]">
            <ServiceHero
              title={bookingData?.service_provider?.name}
              price={bookingData?.service_provider?.price}
              category={bookingData?.service_provider?.service?.name}
              image={bookingData?.service_provider?.image}
              orderId={bookingData.id}
            />
            <ServiceInfoGrid data={bookingData} />
          </div>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-4 space-y-8">
          <LiveJourney status={bookingData.status} />

          {/* Payment Action Card */}
          {needsPayment && (
            <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-6 space-y-4">
              <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <i className="fas fa-credit-card text-emerald-500"></i>
                Complete Payment
              </h3>

              {/* Countdown timer */}
              {bookingData.payment_deadline && (
                <div className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold ${
                  isExpired
                    ? 'bg-red-50 text-red-600 border border-red-200'
                    : 'bg-amber-50 text-amber-700 border border-amber-200'
                }`}>
                  <i className={`fas fa-clock text-lg ${isExpired ? 'text-red-400' : 'text-amber-400'}`}></i>
                  <div>
                    <p className="text-[10px] uppercase tracking-wider opacity-70">
                      {isExpired ? 'Deadline Expired' : 'Time Remaining'}
                    </p>
                    <p className="text-lg font-black">{isExpired ? 'Expired' : timeLeft}</p>
                  </div>
                </div>
              )}

              <p className="text-xs text-slate-500">
                Your booking has been approved! Please complete payment within the deadline to confirm your slot.
              </p>

              <button
                onClick={handlePayNow}
                disabled={paying || isExpired}
                className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-200 disabled:text-slate-400 text-white py-4 rounded-2xl flex items-center justify-center gap-3 transition-all duration-300 font-bold text-sm uppercase tracking-wider shadow-lg hover:shadow-emerald-200"
              >
                {paying ? (
                  <LoadingSpinner size="sm" color="#ffffff" />
                ) : isExpired ? (
                  <>
                    <i className="fas fa-times-circle"></i>
                    Deadline Expired
                  </>
                ) : (
                  <>
                    <i className="fa-solid fa-lock text-xs"></i>
                    Pay ₹{bookingData?.service_provider?.price}
                  </>
                )}
              </button>
            </div>
          )}

          <TechnicianCard details={bookingData} />
        </div>
      </main>
    </div>
  );
};

export default BookingDetailsPage;