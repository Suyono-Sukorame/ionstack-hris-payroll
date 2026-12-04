import React, { useState } from 'react';
import {
  Banknote,
  Calendar,
  CalendarOff,
  CheckCircle2,
  ClipboardCheck,
  ClockAlert,
  TrendingUp,
  UserCheck,
  UserX,
  Users,
  Wallet,
} from 'lucide-react';
import { MONTHLY_TREND_DATA, formatIDR } from '../data/hrisData';
import {
  ActivityLog,
  ApprovalTask,
  Employee,
  NavRouteId,
  OrganizationEntity,
} from '../types';

interface MainDashboardViewProps {
  activeOrg: OrganizationEntity;
  employees: Employee[];
  approvals: ApprovalTask[];
  pendingCount: number;
  activities: ActivityLog[];
  onApproveTask: (taskId: string) => void;
  onNavigate: (route: NavRouteId) => void;
  onSelectEmployee: (employeeId: string) => void;
}

export const MainDashboardView: React.FC<MainDashboardViewProps> = ({
  activeOrg,
  employees,
  approvals,
  pendingCount,
  activities,
  onApproveTask,
  onNavigate,
  onSelectEmployee,
}) => {
  const [hoveredMonth, setHoveredMonth] = useState<string | null>(null);
  const [dateRange, setDateRange] = useState<'01/12/2026 – 04/12/2026' | '26/11/2026 – 04/12/2026'>(
    '01/12/2026 – 04/12/2026'
  );

  // Scale dynamically if user added new employees beyond initial 8
  const addedCount = Math.max(0, employees.length - 8);
  const totalEmployees = activeOrg.totalEmployees + addedCount;
  const activeEmployees = activeOrg.activeEmployees + addedCount;
  const attendancePct = ((activeOrg.presentToday / activeEmployees) * 100)
    .toFixed(1)
    .replace('.', ',');
  const activePct = ((activeEmployees / totalEmployees) * 100)
    .toFixed(1)
    .replace('.', ',');

  const topApprovalTasks = approvals.slice(0, 3);
  const expiringContracts = employees.filter((e) => Boolean(e.contractEndDate)).slice(0, 3);

  return (
    <div className="flex flex-col gap-6">
      {/* Page Header & Global Filters */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface">
            Ringkasan Eksekutif HR &amp; Payroll
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant mt-0.5">
            Pemantauan tenaga kerja lintas entitas per 04/12/2026 • Zona Waktu Asia/Makassar (WITA)
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() =>
              setDateRange((prev) =>
                prev === '01/12/2026 – 04/12/2026'
                  ? '26/11/2026 – 04/12/2026'
                  : '01/12/2026 – 04/12/2026'
              )
            }
            title="Klik untuk ganti rentang cut-off"
            className="inline-flex items-center gap-2 px-3 py-2 rounded bg-card-white border border-border-subtle hover:border-light-primary text-label-md text-light-on-surface transition-colors duration-150"
          >
            <Calendar className="w-4 h-4 text-light-on-surface-variant" aria-hidden="true" />
            <span className="tabular-nums">{dateRange}</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('payroll')}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-150 shadow-sm whitespace-nowrap"
          >
            <Banknote className="w-4 h-4" aria-hidden="true" />
            <span className="font-label text-label-lg">Proses Payroll</span>
          </button>
        </div>
      </section>

      {/* 8 KPI Cards Grid */}
      <section aria-label="Metrik utama" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
        {/* KPI 1 */}
        <article className="bg-card-white rounded-md border border-border-subtle p-4 shadow-sm flex flex-col justify-between gap-2 h-full">
          <header className="flex items-center justify-between gap-2">
            <h2 className="font-title text-title-sm text-light-on-surface-variant">Total Karyawan</h2>
            <span className="inline-flex items-center justify-center w-8 h-8 rounded bg-subtle-gray text-light-primary">
              <Users className="w-4 h-4" aria-hidden="true" />
            </span>
          </header>
          <div>
            <p className="font-headline text-headline-lg text-light-on-surface tabular-nums">
              {totalEmployees.toLocaleString('id-ID')}
            </p>
            <p className="font-body text-body-sm text-success flex items-center gap-1 mt-1">
              <TrendingUp className="w-3.5 h-3.5" aria-hidden="true" />
              <span>+{38 + addedCount} karyawan baru bulan ini</span>
            </p>
          </div>
        </article>

        {/* KPI 2 */}
        <article className="bg-card-white rounded-md border border-border-subtle p-4 shadow-sm flex flex-col justify-between gap-2 h-full">
          <header className="flex items-center justify-between gap-2">
            <h2 className="font-title text-title-sm text-light-on-surface-variant">Karyawan Aktif</h2>
            <span className="inline-flex items-center justify-center w-8 h-8 rounded bg-success-container text-on-success-container">
              <UserCheck className="w-4 h-4" aria-hidden="true" />
            </span>
          </header>
          <div>
            <p className="font-headline text-headline-lg text-light-on-surface tabular-nums">
              {activeEmployees.toLocaleString('id-ID')}
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
              {activePct}% dari total terdaftar
            </p>
          </div>
        </article>

        {/* KPI 3 */}
        <article className="bg-card-white rounded-md border border-border-subtle p-4 shadow-sm flex flex-col justify-between gap-2 h-full">
          <header className="flex items-center justify-between gap-2">
            <h2 className="font-title text-title-sm text-light-on-surface-variant">Hadir Hari Ini</h2>
            <span className="inline-flex items-center justify-center w-8 h-8 rounded bg-success-container text-on-success-container">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            </span>
          </header>
          <div>
            <p className="font-headline text-headline-lg text-light-on-surface tabular-nums">
              {activeOrg.presentToday.toLocaleString('id-ID')}
            </p>
            <p className="font-body text-body-sm text-success mt-1">
              Tingkat kehadiran {attendancePct}%
            </p>
          </div>
        </article>

        {/* KPI 4 */}
        <article className="bg-card-white rounded-md border border-border-subtle p-4 shadow-sm flex flex-col justify-between gap-2 h-full">
          <header className="flex items-center justify-between gap-2">
            <h2 className="font-title text-title-sm text-light-on-surface-variant">Tidak Hadir / Alpa</h2>
            <span className="inline-flex items-center justify-center w-8 h-8 rounded bg-light-error-container text-light-on-error-container">
              <UserX className="w-4 h-4" aria-hidden="true" />
            </span>
          </header>
          <div>
            <p className="font-headline text-headline-lg text-light-on-surface tabular-nums">
              {activeOrg.absentToday}
            </p>
            <p className="font-body text-body-sm text-light-error mt-1">
              Perlu konfirmasi atasan unit
            </p>
          </div>
        </article>

        {/* KPI 5 */}
        <article className="bg-card-white rounded-md border border-border-subtle p-4 shadow-sm flex flex-col justify-between gap-2 h-full">
          <header className="flex items-center justify-between gap-2">
            <h2 className="font-title text-title-sm text-light-on-surface-variant">Sedang Cuti</h2>
            <span className="inline-flex items-center justify-center w-8 h-8 rounded bg-info-container text-on-info-container">
              <CalendarOff className="w-4 h-4" aria-hidden="true" />
            </span>
          </header>
          <div>
            <p className="font-headline text-headline-lg text-light-on-surface tabular-nums">
              {activeOrg.onLeaveToday}
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
              29 Tahunan • 13 Sakit/Khusus
            </p>
          </div>
        </article>

        {/* KPI 6 */}
        <article className="bg-card-white rounded-md border border-border-subtle p-4 shadow-sm flex flex-col justify-between gap-2 h-full">
          <header className="flex items-center justify-between gap-2">
            <h2 className="font-title text-title-sm text-light-on-surface-variant">Terlambat Hari Ini</h2>
            <span className="inline-flex items-center justify-center w-8 h-8 rounded bg-warning-container text-on-warning-container">
              <ClockAlert className="w-4 h-4" aria-hidden="true" />
            </span>
          </header>
          <div>
            <p className="font-headline text-headline-lg text-light-on-surface tabular-nums">
              {activeOrg.lateToday}
            </p>
            <p className="font-body text-body-sm text-warning mt-1">
              Rata-rata keterlambatan 14 mnt
            </p>
          </div>
        </article>

        {/* KPI 7 */}
        <article className="bg-card-white rounded-md border border-border-subtle p-4 shadow-sm flex flex-col justify-between gap-2 h-full">
          <header className="flex items-center justify-between gap-2">
            <h2 className="font-title text-title-sm text-light-on-surface-variant">Payroll Bulan Ini</h2>
            <span className="inline-flex items-center justify-center w-8 h-8 rounded bg-success-container text-on-success-container">
              <Wallet className="w-4 h-4" aria-hidden="true" />
            </span>
          </header>
          <div>
            <p className="font-headline text-headline-md text-light-on-surface tabular-nums">
              {formatIDR(activeOrg.monthlyPayroll)}
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
              Estimasi THP periode Des 2026
            </p>
          </div>
        </article>

        {/* KPI 8 */}
        <article className="bg-card-white rounded-md border border-border-subtle p-4 shadow-sm flex flex-col justify-between gap-2 h-full">
          <header className="flex items-center justify-between gap-2">
            <h2 className="font-title text-title-sm text-light-on-surface-variant">Menunggu Persetujuan</h2>
            <span className="inline-flex items-center justify-center w-8 h-8 rounded bg-warning-container text-on-warning-container">
              <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
            </span>
          </header>
          <div>
            <p className="font-headline text-headline-lg text-light-on-surface tabular-nums">
              {pendingCount}
            </p>
            <p className="font-body text-body-sm text-light-primary mt-1">
              8 Cuti • 6 Koreksi • 5 Lembur
            </p>
          </div>
        </article>
      </section>

      {/* Charts Row 1: Tren Kehadiran & Distribusi Status */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
        {/* Attendance Trend Chart (2 cols) */}
        <article className="lg:col-span-2 bg-card-white rounded-md border border-border-subtle p-5 shadow-sm flex flex-col justify-between gap-4">
          <header className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-title text-title-md text-light-on-surface">
                Tren Kehadiran &amp; Pertumbuhan Karyawan
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Persentase kehadiran harian dan total karyawan aktif (Jul – Des 2026)
              </p>
            </div>
            <div className="flex items-center gap-4 text-label-sm">
              <span className="inline-flex items-center gap-1.5 text-light-on-surface-variant">
                <span className="w-2.5 h-2.5 rounded-full bg-light-primary" /> Kehadiran (%)
              </span>
              <span className="inline-flex items-center gap-1.5 text-light-on-surface-variant">
                <span className="w-2.5 h-2.5 rounded-full bg-info" /> Pertumbuhan SDM
              </span>
            </div>
          </header>

          <div className="grid grid-cols-6 gap-3 items-end h-44 pt-4 border-b border-border-subtle pb-2 relative">
            {MONTHLY_TREND_DATA.map((item) => {
              const isHovered = hoveredMonth === item.month;
              return (
                <div
                  key={item.month}
                  onMouseEnter={() => setHoveredMonth(item.month)}
                  onMouseLeave={() => setHoveredMonth(null)}
                  className="flex flex-col items-center gap-2 h-full justify-end relative group cursor-pointer"
                >
                  {isHovered && (
                    <div className="absolute -top-2 z-10 px-2.5 py-1.5 rounded bg-light-inverse-surface text-light-inverse-on-surface text-label-sm whitespace-nowrap shadow-md pointer-events-none tabular-nums">
                      {item.month}: {String(item.attendancePct).replace('.', ',')}% •{' '}
                      {item.headcount.toLocaleString('id-ID')} org
                    </div>
                  )}
                  <div className="w-full max-w-[40px] flex items-end gap-1 h-32">
                    <div
                      className={`w-1/2 rounded-t-sm transition-opacity duration-150 ${
                        item.highlight ? 'bg-emerald-brand' : 'bg-light-primary'
                      } ${isHovered ? 'opacity-90' : ''}`}
                      style={{ height: `${item.attendanceBar}%` }}
                      title={`Kehadiran ${item.month}: ${item.attendancePct}%`}
                    />
                    <div
                      className={`w-1/2 rounded-t-sm transition-opacity duration-150 ${
                        item.highlight ? 'bg-info' : 'bg-info/70'
                      } ${isHovered ? 'opacity-90' : ''}`}
                      style={{ height: `${item.headcountBar}%` }}
                      title={`Karyawan ${item.month}: ${item.headcount.toLocaleString('id-ID')}`}
                    />
                  </div>
                  <span
                    className={`font-label text-label-sm ${
                      item.highlight
                        ? 'text-light-on-surface font-semibold'
                        : 'text-light-on-surface-variant'
                    }`}
                  >
                    {item.month}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-body-sm text-light-on-surface-variant">
            <span>
              Rata-rata kehadiran 6 bulan:{' '}
              <strong className="text-light-on-surface tabular-nums">90,6%</strong>
            </span>
            <span>
              Pertumbuhan SDM YoY:{' '}
              <strong className="text-success tabular-nums">+10,7%</strong>
            </span>
          </div>
        </article>

        {/* Distribusi Status Kerja & Departemen */}
        <article className="bg-card-white rounded-md border border-border-subtle p-5 shadow-sm flex flex-col justify-between gap-4">
          <header>
            <h2 className="font-title text-title-md text-light-on-surface">
              Distribusi Status &amp; Departemen
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Komposisi {totalEmployees.toLocaleString('id-ID')} karyawan aktif &amp; kontrak
            </p>
          </header>
          <div className="flex flex-col gap-3">
            <div>
              <div className="flex justify-between text-body-sm mb-1">
                <span className="text-light-on-surface">Karyawan Tetap (PKWTT)</span>
                <span className="font-medium text-light-on-surface tabular-nums">684 (53,3%)</span>
              </div>
              <div className="w-full h-2 rounded-full bg-subtle-gray overflow-hidden">
                <div className="h-full bg-light-primary rounded-full w-[53%]" />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-body-sm mb-1">
                <span className="text-light-on-surface">Kontrak (PKWT)</span>
                <span className="font-medium text-light-on-surface tabular-nums">342 (26,6%)</span>
              </div>
              <div className="w-full h-2 rounded-full bg-subtle-gray overflow-hidden">
                <div className="h-full bg-info rounded-full w-[27%]" />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-body-sm mb-1">
                <span className="text-light-on-surface">Tenaga Harian &amp; Proyek</span>
                <span className="font-medium text-light-on-surface tabular-nums">164 (12,8%)</span>
              </div>
              <div className="w-full h-2 rounded-full bg-subtle-gray overflow-hidden">
                <div className="h-full bg-warning rounded-full w-[13%]" />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-body-sm mb-1">
                <span className="text-light-on-surface">Pendidik / Medis / Magang</span>
                <span className="font-medium text-light-on-surface tabular-nums">94 (7,3%)</span>
              </div>
              <div className="w-full h-2 rounded-full bg-subtle-gray overflow-hidden">
                <div className="h-full bg-light-secondary rounded-full w-[7%]" />
              </div>
            </div>
          </div>
          <div className="pt-3 border-t border-border-subtle flex items-center justify-between text-body-sm text-light-on-surface-variant">
            <span>
              Unit terbesar: <strong className="text-light-on-surface">Operasional &amp; Gudang</strong>
            </span>
            <span className="tabular-nums font-medium text-light-primary">412 org</span>
          </div>
        </article>
      </section>

      {/* Bottom Grid: Pusat Persetujuan, Kontrak Berakhir, Aktivitas Terbaru */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
        {/* Pending Approval Tasks */}
        <article className="bg-card-white rounded-md border border-border-subtle p-5 shadow-sm flex flex-col gap-4">
          <header className="flex items-center justify-between">
            <h2 className="font-title text-title-md text-light-on-surface">Tugas Persetujuan</h2>
            <button
              type="button"
              onClick={() => onNavigate('pusat-persetujuan')}
              className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm hover:opacity-90 transition-opacity"
            >
              <span>{pendingCount} Menunggu</span>
            </button>
          </header>
          <div className="flex flex-col divide-y divide-border-subtle">
            {topApprovalTasks.map((task) => {
              const isApproved = task.status === 'Disetujui';
              return (
                <div
                  key={task.id}
                  className="py-3 first:pt-0 last:pb-0 flex items-start justify-between gap-3"
                >
                  <div>
                    <p className="font-title text-title-sm text-light-on-surface">{task.title}</p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">{task.detail}</p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      disabled={isApproved}
                      onClick={() => onApproveTask(task.id)}
                      className={`px-2.5 py-1 rounded text-label-sm transition-colors duration-150 ${
                        isApproved
                          ? 'bg-success-container text-on-success-container cursor-default'
                          : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
                      }`}
                    >
                      {isApproved ? 'Disetujui' : 'Setujui'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </article>

        {/* Upcoming Contract Expirations */}
        <article className="bg-card-white rounded-md border border-border-subtle p-5 shadow-sm flex flex-col gap-4">
          <header className="flex items-center justify-between">
            <h2 className="font-title text-title-md text-light-on-surface">Kontrak Akan Berakhir</h2>
            <span className="font-label text-label-sm text-light-primary">30 Hari ke Depan</span>
          </header>
          <div className="flex flex-col divide-y divide-border-subtle">
            {expiringContracts.map((emp, idx) => (
              <button
                key={emp.id}
                type="button"
                onClick={() => onSelectEmployee(emp.id)}
                className="w-full text-left py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3 hover:bg-canvas-gray/60 rounded-sm px-1 -mx-1 transition-colors"
              >
                <div>
                  <p className="font-title text-title-sm text-light-on-surface">{emp.name}</p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {emp.workType === 'Medis' ? 'Kontrak Medis' : emp.workType} •{' '}
                    {emp.position.includes('Kasir') ? emp.position : emp.branch}
                  </p>
                </div>
                <span
                  className={`px-2.5 py-0.5 rounded-full font-label text-label-sm tabular-nums shrink-0 ${
                    idx === 0
                      ? 'bg-light-error-container text-light-on-error-container'
                      : 'bg-warning-container text-on-warning-container'
                  }`}
                >
                  {emp.contractEndDate}
                </span>
              </button>
            ))}
          </div>
        </article>

        {/* Recent Activities */}
        <article className="bg-card-white rounded-md border border-border-subtle p-5 shadow-sm flex flex-col gap-4">
          <header className="flex items-center justify-between">
            <h2 className="font-title text-title-md text-light-on-surface">Aktivitas Terbaru</h2>
            <span className="font-label text-label-sm text-light-on-surface-variant">Hari Ini</span>
          </header>
          <div className="flex flex-col divide-y divide-border-subtle">
            {activities.slice(0, 3).map((act) => {
              const dotClass =
                act.tone === 'success'
                  ? 'bg-success'
                  : act.tone === 'info'
                    ? 'bg-info'
                    : 'bg-warning';
              return (
                <div key={act.id} className="py-3 first:pt-0 last:pb-0 flex items-center gap-3">
                  <span className={`w-2 h-2 rounded-full shrink-0 ${dotClass}`} />
                  <div>
                    <p className="font-body text-body-md text-light-on-surface">{act.message}</p>
                    <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                      {act.meta}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </article>
      </section>
    </div>
  );
};
