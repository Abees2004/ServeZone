const ServiceHero = ({ title, price, category,image,orderId }) => (
  <div className="relative h-96 m-4 rounded-[3rem] overflow-hidden group">
    <img 
      src={`${image}/`}
      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
      alt="Service" 
    />
    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/10 to-transparent" />
    <div className="absolute bottom-10 left-10 right-10 flex justify-between items-end">
      <div className="space-y-4">
        <span className="px-3 py-1 bg-amber-500/20 backdrop-blur-md rounded-lg text-amber-200 text-[10px] font-black uppercase tracking-widest border border-white/10 inline-block">
          #{orderId}
        </span>
        <span className="px-3 py-1 bg-amber-500/20 backdrop-blur-md rounded-lg text-amber-200 text-[10px] font-black uppercase tracking-widest border border-white/10 inline-block">
          {category}
        </span>

        <h1 className="text-5xl font-black text-white tracking-tighter">{title}</h1>
      </div>
      <div className="text-right">
        <p className="text-white/60 text-xs font-bold uppercase tracking-widest">Total Investment</p>
        <p className="text-4xl font-black text-white">${price}</p>
      </div>
    </div>
  </div>
);

export default ServiceHero;