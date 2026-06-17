import { useEffect, useState } from "react";
import axiosInstance from "../../../../axiosInstance/axios";
import { toast } from 'react-toastify';

const ServiceForm = ({refresh}) => {
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    image: null
  });

  const handleChange = (e) => {
    const { name, value, files, type } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: type === "file" ? files[0] : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("name", formData.name);
    data.append("description", formData.description);

    if (formData.image) {
      data.append("image", formData.image);
    }

    try {
      const res = await axiosInstance.post(
        "api/services/admin-category/",data,{
          headers: {
            "Content-Type": "multipart/form-data"}});
      toast.success("Category added successfully!");
      refresh(prev=>!prev)

      setFormData({
        name: "",
        description: "",
        image: null
      });

      console.log("Response:", res.data);

    } catch (err) {
      console.error("Error details:", err.response?.data);
      toast.error("Failed to add category.");
    }
  };

  return (
    <section className="lg:col-span-1 bg-white p-6 rounded-xl shadow-md h-fit">
      <h2 className="text-xl font-bold text-gray-800 mb-6 border-b pb-3">
        Add New service
      </h2>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            service Name
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg outline-none"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Image
          </label>
          <input
            type="file"
            name="image"
            onChange={handleChange}
            className="text-sm w-full"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg outline-none"
            rows="3"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full py-3 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition"
        >
          Create service Item
        </button>
      </form>

    </section>
  );
};

export default ServiceForm;