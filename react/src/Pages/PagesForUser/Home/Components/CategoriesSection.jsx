import React from "react";

const CategoryCard = ({ icon, title, description }) => (
  <a href="#" className="p-6 bg-gray-50 rounded-xl shadow-sm border border-gray-100 hover:bg-sky-50 transition-all transform hover:-translate-y-0.5">
    <span className="material-icons text-4xl text-sky-500 mb-2">{icon}</span>
    <h3 className="font-bold text-lg text-gray-900">{title}</h3>
    <p className="text-sm text-gray-500">{description}</p>
  </a>
);

const CategoriesSection = () => (
  <section className="pt-20 pb-16 bg-white relative z-20 shadow-inner">
    <div className="max-w-7xl mx-auto px-6">
      <div className="md:flex md:space-x-12">
        <div className="md:w-1/3 mb-10 md:mb-0">
          <h2 className="text-4xl font-extrabold text-gray-900 leading-tight">
            Explore High-Demand Categories
          </h2>
          <p className="mt-4 text-gray-600 max-w-xs">
            From quick fixes to major projects, we connect you with reliable, top-tier local pros.
          </p>
          <a href="#" className="mt-6 inline-flex text-sky-600 font-semibold hover:text-sky-800 transition-colors">
            See All Services &rarr;
          </a>
        </div>

        <div className="md:w-2/3 grid grid-cols-2 lg:grid-cols-3 gap-6">
          <CategoryCard icon="plumbing" title="Plumbing & Drains" description="Fix leaks, blockages, and install fixtures." />
          <CategoryCard icon="bolt" title="Electrical Wiring" description="Fault finding, wiring, and appliance installation." />
          <CategoryCard icon="handyman" title="General Handyman" description="Odd jobs, mounting, and small repairs." />
          <CategoryCard icon="cleaning_services" title="Residential Cleaning" description="Deep cleaning and recurring maintenance." />
          <CategoryCard icon="build" title="Vehicle Repair" description="On-site or workshop mechanic services." />
          <CategoryCard icon="yard" title="Yard & Landscape" description="Mowing, gardening, and tree removal." />
        </div>
      </div>
    </div>
  </section>
);

export default CategoriesSection;
