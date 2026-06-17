import React from 'react';

export const ServiceHero = ({details,service}) => {
  return (
    <div className="lg:col-span-7 xl:col-span-8 space-y-8">
      <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100">
        <img 
          src={`${details.image}/`}
          alt="Strategy Session" 
          className="w-full h-80 object-cover"
        />
        <div className="p-8">
          <div className="flex items-center gap-2 mb-3">
            <span className="bg-amber-100 text-amber-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">{details?.service?.name}</span>
          </div>
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">{details?.name}</h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            Take your business to the next level with a deep-dive strategy session. We'll analyze your current market position, identify growth bottlenecks, and create a 12-month roadmap for digital dominance.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
        <h2 className="text-2xl font-bold mb-6">Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          {service && service?.map((item, idx) => (
            <div key={idx} className="flex items-start gap-3">
              <div className="bg-emerald-100 p-1 rounded-full flex items-center justify-center w-6 h-6">
                <i className="fas fa-check text-emerald-600 text-[10px]"></i>
              </div>
              <span className="text-slate-700">{item.name}</span>
            </div>
          ))}
        </div>
      </div>

<div className="bg-orange-400 rounded-3xl p-8 text-white flex flex-col md:flex-row items-center gap-8 shadow-xl">
  <img 
    src={`${details?.service?.image}/`} 
    alt={details?.id} 
    className="w-32 h-32 rounded-2xl object-cover ring-4 ring-amber-700"
  />

  <div className="flex-1 text-center md:text-left">
    <h3 className="text-2xl font-bold mb-1">{details?.partner?.username}</h3>
  
    <p className="text-indigo-300 font-medium mb-2">{details?.partner?.email}</p>
    
    <div className="text-indigo-100 text-sm space-y-1 mb-4">
      <p><span className="font-semibold text-white">Experience:</span> {details?.experience} Years</p>
      <p><span className="font-semibold text-white">Location:</span> {details?.street_name},{details?.city},{details?.pincode}</p>
    </div>

  </div>
</div>
    </div>
  );
};