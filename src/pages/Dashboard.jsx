export default function Dashboard() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
      <p className="mt-2 text-gray-600">Welcome to VMS Warehouse Management System.</p>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Total Vehicles', value: '124', bg: 'bg-blue-500' },
          { label: 'In Warehouse', value: '43', bg: 'bg-green-500' },
          { label: 'In Transit', value: '67', bg: 'bg-yellow-500' },
          { label: 'Maintenance', value: '14', bg: 'bg-red-500' },
        ].map((card) => (
          <div key={card.label} className="rounded-lg bg-white p-5 shadow">
            <div className={`inline-block rounded-md ${card.bg} px-3 py-1 text-sm font-semibold text-white`}>
              {card.label}
            </div>
            <p className="mt-3 text-3xl font-bold text-gray-800">{card.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
