const TechnicianCard = ({ details }) => {
  return (
    <div className="bg-white/70 backdrop-blur-2xl rounded-[3rem] p-8 border border-white/80 shadow-xl group hover:shadow-2xl transition-all duration-500">
      
      <div className="flex justify-between items-start mb-8">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="text-[9px] font-black text-emerald-600 uppercase tracking-widest">
              Active Now
            </span>
          </div>

          <h4 className="text-3xl font-black text-slate-900 tracking-tighter">
            {details?.service_provider?.partner?.username}
          </h4>

          <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-widest">
            Email: {details?.service_provider?.partner?.email}
          </p>
        </div>

        <div className="w-16 h-16 bg-slate-900 rounded-[1.5rem] flex items-center justify-center text-white shadow-2xl transition-transform group-hover:rotate-6">
          <i className="fas fa-user-shield text-2xl" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-px bg-slate-100 rounded-[2rem] overflow-hidden border border-slate-100 shadow-inner">
        <div className="bg-white p-5">
          <p className="text-lg font-black text-slate-800">{details?.service_provider?.experience} Years</p>
        </div>
        <div className="bg-white p-5">
          <p className="text-lg font-black text-slate-800">{details?.service_provider?.service.name} </p>
        </div>
      </div>

    </div>
  );
};

export default TechnicianCard;