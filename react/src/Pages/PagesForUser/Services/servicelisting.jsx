import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../../Component/Navbar";
import Footer from "../../../Component/Footer";
import axiosInstance from "../../../axiosInstance/axios";
import PageLoader, { PageError } from "../../../Component/PageLoader";

const ServicesListing = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [categories, setCategories] = useState([]);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(false);
  const [catError, setCatError] = useState(null);

  const fetchCategories = async () => {
    setCatError(null);
    try {
      const res = await axiosInstance.get(
        "/api/services/category/"
      );

      setCategories([
        { id: "all", name: "All Services" },
        ...res.data,
      ]);
    } catch (error) {
      console.error(
        "Error fetching categories:",
        error
      );
      setCatError('Failed to load categories.');
    }
  };

  // Fetch Categories
  useEffect(() => {
    fetchCategories();
  }, []);

  // Fetch Services
  useEffect(() => {
    const fetchServices = async () => {
      try {
        setLoading(true);

        const params =
          selectedCategory === "all"
            ? {}
            : { service: selectedCategory };

        const res = await axiosInstance.get(
          "/api/services/service-providers/",
          { params }
        );

        setServices(res.data);
      } catch (error) {
        console.error(
          "Error fetching services:",
          error
        );
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, [selectedCategory]);

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-[#FAF9F6] text-slate-800 antialiased font-sans">
        {/* Header */}
        <header className="bg-white/80 backdrop-blur-md border-b border-slate-100 py-3 px-6 sticky top-[64px] z-40">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <span className="text-amber-500 font-bold text-xs tracking-wider uppercase">
                Explore Services
              </span>

              <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight mt-0.5">
                Professional Local Services
              </h1>

              <p className="text-slate-500 text-sm mt-1 max-w-xl font-medium">
                Find trusted professionals for home maintenance,
                repairs, and specialized local care instantly.
              </p>
            </div>

            <div className="flex items-center gap-3 w-full md:w-auto">
              <div className="relative flex-1 md:w-80">
                <input
                  type="text"
                  placeholder="Search for a service..."
                  className="w-full pl-4 pr-4 py-2.5 bg-slate-100/70 border border-slate-200/50 rounded-xl focus:outline-none focus:bg-white focus:border-amber-500 transition-all text-sm shadow-inner font-medium"
                />
              </div>

              <button className="px-4 py-2.5 bg-white border border-slate-200 hover:border-amber-500/30 hover:bg-slate-50 transition-all rounded-xl text-slate-700 text-sm font-bold flex items-center gap-2">
                Filters
              </button>
            </div>
          </div>
        </header>

        {/* Main */}
        <main className="max-w-7xl mx-auto px-6 py-10">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Categories Sidebar */}
            <aside className="lg:col-span-1">
              <div className="sticky top-44 bg-white border border-slate-100 rounded-3xl p-5">
                <div className="flex items-center gap-2 mb-6">
                  <span className="w-1.5 h-3 bg-amber-500 rounded-full"></span>

                  <h3 className="text-[11px] font-black uppercase tracking-widest text-slate-400">
                    Categories
                  </h3>
                </div>

                <nav className="space-y-1.5">
                  {categories.map((category) => {
                    const isActive =
                      String(selectedCategory) ===
                      String(category.id);

                    return (
                      <button
                        key={category.id}
                        onClick={() =>
                          setSelectedCategory(
                            String(category.id)
                          )
                        }
                        className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-bold transition-all text-left ${
                          isActive
                            ? "bg-slate-900 text-white"
                            : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                        }`}
                      >
                        <span>{category.name}</span>

                        {isActive && (
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                        )}
                      </button>
                    );
                  })}
                </nav>
              </div>
            </aside>

            {/* Services */}
            <section className="lg:col-span-3">
              {loading ? (
                <div className="text-center py-20 bg-white rounded-3xl border border-slate-100">
                  <p className="text-slate-500 font-medium">
                    Loading services...
                  </p>
                </div>
              ) : services.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-3xl border border-slate-100">
                  <p className="text-slate-400 text-sm font-bold">
                    No services found in this category.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {services.map((service) => (
                    <div
                      key={service.id}
                      className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                    >
                      <div>
                        <div className="h-44 bg-slate-100 overflow-hidden">
                          <img
                            src={
                              service.image ||
                              "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=600&q=80"
                            }
                            alt={service.title}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <div className="p-5">
                          <h3 className="text-base font-bold text-slate-900">
                            {service.title}
                          </h3>

                          <p className="text-xs text-slate-500 mt-2">
                            {service.description}
                          </p>

                          {service.tags?.length > 0 && (
                            <div className="mt-4 flex flex-wrap gap-2">
                              {service.tags.map(
                                (tag, index) => (
                                  <span
                                    key={index}
                                    className="text-[10px] border px-2 py-1 rounded-md bg-slate-50 text-slate-600"
                                  >
                                    {tag}
                                  </span>
                                )
                              )}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="px-5 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                        <div>
                          <span className="text-[10px] text-slate-400 uppercase block">
                            Starts From
                          </span>

                          <span className="text-base font-black text-slate-900">
                            {service.price}
                          </span>
                        </div>

                        <Link
                          to={`/servicedetails/${service.id}`}
                          className="px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-amber-500 hover:text-slate-900 transition-all"
                        >
                          Book Now
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        </main>
      </div>

      <Footer />
    </>
  );
};

export default ServicesListing;