import React from 'react';

const ServiceInfoGrid = ({ data }) => {

  return (
    <div className="px-12 pt-10 pb-12">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-10 mb-12">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400">
              <i className="far fa-calendar-alt"></i>
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Date</p>
              <p className="text-sm font-bold text-slate-900">{data.date}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400">
              <i className="far fa-clock"></i>
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Time</p>
              <p className="text-sm font-bold text-slate-900">{data.time_slot}</p>
            </div>
          </div>
      </div>

      <div className="h-px w-full mb-12 opacity-50 bg-[linear-gradient(to_right,#e2e8f0_50%,transparent_50%)] bg-[length:12px_1px] bg-repeat-x" />
      <div className="grid md:grid-cols-2 gap-12">
        <div className="space-y-4">
          <h4 className="text-xs font-black text-slate-900 uppercase tracking-[0.2em]">Service Location</h4>
          <div className="flex gap-4 p-6 bg-slate-50/50 rounded-3xl border border-slate-100">
            <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-amber-600 shrink-0">
              <i className="fas fa-map-marker-alt"></i>
            </div>
            <p className="text-sm font-bold text-slate-700 leading-relaxed">
              {data.street_name},{data.city},{data.pincode}
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="text-xs font-black text-slate-900 uppercase tracking-[0.2em]">Safety Protocol</h4>
          <div className="flex gap-4 p-6 bg-indigo-50/30 rounded-3xl border border-indigo-100/50">
            <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-amber-600 shrink-0">
              <i className="fas fa-shield-alt"></i>
            </div>
            <p className="text-sm font-bold text-slate-700 leading-relaxed">
              Standard safety equipment and background-checked staff guaranteed.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceInfoGrid;