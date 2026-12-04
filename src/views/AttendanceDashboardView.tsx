import React, { useMemo, useState } from 'react';
import { Download, Edit3 } from 'lucide-react';
import { AttendanceLog } from '../types';

interface AttendanceDashboardViewProps {
  logs: AttendanceLog[];
  onOpenCorrectionModal: () => void;
  onExportCsv: (rows: AttendanceLog[]) => void;
  onSelectEmployee: (employeeId: string) => void;
}

export const AttendanceDashboardView: React.FC<AttendanceDashboardViewProps> = ({
  logs,
  onOpenCorrectionModal,
  onExportCsv,
  onSelectEmployee,
}) => {
  const [statusFilter, setStatusFilter] = useState('Semua Status');
  const [methodFilter, setMethodFilter] = useState('Semua Metode');

  const filteredLogs = useMemo(() => {
    return logs.filter((log) => {
      const matchS = statusFilter === 'Semua Status' || log.status === statusFilter;
      const matchM = methodFilter === 'Semua Metode' || log.methodCategory === methodFilter;
      return matchS && matchM;
    });
  }, [logs, statusFilter, methodFilter]);

  const renderStatusPill = (log: AttendanceLog) => {
    if (log.status === 'Hadir') {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm whitespace-nowrap">
          <span className="w-1.5 h-1.5 rounded-full bg-success" /> {log.statusLabel}
        </span>
      );
    }
    if (log.status === 'Terlambat') {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm whitespace-nowrap">
          <span className="w-1.5 h-1.5 rounded-full bg-warning" /> {log.statusLabel}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-info-container text-on-info-container font-label text-label-sm whitespace-nowrap">
        <span className="w-1.5 h-1.5 rounded-full bg-info" /> {log.statusLabel}
      </span>
    );
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Page Header */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface">
            Pemantauan Absensi Harian
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant mt-0.5">
            Verifikasi check-in GPS geofencing, swafoto, QR code, dan lembur per 04/12/2026 (WITA).
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onExportCsv(filteredLogs)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded bg-card-white text-light-on-surface border border-border-subtle hover:bg-subtle-gray font-label text-label-lg whitespace-nowrap transition-colors duration-150"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Ekspor Rekap</span>
          </button>
          <button
            type="button"
            onClick={onOpenCorrectionModal}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container shadow-sm font-label text-label-lg whitespace-nowrap transition-colors duration-150"
          >
            <Edit3 className="w-4 h-4" aria-hidden="true" />
            <span>Koreksi Manual</span>
          </button>
        </div>
      </section>

      {/* Attendance Status KPI Strip */}
      <section className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3 items-stretch">
        <article className="bg-card-white rounded-md border border-border-subtle p-4 shadow-sm flex flex-col gap-1">
          <span className="font-label text-label-sm text-light-on-surface-variant">
            Hadir Tepat Waktu
          </span>
          <span className="font-headline text-headline-md text-success tabular-nums">1.090</span>
        </article>
        <article className="bg-card-white rounded-md border border-border-subtle p-4 shadow-sm flex flex-col gap-1">
          <span className="font-label text-label-sm text-light-on-surface-variant">Terlambat</span>
          <span className="font-headline text-headline-md text-warning tabular-nums">48</span>
        </article>
        <article className="bg-card-white rounded-md border border-border-subtle p-4 shadow-sm flex flex-col gap-1">
          <span className="font-label text-label-sm text-light-on-surface-variant">Alpa</span>
          <span className="font-headline text-headline-md text-light-error tabular-nums">18</span>
        </article>
        <article className="bg-card-white rounded-md border border-border-subtle p-4 shadow-sm flex flex-col gap-1">
          <span className="font-label text-label-sm text-light-on-surface-variant">
            Cuti &amp; Izin
          </span>
          <span className="font-headline text-headline-md text-info tabular-nums">42</span>
        </article>
        <article className="bg-card-white rounded-md border border-border-subtle p-4 shadow-sm flex flex-col gap-1">
          <span className="font-label text-label-sm text-light-on-surface-variant">Sakit</span>
          <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
            14
          </span>
        </article>
        <article className="bg-card-white rounded-md border border-border-subtle p-4 shadow-sm flex flex-col gap-1">
          <span className="font-label text-label-sm text-light-on-surface-variant">
            Dinas Luar / Off
          </span>
          <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
            34
          </span>
        </article>
      </section>

      {/* Attendance Log Table */}
      <section className="bg-card-white rounded-md border border-border-subtle shadow-sm overflow-hidden">
        <div className="p-4 border-b border-border-subtle flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-title text-title-md text-light-on-surface">
            Log Kehadiran Hari Ini (04/12/2026)
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Filter status kehadiran"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-1.5 rounded bg-canvas-gray border border-border-subtle text-body-sm text-light-on-surface focus:border-light-primary focus:outline-none"
            >
              <option value="Semua Status">Semua Status</option>
              <option value="Hadir">Hadir</option>
              <option value="Terlambat">Terlambat</option>
              <option value="Dinas Luar">Dinas Luar</option>
              <option value="Sakit / Cuti">Sakit / Cuti</option>
            </select>
            <select
              aria-label="Filter metode absensi"
              value={methodFilter}
              onChange={(e) => setMethodFilter(e.target.value)}
              className="px-3 py-1.5 rounded bg-canvas-gray border border-border-subtle text-body-sm text-light-on-surface focus:border-light-primary focus:outline-none"
            >
              <option value="Semua Metode">Semua Metode</option>
              <option value="GPS Geofencing">GPS Geofencing</option>
              <option value="Swafoto Mobile">Swafoto Mobile</option>
              <option value="QR Code Unit">QR Code Unit</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-subtle-gray border-b border-border-subtle">
              <tr>
                <th scope="col" className="px-4 py-3 text-light-on-surface-variant font-label text-label-md">
                  Karyawan
                </th>
                <th scope="col" className="px-4 py-3 text-light-on-surface-variant font-label text-label-md">
                  Cabang &amp; Shift
                </th>
                <th scope="col" className="px-4 py-3 text-light-on-surface-variant font-label text-label-md">
                  Masuk
                </th>
                <th scope="col" className="px-4 py-3 text-light-on-surface-variant font-label text-label-md">
                  Pulang
                </th>
                <th scope="col" className="px-4 py-3 text-light-on-surface-variant font-label text-label-md">
                  Metode &amp; Lokasi
                </th>
                <th scope="col" className="px-4 py-3 text-light-on-surface-variant font-label text-label-md">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-body-sm text-light-on-surface-variant">
                    Tidak ada log absensi yang sesuai dengan filter saat ini.
                  </td>
                </tr>
              ) : (
                filteredLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-canvas-gray transition-colors">
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => onSelectEmployee(log.employeeId)}
                        className="font-title text-title-sm text-light-on-surface hover:text-light-primary text-left"
                      >
                        {log.employeeName}
                      </button>
                      <p className="font-mono text-mono-md text-light-on-surface-variant">
                        {log.nip}
                      </p>
                    </td>
                    <td className="px-4 py-3 text-body-sm text-light-on-surface-variant">
                      {log.branchAndShift}
                    </td>
                    <td
                      className={`px-4 py-3 font-mono text-mono-md tabular-nums ${
                        log.status === 'Terlambat'
                          ? 'text-warning'
                          : log.checkIn.startsWith('--')
                            ? 'text-light-on-surface-variant'
                            : 'text-light-on-surface'
                      }`}
                    >
                      {log.checkIn}
                    </td>
                    <td className="px-4 py-3 font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                      {log.checkOut}
                    </td>
                    <td className="px-4 py-3 text-body-sm text-light-on-surface">
                      {log.methodLocation}
                    </td>
                    <td className="px-4 py-3">{renderStatusPill(log)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
