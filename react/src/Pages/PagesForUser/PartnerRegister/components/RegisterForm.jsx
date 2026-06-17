import React, { useEffect, useState } from 'react';
import axiosInstance from '../../../../axiosInstance/axios';
import { toast } from 'react-toastify';
import LoadingSpinner from '../../../../Component/LoadingSpinner';

const RegisterForm = () => {
  const [services,setServices]=useState([])
  const [submitting, setSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    image: null,
    experience: '',
    price: '',
    service: '',
    street_name: '',
    city: '',
    pincode: '',
    start_time: '',
    end_time: ''
  });

  useEffect(()=>{
    axiosInstance.get(`/api/services/category/`)
    .then(res=>{
      setServices(res.data)
    })
    .catch(err=>console.error('Error fetching categories:', err))
  },[])


  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'file' ? files[0] : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (submitting) return;

  const formatTime = (timeStr) => {
        if (!timeStr) return '';
        return timeStr.length === 5 ? `${timeStr}:00` : timeStr;
      };
   
    const payLoad = new FormData();

    payLoad.append('name', formData.name);
    payLoad.append('image', formData.image);
    payLoad.append('experience', formData.experience);
    payLoad.append('price', formData.price);
    payLoad.append('service', formData.service);
    payLoad.append('street_name', formData.street_name);
    payLoad.append('city', formData.city);
    payLoad.append('pincode', formData.pincode);
    payLoad.append('start_time', formatTime(formData.start_time));
    payLoad.append('end_time', formatTime(formData.end_time));

    setSubmitting(true);

    axiosInstance.post('/api/partner/partner-register/', payLoad, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
    .then(res=>{
      toast.success('Registered Successfully! Wait For Admin Approval');
    })
    .catch(err=>{
      console.error('Registration error:', err)
      toast.error(err.response?.data?.error?.message || err.response?.data?.user?.[0] || "Something went wrong")
    })
    .finally(() => setSubmitting(false));
  };

  const inputStyle = "w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 focus:bg-white outline-none transition-all duration-300 placeholder:text-slate-400 text-slate-700 shadow-sm hover:border-slate-200";

  return (
    <div className="flex-1 bg-white p-8 md:p-20 max-h-screen overflow-y-auto scrollbar-hide">
      <div className="max-w-xl mx-auto">
        <div className="mb-12">
          <div className="flex justify-between items-end">
            <div>
              <h2 className="text-4xl font-black text-slate-900 tracking-tight leading-none">
                Get Started<span className="text-blue-600">.</span>
              </h2>
              <p className="text-slate-400 mt-3 font-medium text-lg">Enter your details to create an account.</p>
            </div>
          </div>
        </div>

        <form className="space-y-12" onSubmit={handleSubmit}>
          
          {/* Section 01: Identity */}
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <h5 className="text-xs font-black text-orange-600 uppercase tracking-widest whitespace-nowrap">01 Identity</h5>
              <div className="h-px w-full bg-gradient-to-r from-blue-50 to-transparent"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 ml-1">Company Name</label>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe" 
                  className={inputStyle} 
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 ml-1">Profile Photo</label>
                <div className="relative group">
                  <input 
                    type="file" 
                    name="image"
                    onChange={handleChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" 
                  />
                  <div className="w-full px-6 py-4 bg-white border-2 border-dashed border-slate-200 rounded-2xl text-slate-400 text-sm font-bold flex items-center justify-center gap-2 group-hover:border-blue-400 group-hover:text-blue-500 transition-all">
                    <span>{formData.avatar ? formData.avatar.name : "Upload Photo"}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Section 02: Business */}
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <h5 className="text-xs font-black text-orange-600 uppercase tracking-widest whitespace-nowrap">02 Business</h5>
              <div className="h-px w-full bg-gradient-to-r from-blue-50 to-transparent"></div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 ml-1">Experience</label>
                <input 
                  type="number" 
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  placeholder="Years" 
                  className={inputStyle} 
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 ml-1">Rate ($)</label>
                <input 
                  type="text" 
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="0.00" 
                  className={inputStyle} 
                />
              </div>
              <div className="space-y-1.5 col-span-2 md:col-span-1">
                  <label className="text-[11px] font-bold text-slate-500 ml-1">Category</label>
                  <select 
                    name="service"
                    value={formData.service || ""} 
                    onChange={handleChange}
                    className={`${inputStyle} appearance-none cursor-pointer`}
                  >
                    <option value="" disabled>Select service</option>
                    {services.map((service) => (
                      <option key={service.id} value={service.id}>
                        {service.name}
                      </option>
                    ))}
                  </select>
              </div>
            </div>
          </div>

          {/* Section 03: Logistics */}
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <h5 className="text-xs font-black text-orange-600 uppercase tracking-widest whitespace-nowrap">03 Logistics</h5>
              <div className="h-px w-full bg-gradient-to-r from-blue-50 to-transparent"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="md:col-span-2 space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 ml-1">Street</label>
                <input 
                  type="text" 
                  name="street_name"
                  value={formData.street_name}
                  onChange={handleChange}
                  placeholder="Address line" 
                  className={inputStyle} 
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 ml-1">City</label>
                <input 
                  type="text" 
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="City" 
                  className={inputStyle} 
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 ml-1">Pincode</label>
                <input 
                  type="text" 
                  name="pincode"
                  value={formData.pincode}
                  onChange={handleChange}
                  placeholder="000000" 
                  className={inputStyle} 
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-5">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 tracking-tighter">Availability From</label>
                <input 
                  type="time" 
                  name="start_time"
                  value={formData.start_time}
                  onChange={handleChange}
                  className="bg-transparent w-full text-slate-700 font-bold focus:outline-none" 
                />
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 tracking-tighter">Availability To</label>
                <input 
                  type="time" 
                  name="end_time"
                  value={formData.end_time}
                  onChange={handleChange}
                  className="bg-transparent w-full text-slate-700 font-bold focus:outline-none" 
                />
              </div>
            </div>
          </div>

          <div className="pt-10">
            <button 
              type="submit"
              disabled={submitting}
              className="w-full relative group overflow-hidden bg-orange-600 hover:bg-orange-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-black py-5 rounded-2xl shadow-2xl shadow-blue-200 transition-all duration-300 transform active:scale-[0.98]"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                {submitting ? (<><LoadingSpinner size="sm" color="#ffffff" /> Submitting...</>) : 'Create My Account'}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RegisterForm;