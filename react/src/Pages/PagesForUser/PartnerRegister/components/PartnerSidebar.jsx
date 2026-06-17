import React from 'react';

const PartnerSidebar = () => {
  return (
    <div className="hidden md:flex md:w-[40%] bg-slate-950 p-12 flex-col justify-between relative overflow-hidden">
      
      {/* Dynamic Background Accents */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -right-[10%] w-80 h-80 bg-orange-600/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[20%] -left-[20%] w-64 h-64 bg-amber-500/10 rounded-full blur-[100px]"></div>
      </div>

      <div className="relative z-10 space-y-12">
        {/* Top Section */}
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md border border-white/10 rounded-full">
            <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse"></span>
            <span className="text-[10px] font-black text-orange-200 uppercase tracking-[0.2em]">Partner Program</span>
          </div>
          
          <h2 className="text-5xl font-black text-white mt-8 leading-[1.1] tracking-tight">
            Elevate your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-300">
              digital reach.
            </span>
          </h2>
          <p className="text-slate-400 mt-6 font-medium leading-relaxed max-w-xs">
            Join the elite circle of providers powering the next generation of cloud infrastructure.
          </p>
        </div>

        {/* Features List (Flattened) */}
        <div className="space-y-10">
          {/* Feature 01 */}
          <div className="flex gap-5 group">
            <div className="w-12 h-12 shrink-0 bg-gradient-to-br from-orange-500 to-amber-600 rounded-2xl shadow-lg shadow-blue-500/20 flex items-center justify-center text-xl transition-transform duration-500 group-hover:rotate-[10deg]">
              💎
            </div>
            <div>
              <h4 className="text-white font-bold text-base tracking-wide">Tiered Revenue</h4>
              <p className="text-slate-400 text-sm mt-1 leading-relaxed">
                Earn a <span className="text-blue-400 font-bold">35% recurring commission</span> on all platform referrals.
              </p>
            </div>
          </div>

          {/* Feature 02 */}
          <div className="flex gap-5 group">
            <div className="w-12 h-12 shrink-0 bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center text-xl transition-transform duration-500 group-hover:-rotate-[10deg]">
              🛡️
            </div>
            <div>
              <h4 className="text-white font-bold text-base tracking-wide">Verified Badging</h4>
              <p className="text-slate-400 text-sm mt-1 leading-relaxed">
                Unlock official <span className="text-amber-300 font-semibold">Tier-1 Certification</span> and priority support.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Social Proof Section */}
      <div className="relative z-10">
        <div className="p-6 bg-white/[0.03] border border-white/10 backdrop-blur-xl rounded-[2.5rem]">
          <div className="flex items-center gap-4">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-9 h-9 rounded-full border-2 border-slate-950 overflow-hidden bg-slate-800">
                  <img 
                    src={`https://i.pravatar.cc/100?img=${i + 20}`} 
                    alt="partner" 
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-300"
                  />
                </div>
              ))}
              <div className="w-9 h-9 rounded-full border-2 border-slate-950 bg-blue-600 flex items-center justify-center text-[10px] font-bold text-white">
                +2k
              </div>
            </div>
            <div>
              <p className="text-[10px] font-black text-white uppercase tracking-widest">Global Network</p>
              <p className="text-[10px] text-slate-400 font-medium">Trusted by world-class teams</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PartnerSidebar;