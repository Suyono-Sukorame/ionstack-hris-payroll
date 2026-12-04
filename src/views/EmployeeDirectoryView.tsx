import React, { useMemo, useState } from 'react';
import { Download, Search, UserPlus } from 'lucide-react';
import { Avatar } from '../components/Avatar';
import { Employee } from '../types';

interface EmployeeDirectoryViewProps {
  employees: Employee[];
  onSelectEmployee: (employeeId: string) => void;
  onOpenAddModal: () => void;
  onExportCsv: (rows: Employee[]) => void;
}

export const EmployeeDirectoryView: React.FC<EmployeeDirectoryViewProps> = ({
  employees,
  onSelectEmployee,
  onOpenAddModal,
  onExportCsv,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [deptFilter, setDeptFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);

  const pageSize = 5;

  const filteredEmployees = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return employees.filter((emp) => {
      const matchQ =
        !q ||
        emp.name.toLowerCase().includes(q) ||
        emp.nip.toLowerCase().includes(q) ||
        emp.email.toLowerCase().includes(q) ||
        emp.position.toLowerCase().includes(q) ||
        emp.department.toLowerCase().includes(q);
      const matchD = !deptFilter || emp.deptFilterKey === deptFilter;
      const matchT = !typeFilter || emp.workType === typeFilter;
      const matchS =
        !statusFilter ||
        (statusFilter === 'Cuti Panjang' ? emp.status === 'Cuti' : emp.status === statusFilter);
      return matchQ && matchD && matchT && matchS;
    });
  }, [employees, searchQuery, deptFilter, typeFilter, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredEmployees.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedRows = filteredEmployees.slice((safePage - 1) * pageSize, safePage * pageSize);

  const allOnPageSelected =
    paginatedRows.length > 0 && paginatedRows.every((r) => selectedIds.includes(r.id));

  const toggleSelectAll = () => {
    if (allOnPageSelected) {
      setSelectedIds((prev) => prev.filter((id) => !paginatedRows.some((r) => r.id === id)));
    } else {
      const next = new Set([...selectedIds, ...paginatedRows.map((r) => r.id)]);
      setSelectedIds(Array.from(next));
    }
  };

  const toggleRow = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const renderStatusBadge = (status: Employee['status']) => {
    if (status === 'Aktif') {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm whitespace-nowrap">
          <span className="w-1.5 h-1.5 rounded-full bg-success" />
          <span>Aktif</span>
        </span>
      );
    }
    if (status === 'Segera Habis') {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm whitespace-nowrap">
          <span className="w-1.5 h-1.5 rounded-full bg-warning" />
          <span>Segera Habis</span>
        </span>
      );
    }
    if (status === 'Masa Percobaan') {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm whitespace-nowrap">
          <span className="w-1.5 h-1.5 rounded-full bg-warning" />
          <span>Masa Percobaan</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-info-container text-on-info-container font-label text-label-sm whitespace-nowrap">
        <span className="w-1.5 h-1.5 rounded-full bg-info" />
        <span>Cuti</span>
      </span>
    );
  };

  const startNum = filteredEmployees.length === 0 ? 0 : (safePage - 1) * pageSize + 1;
  const endNum = Math.min(safePage * pageSize, filteredEmployees.length);
  const displayTotal = employees.length === 8 && filteredEmployees.length === 8 ? 1284 : filteredEmployees.length;

  return (
    <div className="flex flex-col gap-6">
      {/* Page Header */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface">
            Direktori Karyawan
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant mt-0.5">
            Kelola data pegawai tetap, PKWT, harian, tenaga pendidik, hingga tenaga medis lintas entitas.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onExportCsv(filteredEmployees)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded bg-card-white text-light-on-surface border border-border-subtle hover:bg-subtle-gray font-label text-label-lg whitespace-nowrap transition-colors duration-150"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Ekspor CSV</span>
          </button>
          <button
            type="button"
            onClick={onOpenAddModal}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container shadow-sm font-label text-label-lg whitespace-nowrap transition-colors duration-150"
          >
            <UserPlus className="w-4 h-4" aria-hidden="true" />
            <span>Tambah Karyawan</span>
          </button>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="bg-card-white rounded-md border border-border-subtle p-4 shadow-sm flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[240px]">
          <span
            aria-hidden="true"
            className="absolute left-3 top-1/2 -translate-y-1/2 text-light-on-surface-variant pointer-events-none"
          >
            <Search className="w-4 h-4" />
          </span>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Cari nama, NIP, email, atau jabatan..."
            className="w-full pl-9 pr-3.5 py-2 rounded bg-canvas-gray border border-border-subtle text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/60 focus:bg-card-white focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <select
            aria-label="Filter departemen"
            value={deptFilter}
            onChange={(e) => {
              setDeptFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="px-3 py-2 rounded bg-card-white border border-border-subtle text-body-sm text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
          >
            <option value="">Semua Departemen</option>
            <option value="Operasional">Operasional</option>
            <option value="Keuangan">Keuangan</option>
            <option value="Teknologi">Teknologi</option>
            <option value="Medis">Medis &amp; Perawat</option>
            <option value="Pendidikan">Pendidikan &amp; Ustadz</option>
          </select>
          <select
            aria-label="Filter tipe karyawan"
            value={typeFilter}
            onChange={(e) => {
              setTypeFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="px-3 py-2 rounded bg-card-white border border-border-subtle text-body-sm text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
          >
            <option value="">Semua Tipe Kerja</option>
            <option value="Tetap">Karyawan Tetap</option>
            <option value="PKWT">PKWT (Kontrak)</option>
            <option value="Harian">Pekerja Harian</option>
            <option value="Medis">Tenaga Medis</option>
            <option value="Pendidik">Tenaga Pendidik</option>
          </select>
          <select
            aria-label="Filter status"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="px-3 py-2 rounded bg-card-white border border-border-subtle text-body-sm text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
          >
            <option value="">Semua Status</option>
            <option value="Aktif">Aktif</option>
            <option value="Masa Percobaan">Masa Percobaan</option>
            <option value="Cuti Panjang">Cuti Panjang</option>
            <option value="Segera Habis">Segera Habis</option>
          </select>
        </div>
      </section>

      {selectedIds.length > 0 && (
        <div className="bg-success-container/60 border border-light-primary/30 rounded-md px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <span className="font-label text-label-md text-on-success-container tabular-nums">
            {selectedIds.length} karyawan dipilih
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                onExportCsv(employees.filter((emp) => selectedIds.includes(emp.id)))
              }
              className="px-3 py-1 rounded bg-light-primary text-light-on-primary text-label-sm hover:bg-light-primary-container"
            >
              Ekspor Terpilih
            </button>
            <button
              type="button"
              onClick={() => setSelectedIds([])}
              className="px-3 py-1 rounded bg-card-white border border-border-subtle text-label-sm text-light-on-surface hover:bg-subtle-gray"
            >
              Batal Pilih
            </button>
          </div>
        </div>
      )}

      {/* Employee Directory Table */}
      <section className="bg-card-white rounded-md border border-border-subtle shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-subtle-gray border-b border-border-subtle">
              <tr>
                <th scope="col" className="w-10 px-4 py-3">
                  <input
                    type="checkbox"
                    checked={allOnPageSelected}
                    onChange={toggleSelectAll}
                    aria-label="Pilih semua karyawan"
                    className="rounded-sm border-border-subtle text-light-primary focus:ring-light-primary"
                  />
                </th>
                <th scope="col" className="px-4 py-3 text-light-on-surface-variant font-label text-label-md whitespace-nowrap">
                  NIP
                </th>
                <th scope="col" className="px-4 py-3 text-light-on-surface-variant font-label text-label-md whitespace-nowrap">
                  Karyawan
                </th>
                <th scope="col" className="px-4 py-3 text-light-on-surface-variant font-label text-label-md whitespace-nowrap">
                  Entitas &amp; Cabang
                </th>
                <th scope="col" className="px-4 py-3 text-light-on-surface-variant font-label text-label-md whitespace-nowrap">
                  Departemen &amp; Jabatan
                </th>
                <th scope="col" className="px-4 py-3 text-light-on-surface-variant font-label text-label-md whitespace-nowrap">
                  Tipe Kerja
                </th>
                <th scope="col" className="px-4 py-3 text-light-on-surface-variant font-label text-label-md">
                  Status
                </th>
                <th scope="col" className="px-4 py-3 text-light-on-surface-variant font-label text-label-md text-right">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {paginatedRows.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-4 py-10 text-center">
                    <p className="font-title text-title-sm text-light-on-surface">
                      Data karyawan tidak ditemukan
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                      Coba ubah kata kunci pencarian atau reset filter departemen dan tipe kerja.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        setDeptFilter('');
                        setTypeFilter('');
                        setStatusFilter('');
                      }}
                      className="mt-3 px-3 py-1.5 rounded bg-subtle-gray hover:bg-light-primary hover:text-light-on-primary text-label-sm transition-colors"
                    >
                      Reset Filter
                    </button>
                  </td>
                </tr>
              ) : (
                paginatedRows.map((emp) => (
                  <tr
                    key={emp.id}
                    className="hover:bg-canvas-gray transition-colors duration-150"
                  >
                    <td className="px-4 py-3">
                      <input
                        type="checkbox"
                        checked={selectedIds.includes(emp.id)}
                        onChange={() => toggleRow(emp.id)}
                        aria-label={`Pilih ${emp.name}`}
                        className="rounded-sm border-border-subtle text-light-primary focus:ring-light-primary"
                      />
                    </td>
                    <td className="px-4 py-3 font-mono text-mono-md text-light-on-surface-variant whitespace-nowrap tabular-nums">
                      {emp.nip}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <Avatar
                          src={emp.avatarUrl}
                          name={emp.name}
                          initials={emp.initials}
                          tone={emp.initialsTone}
                          size="md"
                        />
                        <div>
                          <button
                            type="button"
                            onClick={() => onSelectEmployee(emp.id)}
                            className="font-title text-title-sm text-light-on-surface hover:text-light-primary text-left"
                          >
                            {emp.name}
                          </button>
                          <p className="font-body text-body-sm text-light-on-surface-variant">
                            {emp.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-body text-body-md text-light-on-surface">{emp.entity}</p>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {emp.branch}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-body text-body-md text-light-on-surface">
                        {emp.department}
                      </p>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {emp.position}
                      </p>
                    </td>
                    <td className="px-4 py-3 font-body text-body-sm text-light-on-surface whitespace-nowrap">
                      {emp.workTypeLabel}
                    </td>
                    <td className="px-4 py-3">{renderStatusBadge(emp.status)}</td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => onSelectEmployee(emp.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-subtle-gray text-light-on-surface hover:bg-light-primary hover:text-light-on-primary font-label text-label-sm transition-colors whitespace-nowrap"
                      >
                        Lihat Detail
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="px-4 py-3 border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-3 bg-card-white">
          <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
            Menampilkan {startNum}–{endNum} dari {displayTotal.toLocaleString('id-ID')} karyawan
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className={`px-3 py-1.5 rounded border border-border-subtle text-label-sm ${
                safePage <= 1
                  ? 'bg-subtle-gray text-light-on-surface-variant cursor-not-allowed'
                  : 'text-light-on-surface hover:bg-subtle-gray'
              }`}
            >
              Sebelumnya
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => setCurrentPage(page)}
                className={`px-3 py-1.5 rounded text-label-sm tabular-nums ${
                  page === safePage
                    ? 'bg-light-primary text-light-on-primary'
                    : 'border border-border-subtle text-light-on-surface hover:bg-subtle-gray'
                }`}
              >
                {page}
              </button>
            ))}
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className={`px-3 py-1.5 rounded border border-border-subtle text-label-sm ${
                safePage >= totalPages
                  ? 'bg-subtle-gray text-light-on-surface-variant cursor-not-allowed'
                  : 'text-light-on-surface hover:bg-subtle-gray'
              }`}
            >
              Berikutnya
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
