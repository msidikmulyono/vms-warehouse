import { useState, useMemo } from 'react';

const STATUSES = ['All', 'Active', 'In Warehouse', 'In Transit', 'Maintenance'];

const STATUS_STYLES = {
  Active: 'bg-green-100 text-green-700',
  'In Warehouse': 'bg-blue-100 text-blue-700',
  'In Transit': 'bg-yellow-100 text-yellow-700',
  Maintenance: 'bg-red-100 text-red-700',
};

const VEHICLES = [
  { id: 'VH-001', plate: 'B 1234 XYZ', type: 'Dump Truck', brand: 'Komatsu', model: 'HD785-7', year: 2022, status: 'Active', location: 'Site A - Pit 3', lastService: '2026-01-15' },
  { id: 'VH-002', plate: 'B 5678 ABC', type: 'Excavator', brand: 'Caterpillar', model: '390F', year: 2021, status: 'In Warehouse', location: 'Warehouse B2', lastService: '2026-02-01' },
  { id: 'VH-003', plate: 'B 9012 DEF', type: 'Bulldozer', brand: 'Komatsu', model: 'D155AX-8', year: 2023, status: 'In Transit', location: 'En route to Site C', lastService: '2026-01-28' },
  { id: 'VH-004', plate: 'B 3456 GHI', type: 'Dump Truck', brand: 'Caterpillar', model: '777G', year: 2020, status: 'Maintenance', location: 'Workshop 1', lastService: '2026-02-10' },
  { id: 'VH-005', plate: 'B 7890 JKL', type: 'Grader', brand: 'Caterpillar', model: '16M3', year: 2022, status: 'Active', location: 'Site B - Road 7', lastService: '2026-02-05' },
  { id: 'VH-006', plate: 'B 2345 MNO', type: 'Excavator', brand: 'Hitachi', model: 'EX5600-7', year: 2023, status: 'Active', location: 'Site A - Pit 1', lastService: '2026-01-20' },
  { id: 'VH-007', plate: 'B 6789 PQR', type: 'Dump Truck', brand: 'Komatsu', model: 'HD465-8', year: 2021, status: 'In Warehouse', location: 'Warehouse A1', lastService: '2026-02-12' },
  { id: 'VH-008', plate: 'B 1357 STU', type: 'Wheel Loader', brand: 'Caterpillar', model: '994K', year: 2022, status: 'In Transit', location: 'En route to Site A', lastService: '2026-01-30' },
  { id: 'VH-009', plate: 'B 2468 VWX', type: 'Bulldozer', brand: 'Komatsu', model: 'D375A-8', year: 2020, status: 'Maintenance', location: 'Workshop 2', lastService: '2026-02-08' },
  { id: 'VH-010', plate: 'B 1122 YZA', type: 'Dump Truck', brand: 'Hitachi', model: 'EH4000AC-3', year: 2023, status: 'Active', location: 'Site C - Pit 2', lastService: '2026-02-15' },
  { id: 'VH-011', plate: 'B 3344 BCD', type: 'Excavator', brand: 'Komatsu', model: 'PC2000-11', year: 2021, status: 'Active', location: 'Site B - Pit 5', lastService: '2026-01-25' },
  { id: 'VH-012', plate: 'B 5566 EFG', type: 'Grader', brand: 'Komatsu', model: 'GD825A-2', year: 2022, status: 'In Warehouse', location: 'Warehouse C1', lastService: '2026-02-03' },
];

const PAGE_SIZE = 8;

const columns = [
  { key: 'id', label: 'Vehicle ID' },
  { key: 'plate', label: 'Plate No.' },
  { key: 'type', label: 'Type' },
  { key: 'brand', label: 'Brand' },
  { key: 'model', label: 'Model' },
  { key: 'year', label: 'Year' },
  { key: 'status', label: 'Status' },
  { key: 'location', label: 'Location' },
  { key: 'lastService', label: 'Last Service' },
];

export default function Vehicles() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortKey, setSortKey] = useState('id');
  const [sortAsc, setSortAsc] = useState(true);
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return VEHICLES
      .filter((v) => {
        if (statusFilter !== 'All' && v.status !== statusFilter) return false;
        if (!q) return true;
        return (
          v.id.toLowerCase().includes(q) ||
          v.plate.toLowerCase().includes(q) ||
          v.type.toLowerCase().includes(q) ||
          v.brand.toLowerCase().includes(q) ||
          v.model.toLowerCase().includes(q) ||
          v.location.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        const av = a[sortKey];
        const bv = b[sortKey];
        const cmp = typeof av === 'number' ? av - bv : String(av).localeCompare(String(bv));
        return sortAsc ? cmp : -cmp;
      });
  }, [search, statusFilter, sortKey, sortAsc]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageData = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  function handleSort(key) {
    if (sortKey === key) {
      setSortAsc(!sortAsc);
    } else {
      setSortKey(key);
      setSortAsc(true);
    }
  }

  function handleFilterChange(status) {
    setStatusFilter(status);
    setPage(1);
  }

  function handleSearchChange(e) {
    setSearch(e.target.value);
    setPage(1);
  }

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Vehicles</h1>
          <p className="mt-1 text-sm text-gray-500">{filtered.length} vehicle(s) found</p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow hover:bg-blue-700 transition-colors">
          + Add Vehicle
        </button>
      </div>

      {/* Filters */}
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          type="text"
          placeholder="Search vehicles..."
          value={search}
          onChange={handleSearchChange}
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm text-gray-700 shadow-sm placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 sm:w-72"
        />
        <div className="flex flex-wrap gap-2">
          {STATUSES.map((s) => (
            <button
              key={s}
              onClick={() => handleFilterChange(s)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                statusFilter === s
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="mt-5 overflow-x-auto rounded-lg border border-gray-200 bg-white shadow-sm">
        <table className="min-w-full divide-y divide-gray-200 text-sm">
          <thead className="bg-gray-50">
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  onClick={() => handleSort(col.key)}
                  className="cursor-pointer select-none whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500 hover:text-gray-700"
                >
                  {col.label}
                  {sortKey === col.key && (
                    <span className="ml-1">{sortAsc ? '▲' : '▼'}</span>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {pageData.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-4 py-8 text-center text-gray-400">
                  No vehicles match your search.
                </td>
              </tr>
            ) : (
              pageData.map((v) => (
                <tr key={v.id} className="hover:bg-gray-50 transition-colors">
                  <td className="whitespace-nowrap px-4 py-3 font-medium text-gray-800">{v.id}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-gray-600">{v.plate}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-gray-600">{v.type}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-gray-600">{v.brand}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-gray-600">{v.model}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-gray-600">{v.year}</td>
                  <td className="whitespace-nowrap px-4 py-3">
                    <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${STATUS_STYLES[v.status]}`}>
                      {v.status}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-gray-600">{v.location}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-gray-600">{v.lastService}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
          <span>
            Showing {(safePage - 1) * PAGE_SIZE + 1}–{Math.min(safePage * PAGE_SIZE, filtered.length)} of {filtered.length}
          </span>
          <div className="flex gap-2">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={safePage === 1}
              className="rounded-lg border border-gray-300 px-3 py-1 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i + 1}
                onClick={() => setPage(i + 1)}
                className={`rounded-lg px-3 py-1 ${
                  safePage === i + 1
                    ? 'bg-blue-600 text-white'
                    : 'border border-gray-300 hover:bg-gray-100'
                }`}
              >
                {i + 1}
              </button>
            ))}
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={safePage === totalPages}
              className="rounded-lg border border-gray-300 px-3 py-1 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
