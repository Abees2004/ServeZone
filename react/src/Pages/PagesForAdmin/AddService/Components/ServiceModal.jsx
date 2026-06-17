import { useEffect, useState } from "react";
import axiosInstance from "../../../../axiosInstance/axios";
import { toast } from 'react-toastify';

const ServiceModal = ({ isOpen, onClose, service, onUpdateSuccess }) => {
  const [serviceDetails, setserviceDetails] = useState({
    name: "",
    status: true,
    description: "",
  });

  useEffect(() => {
    if (isOpen && service?.id) {
      axiosInstance
        .get(`api/services/admin-category/${service.id}/`)
        .then((res) => {
          setserviceDetails({
            name: res.data.name || "",
            status: res.data.status,
            description: res.data.description || "",
          });

        }
      )
        .catch((err) => console.error("Fetch Error:", err));
    }
  }, [isOpen, service?.id]);

  const handleChange = (e) => {
    const { name, value, type,} = e.target;
    setserviceDetails({
      ...serviceDetails,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const updatedData = {
      ...serviceDetails,
      price: parseFloat(serviceDetails.price),
    };

    axiosInstance
      .patch(`/api/services/admin-category/${service.id}/`, updatedData)
      .then(() => {
        if (onUpdateSuccess) onUpdateSuccess(); 
        onClose();
      })
      .catch((err) => {
        console.error("PUT ERROR:", err.response?.data || err);
        toast.error("Failed to update category.");
      });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
        <div className="p-6 border-b flex justify-between items-center">
          <h2 className="text-xl font-bold">Edit {serviceDetails.name}</h2>
          <button onClick={onClose} className="text-2xl font-bold hover:text-gray-500">
            &times;
          </button>
        </div>

        <form className="p-6 space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium text-gray-700">Name</label>
            <input
              type="text"
              name="name"
              value={serviceDetails.name}
              onChange={handleChange}
              className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
          </div>


          <div>
            <label className="block text-sm font-medium text-gray-700">Status</label>
            <select
              name="status"
              value={String(serviceDetails.status)}
              onChange={(e) =>
                setserviceDetails({
                  ...serviceDetails,
                  status: e.target.value === "true",
                })
              }
              className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="true">Active</option>
              <option value="false">Inactive</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Description</label>
            <textarea
              name="description"
              value={serviceDetails.description}
              onChange={handleChange}
              className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              rows="3"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg font-medium transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition"
            >
              Update service
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ServiceModal;



