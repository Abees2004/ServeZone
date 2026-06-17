import { Link } from "react-router";
import { useState, useEffect } from "react";
import axiosInstance from '../../../../axiosInstance/axios';
import { toast } from 'react-toastify';
import LoadingSpinner from '../../../../Component/LoadingSpinner';

const BookingCard = ({ booking, onRefresh }) => {

  const [timeLeft, setTimeLeft] = useState('');
  const [isExpired, setIsExpired] = useState(false);
  const [paying, setPaying] = useState(false);

  const isPaid = booking.payment_status === 'paid';
  const needsPayment = booking.status === 'A' && !isPaid;

  // Countdown timer for payment deadline
  useEffect(() => {
    if (!needsPayment || !booking.payment_deadline) return;

    const interval = setInterval(() => {
      const now = new Date();
      const deadline = new Date(booking.payment_deadline);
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
  }, [needsPayment, booking.payment_deadline]);


  const handlePayNow = async () => {
    if (paying) return;
    setPaying(true);

    try {
      // Step 1: Create Razorpay order for existing booking
      const res = await axiosInstance.post('/api/payments/create-order/', {
        booking_id: booking.id,
      });

      const { order_id, amount, currency, key_id } = res.data;

      // Step 2: Open Razorpay checkout popup
      const options = {
        key: key_id,
        amount: amount,
        currency: currency,
        name: "ServeHub",
        description: "Service Booking Payment",
        order_id: order_id,
        handler: async function (response) {
          // Step 3: Verify payment on backend
          try {
            const verifyRes = await axiosInstance.post('/api/payments/verify/', {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });

            toast.success(verifyRes.data?.message || "Payment successful! Booking confirmed.");
            if (onRefresh) onRefresh();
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


  const getStatusClass = (status) => {
    switch (status) {
      case "P":
        return "text-yellow-600";
      case "W":
        return "text-blue-600";
      case "A":
        return isPaid ? "text-green-600" : "text-amber-600";
      case "R":
        return "text-red-600";
      case "C":
        return "text-emerald-600";
      default:
        return "text-yellow-600";
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case "P":
        return "Pending";
      case "W":
        return "Waiting List";
      case "A":
        return isPaid ? "Approved" : "Awaiting Payment";
      case "R":
        return "Rejected";
      case "C":
        return "Completed";
      default:
        return "Pending";
    }
  };

  const getStatusDotColor = (status) => {
    switch (status) {
      case "P":
        return "bg-yellow-500";
      case "W":
        return "bg-blue-500";
      case "A":
        return isPaid ? "bg-green-500" : "bg-amber-500";
      case "R":
        return "bg-red-500";
      case "C":
        return "bg-emerald-500";
      default:
        return "bg-yellow-500";
    }
  };


  return (
    <div className={`group rounded-[2.5rem] p-3 border flex flex-col lg:flex-row lg:items-center gap-8 transition-all duration-500 
    bg-white border-slate-200/50 shadow-sm hover:shadow-xl hover:shadow-indigo-500/5'
    `}>
      <div className={`relative w-full lg:w-64 h-48 lg:h-44 rounded-[2rem] overflow-hidden shrink-0 transition-all duration-700 `
      }>
        <img src={`${booking.service_provider.image}/`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt={booking.id} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
        <div className="absolute bottom-4 left-4">
          <span className="px-3 py-1 bg-white/20 backdrop-blur-md text-white text-[10px] font-bold rounded-lg uppercase tracking-widest border border-white/30">
            #{booking.id}
          </span>
        </div>
      </div>

      <div className="flex-1 lg:py-2">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className={`text-2xl font-black leading-tight transition-colors text-slate-800`}>
              {booking.service_provider.name}
            </h3>
            <div className="flex items-center gap-2 mt-2">
              <span className={`w-2 h-2 rounded-full ${getStatusDotColor(booking.status)} animate-pulse`}></span>
              <span className={`text-[11px] font-black uppercase tracking-tighter px-2.5 py-0.5 rounded-md  ${getStatusClass(booking.status)}`}>
                {getStatusText(booking.status)}
              </span>
            </div>

            {/* Payment deadline countdown */}
            {needsPayment && booking.payment_deadline && (
              <div className={`mt-2 flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold ${
                isExpired 
                  ? 'bg-red-50 text-red-600 border border-red-200' 
                  : 'bg-amber-50 text-amber-700 border border-amber-200'
              }`}>
                <i className={`fas fa-clock ${isExpired ? 'text-red-400' : 'text-amber-400'}`}></i>
                <span>{isExpired ? 'Payment deadline expired' : `Pay within: ${timeLeft}`}</span>
              </div>
            )}
          </div>

            <div className="text-right">
              <p className="text-[10px] font-bold text-slate-400 uppercase">
                {isPaid ? 'Total Paid' : 'Price'}
              </p>
              <p className="text-xl font-black text-slate-900">${booking.service_provider.price}</p>
            </div>

        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-4 border-t border-slate-100">
          <div className="space-y-1">
            <p className={`text-[10px] font-bold uppercase tracking-tighter text-slate-400`}>Schedule</p>
            <p className={`text-sm font-bold flex items-center gap-2 truncate transition-colors text-slate-700`}>
              <i className={`far fa-calendar text-amber-500`}></i> {booking.date}
            </p>
          </div>
          <div className="space-y-1">
            <p className={`text-[10px] font-bold uppercase tracking-tighter text-slate-400`}>Time Slot</p>
            <p className={`text-sm font-bold flex items-center gap-2 truncate transition-colors text-slate-700`}>
              <i className={`far fa-clock text-amber-500`}></i> {booking.time_slot}
            </p>
          </div>
          <div className="space-y-1">
            <p className={`text-[10px] font-bold uppercase tracking-tighter text-slate-400`}>Location</p>
            <p className={`text-sm font-bold flex items-center gap-2 truncate transition-colors text-slate-700`}>
              <i className={`fas fa-map-marker-alt text-amber-500`}></i> {booking.street_name},{booking.city},{booking.pincode}
            </p>
          </div>
        </div>
      </div>

      <div className="lg:w-48 p-4 flex lg:flex-col gap-3">
        {/* Pay Now button for approved unpaid bookings */}
        {needsPayment && !isExpired && (
          <button
            onClick={handlePayNow}
            disabled={paying}
            className="flex-1 text-[11px] font-bold px-6 py-4 rounded-2xl transition-all duration-300 
              bg-emerald-600 text-white hover:bg-emerald-700 hover:-translate-y-1 shadow-lg hover:shadow-emerald-200
              disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {paying ? (
              <LoadingSpinner size="sm" color="#ffffff" />
            ) : (
              <>
                <i className="fa-solid fa-lock text-[10px]"></i>
                PAY NOW
              </>
            )}
          </button>
        )}

        <Link to={`/bookings/${booking.id}/`}
          className={`flex-1 text-[11px] font-bold px-6 py-4 rounded-2xl transition-all duration-300 text-center 
            bg-slate-900 text-white hover:bg-amber-600 hover:-translate-y-1 shadow-lg hover:shadow-amber-200
          `}
        >
          VIEW DETAILS
        </Link>
      </div>
    </div>
  );
};

export default BookingCard