const KpiCard = ({ title, value, subText, color, borderColor }) => (
  <div className={`bg-white p-6 rounded-xl shadow-md border-t-4 ${borderColor}`}>
    <div className="text-sm font-medium text-gray-500 mb-1">{title}</div>
    <div className={`text-3xl font-extrabold ${color}`}>{value}</div>
    <div className="text-sm mt-1 text-gray-500">
      <span className={`${color.includes('green') ? 'font-semibold' : ''}`}>{subText.split(' ')[0]}</span>
      <span className="font-normal">{subText.split(' ').slice(1).join(' ')}</span>
    </div>
  </div>
);

export default KpiCard;