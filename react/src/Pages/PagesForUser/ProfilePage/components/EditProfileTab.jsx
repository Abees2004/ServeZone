import React, { useEffect, useState } from 'react';
import axiosInstance from '../../../../axiosInstance/axios';
import { toast } from 'react-toastify';
import LoadingSpinner from '../../../../Component/LoadingSpinner';

const EditProfileTab = ({ refresh, userId }) => {
  // Use the userId prop passed from Profile.jsx (derived from localStorage)
  const resolvedUserId = userId || JSON.parse(localStorage.getItem("user"))?.id;

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    bio: '',
    phno: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [loadingData, setLoadingData] = useState(true);

  useEffect(() => {
    if (!resolvedUserId) {
      setLoadingData(false);
      return;
    }

    setLoadingData(true);
    axiosInstance
      .get(`/api/users/user-profile/`)
      .then((res) => {
        setFormData({
          username: res.data.username || '',
          email: res.data.email || '',
          bio: res.data.bio || '',
          phno: res.data.phno || '',
          image: null
        });
      })
      .catch((err) => {
        console.error('Error loading profile data:', err);
        toast.error('Failed to load profile data.');
      })
      .finally(() => setLoadingData(false));
  }, [resolvedUserId]);


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImage = (e) => {
    setFormData({ ...formData, image: e.target.files[0] });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (submitting) return;

    const payload = new FormData();
    payload.append('username', formData.username);
    payload.append('email', formData.email);
    payload.append('bio', formData.bio);
    payload.append('phno', formData.phno);
    if (formData.image) {
      payload.append('image', formData.image);
    }

    setSubmitting(true);

    axiosInstance.patch(
      `/api/users/user-profile/`,
      payload,
      { headers: { 'Content-Type': 'multipart/form-data' } }
    )
      .then(() => {
        toast.success('Profile updated successfully!');
        refresh(prev => !prev);
      })
      .catch((err) => {
        console.error('Profile update error:', err);
        const errorMsg =
          err.response?.data?.error?.message ||
          err.response?.data?.non_field_errors?.[0] ||
          'Failed to update profile.';
        toast.error(errorMsg);
      })
      .finally(() => setSubmitting(false));
  };

  if (loadingData) {
    return (
      <div className="flex justify-center py-12">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <form className="space-y-8 max-w-2xl" onSubmit={handleSubmit}>

        {/* Username */}
        <div className="group flex flex-col">
          <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1">
            Full Identity Name
          </label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            className="border-b border-slate-200 bg-transparent py-2 text-base font-semibold text-slate-700 w-full focus:outline-none"
          />
        </div>


        <div className="group flex flex-col">
          <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1 group-focus-within:text-orange-500 transition-colors">
            Profile Image
          </label>
          <input
            type="file"
            name="image"
            onChange={handleImage}
            className="border-b border-slate-200 bg-transparent py-2 text-base font-semibold text-slate-700 w-full focus:outline-none focus:border-orange-500 transition-all"
          />

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="group flex flex-col">
            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1 group-focus-within:text-orange-500 transition-colors">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="border-b border-slate-200 bg-transparent py-2 text-base font-semibold text-slate-700 w-full focus:outline-none focus:border-orange-500 transition-all"
            />
          </div>
          <div className="group flex flex-col">
            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1 group-focus-within:text-orange-500 transition-colors">
              Mobile Phone
            </label>
            <input
              type="number"
              value={formData.phno}
              name='phno'
              onChange={handleChange}
              className="border-b border-slate-200 bg-transparent py-2 text-base font-semibold text-slate-700 w-full focus:outline-none focus:border-orange-500 transition-all"
            />
          </div>
        </div>

        <div className="group flex flex-col">
          <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1 group-focus-within:text-orange-500 transition-colors">
            Bio Description
          </label>
          <textarea
            rows="2"
            value={formData.bio}
            name="bio"
            onChange={handleChange}
            className="border-b border-slate-200 bg-transparent py-2 text-base font-semibold text-slate-700 w-full focus:outline-none focus:border-orange-500 transition-all resize-none"
          />
        </div>

        <div className="pt-6">
          <button
            type="submit"
            disabled={submitting}
            className="w-full md:w-auto px-10 py-4 bg-blue-500 text-white rounded-xl font-bold text-sm shadow-lg shadow-orange-100 hover:brightness-110 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
          >
            {submitting ? (
              <>
                <LoadingSpinner size="sm" color="#ffffff" />
                <span>Saving...</span>
              </>
            ) : (
              'Save Changes'
            )}
          </button>
        </div>


      </form>
    </div>
  );
};

export default EditProfileTab;