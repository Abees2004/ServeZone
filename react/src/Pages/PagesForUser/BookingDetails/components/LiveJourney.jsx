import React from 'react';

const STATUS_MAP = {
  W: 0,
  P: 1,
  A: 2,
  C: 3,
  R: -1,
};

const getStatusText = (status) => {
  switch (status) {
    case 'W': return "In Waiting List";
    case 'P': return "Pending Approval";
    case 'A': return "Approved — Awaiting Payment";
    case 'C': return "Completed";
    case 'R': return "Request Rejected";
    default: return "Initializing...";
  }
};

const LiveJourney = ({status}) => {

  const steps = [
    { label: "Waiting", title: "In Queue", icon: "hourglass-half" },
    { label: "Pending", title: "Order Received", icon: "receipt" },
    { label: "Accepted", title: "Provider Confirmed", icon: "user-check" },
    { label: "Complete", title: "Job Finished", icon: "flag-checkered" },
  ];

  const currentIdx = STATUS_MAP[status];

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-3xl shadow-xl border border-slate-100">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-xl font-bold text-slate-800">Track Order</h2>
        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
          status === 'R' ? 'bg-red-100 text-red-600' 
          : status === 'W' ? 'bg-blue-100 text-blue-600'
          : status === 'A' ? 'bg-amber-100 text-amber-600'
          : 'bg-green-100 text-green-600'
        }`}>
          {getStatusText(status)}
        </span>
      </div>

      <div className="space-y-2">
        {steps.map((step, idx) => {
          const isCompleted = currentIdx > idx || status === 'C';
          const isActive = currentIdx === idx;
          const isRejected = status === 'R' && idx === 2;
          const isWaiting = status === 'W' && idx === 0;
          
          return (
            <div key={idx} className="flex gap-4 relative">
              {idx !== steps.length - 1 && (
                <div className={`absolute left-5 top-10 w-0.5 h-10 ${isCompleted ? 'bg-green-500' : 'bg-slate-200'}`} />
              )}

              <div className={`z-10 w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors ${
                isRejected ? 'bg-red-500 border-red-500 text-white' :
                isWaiting ? 'bg-blue-500 border-blue-600 text-white' :
                isActive ? 'bg-green-600 border-green-700 text-white' :
                isCompleted ? 'bg-white border-green-500 text-green-500' : 'bg-white border-slate-100 text-slate-300'
              }`}>
                <i className={`fas fa-${step.icon} text-sm`}></i>
              </div>

              <div className={`pb-8 ${!isActive && !isRejected && !isCompleted && !isWaiting ? 'opacity-40' : ''}`}>
                <p className={`text-[10px] font-bold uppercase ${
                  isRejected ? 'text-red-500' 
                  : isWaiting ? 'text-blue-500'
                  : 'text-green-500'
                }`}>
                  {isRejected ? 'Failed' : isWaiting ? 'Waiting' : step.label}
                </p>
                <h4 className="text-sm font-semibold text-slate-800">{step.title}</h4>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default LiveJourney;