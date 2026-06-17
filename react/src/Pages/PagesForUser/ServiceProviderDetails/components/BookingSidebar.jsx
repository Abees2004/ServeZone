import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router';
import axiosInstance from '../../../../axiosInstance/axios';
import { toast } from 'react-toastify';
import LoadingSpinner from '../../../../Component/LoadingSpinner';

export const BookingSidebar = () => {
  const [viewDate, setViewDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState(null);
  const [timeSlots, setTimeSlots] = useState([]);

  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');

  const [all_slots, setAllSlots] = useState([]);
  const [booked_slots, setBookedSlots] = useState([]);
  const [pending_slots, setPendingSlots] = useState([]);
  const [refresh, setRefresh] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [loadingSlots, setLoadingSlots] = useState(false);

  const { id } = useParams();

  useEffect(() => {
    if (!selectedDate) return;

    const formattedDate = selectedDate.toISOString().split("T")[0];
    setLoadingSlots(true);

    axiosInstance.get("/api/bookings/available-slots/", {
      params: {
        date: formattedDate,
        service_provider: id,
      },
    })
      .then((res) => {
        setAllSlots(res.data.all_slots || []);
        setBookedSlots(res.data.booked_slots || []);
        setPendingSlots(res.data.pending_slots || []);
      })
      .catch((err) => {
        console.error("Error fetching slots:", err);
        toast.error("Failed to load available slots.");
      })
      .finally(() => setLoadingSlots(false));
  }, [selectedDate, refresh]);

  useEffect(() => {
    const formattedSlots = all_slots.map(slot => {
      const [hour] = slot.split(':');
      const hourInt = parseInt(hour);
      const ampm = hourInt >= 12 ? 'PM' : 'AM';
      const displayHour = hourInt % 12 || 12;
      const displayTime = `${displayHour}:00 ${ampm}`;

      return {
        time: displayTime,
        raw: slot,
        isBooked: booked_slots.includes(slot),
        isPending: pending_slots.includes(slot)
      };
    });

    setTimeSlots(formattedSlots);
  }, [all_slots, booked_slots, pending_slots]);

  const generateDays = (startDate) => {
    const days = [];
    for (let i = 0; i < 4; i++) {
      const next = new Date(startDate);
      next.setDate(startDate.getDate() + i);
      days.push({
        fullDate: next,
        date: next.getDate(),
        day: next.toLocaleDateString('en-US', { weekday: 'short' }),
        month: next.toLocaleDateString('en-US', { month: 'short' }),
        year: next.getFullYear()
      });
    }
    return days;
  };

  const currentDays = generateDays(viewDate);

  const handleJumpToDate = (e) => {
    const pickedDate = new Date(e.target.value);
    const adjustedDate = new Date(pickedDate.getTime() + pickedDate.getTimezoneOffset() * 60000);
    setViewDate(adjustedDate);
    setSelectedDate(adjustedDate);
    setSelectedTime(null);
  };


  const handleBookNow = async () => {
    if (submitting) return;

    const formattedTime = new Date(`1970-01-01 ${selectedTime}`)
      .toLocaleTimeString("en-GB", { hour12: false });

    setSubmitting(true);

    try {
      const res = await axiosInstance.post('/api/bookings/place-booking/', {
        service_provider: id,
        date: selectedDate?.toISOString().split("T")[0],
        time_slot: formattedTime,
        street_name: street,
        city: city,
        pincode: pincode,
      });

      if (res.data.waiting) {
        toast.info("🕐 Booking is in waiting list. You'll be notified if the slot opens up.");
      } else {
        toast.success("✅ Booking created successfully! Waiting for provider approval.");
      }

      setRefresh(prev => !prev);
      setSelectedTime(null);
      setStreet('');
      setCity('');
      setPincode('');

    } catch (err) {
      console.error('Booking error:', err);
      toast.error(
        err.response?.data?.error?.message ||
        err.response?.data?.error ||
        "Failed to create booking. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };


  return (
    <div className="bg-white rounded-[2.5rem] shadow-2xl border border-slate-100 overflow-hidden max-w-sm mx-auto">
      <div className="p-8 space-y-6">

        {/* Header */}
        <div className="space-y-4">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-2xl font-black text-slate-800">
                {currentDays[0].month} {currentDays[0].year}
              </h2>
              <div className="relative mt-2">
                <input
                  type="date"
                  onChange={handleJumpToDate}
                  className="text-[10px] font-bold uppercase text-indigo-600 bg-indigo-50 px-2 py-1 rounded cursor-pointer border-none focus:ring-2 focus:ring-indigo-200"
                />
              </div>
            </div>
            <div className="flex gap-1">
              <button onClick={() => setViewDate(d => new Date(d.setDate(d.getDate() - 1)))} className="w-8 h-8 rounded-full hover:bg-slate-50 text-slate-400 border border-slate-100">
                <i className="fas fa-chevron-left text-[10px]"></i>
              </button>
              <button onClick={() => setViewDate(d => new Date(d.setDate(d.getDate() + 1)))} className="w-8 h-8 rounded-full hover:bg-slate-50 text-slate-400 border border-slate-100">
                <i className="fas fa-chevron-right text-[10px]"></i>
              </button>
            </div>
          </div>
        </div>

        {/* Date Selection */}
        <div className="flex justify-between gap-2">
          {currentDays.map((item, idx) => {
            const isSelected = selectedDate?.toDateString() === item.fullDate.toDateString();
            return (
              <button
                key={idx}
                onClick={() => {
                  setSelectedDate(item.fullDate);
                  setSelectedTime(null);
                }}
                className={`flex-1 py-4 rounded-2xl border-2 transition-all flex flex-col items-center ${isSelected
                    ? 'border-orange-600 bg-orange-600 text-white shadow-lg scale-105'
                    : 'border-transparent bg-slate-50 text-slate-400 hover:border-slate-200'
                  }`}
              >
                <span className={`text-[10px] font-bold uppercase mb-1 ${isSelected ? 'text-indigo-100' : 'text-slate-400'}`}>
                  {item.day}
                </span>
                <span className={`text-xl font-black ${isSelected ? 'text-white' : 'text-slate-700'}`}>
                  {item.date}
                </span>
              </button>
            );
          })}
        </div>

        {/* Slot Legend */}
        <div className="flex flex-wrap gap-3 text-[10px] font-bold uppercase tracking-wider">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-white border-2 border-slate-200"></span>
            <span className="text-slate-400">Available</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-blue-500"></span>
            <span className="text-blue-500">Pending</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500"></span>
            <span className="text-red-500">Booked</span>
          </div>
        </div>

        {/* Dynamic Slots Section */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Available Slots</h3>

          {loadingSlots ? (
            <div className="flex justify-center py-6">
              <LoadingSpinner size="md" />
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              {timeSlots.length > 0 ? (
                timeSlots.map((slot) => (
                  <button
                    key={slot.raw}
                    disabled={slot.isBooked}
                    onClick={() => setSelectedTime(slot.time)}
                    className={`py-3 rounded-xl text-xs font-bold border transition-all ${
                      slot.isBooked
                        ? 'bg-red-500 text-white border-red-400 cursor-not-allowed'
                        : selectedTime === slot.time
                          ? 'bg-green-600 text-white border-green-600 shadow-md'
                          : slot.isPending
                            ? 'bg-blue-500 text-white border-blue-400 hover:bg-blue-600'
                            : 'bg-white text-slate-600 border-slate-200 hover:border-green-400 hover:text-green-600'
                    }`}
                  >
                    {slot.time}
                    {slot.isPending && !slot.isBooked && (
                      <span className="block text-[9px] mt-0.5 opacity-80">Pending</span>
                    )}
                  </button>
                ))
              ) : (
                <p className="col-span-2 text-center text-slate-400 text-xs py-4">No slots available for this day.</p>
              )}
            </div>
          )}
        </div>

        {selectedDate && selectedTime && (
          <div className="max-w-md mx-auto p-2 bg-white/80 backdrop-blur-xl">
            <div className="space-y-12">
              <div className="relative group w-fit">
                <h2 className="font-black tracking-tighter text-emerald-600 leading-none">
                  Address
                </h2>
                <div className="h-1 w-0 group-hover:w-full bg-emerald-500 transition-all duration-500 mt-1" />
              </div>

              <div className="space-y-10">
                <div className="relative group">
                  <input
                    type="text"
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                    placeholder=" "
                    className="peer w-full bg-transparent border-b-2 border-slate-100 py-3 text-xl font-bold text-slate-900 outline-none transition-all duration-500 focus:border-slate-900 placeholder-transparent"
                  />
                  <label className="absolute left-0 top-3 text-slate-300 text-sm font-bold uppercase tracking-widest transition-all duration-500 pointer-events-none 
            peer-focus:-translate-y-6 peer-focus:text-[10px] peer-focus:text-emerald-500
            peer-[:not(:placeholder-shown)]:-translate-y-6 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:text-slate-400">
                    Street Address
                  </label>
                  <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-emerald-500 transition-all duration-700 ease-in-out group-focus-within:w-full" />
                </div>

                <div className="grid grid-cols-2 gap-10">
                  <div className="relative group">
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder=" "
                      className="peer w-full bg-transparent border-b border-slate-100 py-2 text-sm font-black uppercase tracking-widest text-slate-900 outline-none transition-all focus:border-slate-900 placeholder-transparent"
                    />
                    <label className="absolute left-0 top-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-300 transition-all duration-500 pointer-events-none
              peer-focus:-translate-y-5 peer-focus:text-emerald-500
              peer-[:not(:placeholder-shown)]:-translate-y-5">
                      City
                    </label>
                    <div className="absolute bottom-0 left-0 h-[1px] w-0 bg-emerald-500 transition-all duration-700 group-focus-within:w-full" />
                  </div>

                  <div className="relative group">
                    <input
                      type="number"
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      placeholder=" "
                      className="peer w-full bg-transparent border-b border-slate-100 py-2 text-sm font-black uppercase tracking-widest text-slate-900 outline-none transition-all focus:border-slate-900 placeholder-transparent"
                    />
                    <label className="absolute left-0 top-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-300 transition-all duration-500 pointer-events-none
              peer-focus:-translate-y-5 peer-focus:text-emerald-500
              peer-[:not(:placeholder-shown)]:-translate-y-5">
                      Pincode
                    </label>
                    <div className="absolute bottom-0 left-0 h-[1px] w-0 bg-emerald-500 transition-all duration-700 group-focus-within:w-full" />
                  </div>
                </div>
              </div>

              <button
                disabled={!street || !city || !pincode || submitting}
                onClick={handleBookNow}
                className="w-full mt-8 bg-emerald-600 hover:bg-emerald-900 disabled:bg-slate-100 disabled:text-slate-400 text-white py-5 rounded-2xl flex items-center justify-center gap-4 transition-colors duration-300 group">
                {submitting ? (
                  <span className="flex items-center gap-3">
                    <LoadingSpinner size="sm" color="#ffffff" />
                    <span className="text-sm font-bold uppercase tracking-[0.2em]">Processing...</span>
                  </span>
                ) : (
                  <>
                    <i className="fa-solid fa-calendar-check text-xs opacity-70"></i>
                    <span className="text-sm font-bold uppercase tracking-[0.2em]">
                      Book Now
                    </span>
                    <i className="ri-arrow-right-line text-lg group-hover:translate-x-1 transition-transform"></i>
                  </>
                )}
              </button>

            </div>
          </div>
        )}
      </div>
    </div>
  );
};