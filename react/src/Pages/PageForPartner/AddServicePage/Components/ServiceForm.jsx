import { useEffect, useState } from "react";
import axiosInstance from "../../../../axiosInstance/axios";
import { toast } from 'react-toastify';

const ServiceForm = ({refresh}) => {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState('')

  useEffect(() => {
    axiosInstance.get(`/api/services/partner-special-services/`)
      .then(res => setCategories(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleChange = (e) => {
    setName(e.target.value)
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const res = await axiosInstance.post(`/api/services/partner-special-services/`,{name:name})
      toast.success("Service added successfully!");
      console.log(res.data);
      setName("")
      refresh(prev=>!prev)
    } catch (err) {
      console.error("Error details:", err.response?.data);
      toast.error("Failed to add service.");
    }
  };

  return (
    <section className="lg:col-span-1 bg-white p-6 rounded-xl shadow-md h-fit">
      <h2 className="text-xl font-bold text-gray-800 mb-6 border-b pb-3">Add New service</h2>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">service Name</label>
          <input type="text" name="name" value={name} onChange={handleChange} className="w-full p-2 border rounded-lg outline-none" required />
        </div>
        <button type="submit" className="w-full py-3 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition">
          Create service Item
        </button>
      </form>
    </section>
  );
};

export default ServiceForm;