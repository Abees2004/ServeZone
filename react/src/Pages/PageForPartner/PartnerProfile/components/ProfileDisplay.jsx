const InfoItem = ({ label, value }) => (
  <div>
    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">
      {label}
    </p>
    <p className="text-slate-800 font-medium leading-relaxed">
      {value}
    </p>
  </div>
);

const ProfileDisplay = ({partner}) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      {/* Mini Profile Card */}
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200 flex flex-col items-center text-center h-fit">
        <img
          src={partner.image}
          className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover border-4 border-slate-50 mb-4 shadow-md"
          alt="partner"
        />
        <h2 className="text-xl font-bold text-slate-800">{partner.name}</h2>
        {partner.is_active?(
        <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full mt-2">
          ACTIVE
        </span>
        ):
        <span className="px-3 py-1 bg-red-100 text-red-700 text-xs font-bold rounded-full mt-2">
          INACTIVE
        </span>
}

      </div>

      {/* Info Details */}
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-200">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">
            About partner
          </h3>

          <div className="space-y-6">

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">
                    Name
                  </p>
                  <p className="text-slate-800 font-medium leading-relaxed">
                    {partner.name}
                  </p>
                </div> 
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">
                    Experience
                  </p>
                  <p className="text-slate-800 font-medium leading-relaxed">
                    {partner.experience}
                  </p>
                </div> 
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">
                    Time
                  </p>
                  <p className="text-slate-800 font-medium leading-relaxed">
                    {partner.start_time} - {partner.end_time}   
                  </p>
                </div> 
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">
                    Price
                  </p>
                  <p className="text-slate-800 font-medium leading-relaxed">
                    {partner.price}   
                  </p>
                </div> 
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">
                    city
                  </p>
                  <p className="text-slate-800 font-medium leading-relaxed">
                    {partner.city}
                  </p>
                </div> 
                 <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">
                    pincode
                  </p>
                  <p className="text-slate-800 font-medium leading-relaxed">
                    {partner.pincode}
                  </p>
                </div>
            </div>

            {/* <InfoItem
              label="Location"
              value={<span>📍 123 Gastronomy Lane, Downtown Metro</span>}
            /> */}

          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">
              Description
            </p>
            <p className="text-slate-800 font-medium leading-relaxed">
              {partner.description}
            </p>
          </div>


          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileDisplay;

