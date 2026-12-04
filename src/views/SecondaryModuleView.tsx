import React, { useState } from 'react';
import { ORGANIZATIONS, formatIDR } from '../data/hrisData';
import { ApprovalTask, Employee, NavRouteId } from '../types';

interface SecondaryModuleViewProps {
  route: NavRouteId;
  employees: Employee[];
  approvals: ApprovalTask[];
  pendingCount: number;
  onApproveTask: (id: string) => void;
  onRejectTask: (id: string) => void;
  onSelectEmployee: (id: string) => void;
  onNavigate: (route: NavRouteId) => void;
  onNotify: (msg: string) => void;
}

export const SecondaryModuleView: React.FC<SecondaryModuleViewProps> = ({
  route,
  employees,
  approvals,
  pendingCount,
  onApproveTask,
  onRejectTask,
  onSelectEmployee,
  onNavigate,
  onNotify,
}) => {
  const [approvalFilter, setApprovalFilter] = useState<'Semua' | 'Cuti' | 'Koreksi' | 'Lembur'>('Semua');
  const [geoRadius, setGeoRadius] = useState('50');
  const [pphMode, setPphMode] = useState('TER PP 58/2023');

  if (route === 'pusat-persetujuan') {
    const visibleTasks = approvals.filter(
      (t) => approvalFilter === 'Semua' || t.category === approvalFilter
    );
    return (
      <div className="flex flex-col gap-6">
        <section className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="font-headline text-headline-lg text-light-on-surface">
              Pusat Persetujuan Lintas Entitas
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant mt-0.5">
              Tinjau pengajuan cuti, koreksi absensi GPS, dan lembur karyawan ({pendingCount} menunggu).
            </p>
          </div>
          <div className="flex items-center gap-1 p-1 bg-subtle-gray rounded-md">
            {(['Semua', 'Cuti', 'Koreksi', 'Lembur'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setApprovalFilter(tab)}
                className={`px-3 py-1.5 rounded text-label-md transition-colors whitespace-nowrap ${
                  approvalFilter === tab
                    ? 'bg-card-white text-light-on-surface shadow-sm'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </section>

        <section className="bg-card-white rounded-md border border-border-subtle shadow-sm divide-y divide-border-subtle">
          {visibleTasks.map((task) => (
            <div
              key={task.id}
              className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-title text-title-sm text-light-on-surface">
                    {task.title}
                  </span>
                  <span className="text-body-sm text-light-on-surface-variant">
                    • {task.entity}
                  </span>
                </div>
                <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
                  {task.detail}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {task.status === 'Menunggu' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => onRejectTask(task.id)}
                      className="px-3 py-1.5 rounded border border-border-subtle bg-card-white text-light-error hover:bg-light-error-container text-label-sm transition-colors"
                    >
                      Tolak
                    </button>
                    <button
                      type="button"
                      onClick={() => onApproveTask(task.id)}
                      className="px-3 py-1.5 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container text-label-sm transition-colors"
                    >
                      Setujui
                    </button>
                  </>
                ) : (
                  <span
                    className={`px-2.5 py-1 rounded-full text-label-sm ${
                      task.status === 'Disetujui'
                        ? 'bg-success-container text-on-success-container'
                        : 'bg-light-error-container text-light-on-error-container'
                    }`}
                  >
                    {task.status}
                  </span>
                )}
              </div>
            </div>
          ))}
        </section>
      </div>
    );
  }

  if (route === 'organisasi') {
    return (
      <div className="flex flex-col gap-6">
        <section>
          <h1 className="font-headline text-headline-lg text-light-on-surface">
            Struktur Entitas &amp; Organisasi
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant mt-0.5">
            Daftar entitas hukum, sektor usaha, dan distribusi tenaga kerja aktif.
          </p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {ORGANIZATIONS.map((org) => (
            <article
              key={org.id}
              className="bg-card-white rounded-md border border-border-subtle p-5 shadow-sm flex flex-col justify-between gap-4"
            >
              <div>
                <h2 className="font-title text-title-md text-light-on-surface">{org.name}</h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Sektor: {org.sector}
                </p>
              </div>
              <dl className="grid grid-cols-2 gap-3 text-body-sm border-t border-border-subtle pt-3">
                <div>
                  <dt className="text-light-on-surface-variant">Total Karyawan</dt>
                  <dd className="font-headline text-headline-md text-light-on-surface tabular-nums">
                    {org.totalEmployees.toLocaleString('id-ID')}
                  </dd>
                </div>
                <div>
                  <dt className="text-light-on-surface-variant">Estimasi Payroll</dt>
                  <dd className="font-title text-title-sm text-light-primary tabular-nums mt-1">
                    {formatIDR(org.monthlyPayroll)}
                  </dd>
                </div>
              </dl>
            </article>
          ))}
        </section>
      </div>
    );
  }

  if (route === 'kontrak-dokumen') {
    return (
      <div className="flex flex-col gap-6">
        <section>
          <h1 className="font-headline text-headline-lg text-light-on-surface">
            Kontrak &amp; Dokumen Kepegawaian
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant mt-0.5">
            Arsip SK Pengangkatan PKWTT, PKWT, dan kontrak mitra medis terverifikasi digital.
          </p>
        </section>

        <section className="bg-card-white rounded-md border border-border-subtle shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-subtle-gray border-b border-border-subtle">
                <tr>
                  <th className="px-4 py-3 text-light-on-surface-variant font-label text-label-md">
                    Karyawan
                  </th>
                  <th className="px-4 py-3 text-light-on-surface-variant font-label text-label-md">
                    Ringkasan Dokumen
                  </th>
                  <th className="px-4 py-3 text-light-on-surface-variant font-label text-label-md">
                    Berakhir
                  </th>
                  <th className="px-4 py-3 text-light-on-surface-variant font-label text-label-md text-right">
                    Profil
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {employees.map((emp) => (
                  <tr key={emp.id} className="hover:bg-canvas-gray">
                    <td className="px-4 py-3">
                      <p className="font-title text-title-sm text-light-on-surface">{emp.name}</p>
                      <p className="font-mono text-label-sm text-light-on-surface-variant">
                        {emp.nip}
                      </p>
                    </td>
                    <td className="px-4 py-3 text-body-sm text-light-on-surface">
                      {emp.contractSummary}
                    </td>
                    <td className="px-4 py-3 text-body-sm tabular-nums text-light-on-surface-variant whitespace-nowrap">
                      {emp.contractEndDate || 'Permanen'}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => onSelectEmployee(emp.id)}
                        className="px-2.5 py-1.5 rounded bg-subtle-gray hover:bg-light-primary hover:text-light-on-primary text-label-sm transition-colors"
                      >
                        Buka Detail
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    );
  }

  if (route === 'pengaturan') {
    return (
      <div className="flex flex-col gap-6">
        <section>
          <h1 className="font-headline text-headline-lg text-light-on-surface">
            Pengaturan Kebijakan HRIS &amp; Payroll
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant mt-0.5">
            Konfigurasi geofencing absensi, metode perhitungan PPh 21, dan integrasi perbankan.
          </p>
        </section>

        <section className="bg-card-white rounded-md border border-border-subtle p-6 shadow-sm max-w-2xl flex flex-col gap-5">
          <div>
            <label className="block font-label text-label-md text-light-on-surface mb-1.5">
              Radius Geofencing Absensi Default (Meter)
            </label>
            <input
              type="number"
              value={geoRadius}
              onChange={(e) => setGeoRadius(e.target.value)}
              className="w-full px-3 py-2 rounded bg-canvas-gray border border-border-subtle text-body-md tabular-nums focus:border-light-primary focus:outline-none"
            />
          </div>
          <div>
            <label className="block font-label text-label-md text-light-on-surface mb-1.5">
              Skema Pajak Penghasilan (PPh 21)
            </label>
            <select
              value={pphMode}
              onChange={(e) => setPphMode(e.target.value)}
              className="w-full px-3 py-2 rounded bg-canvas-gray border border-border-subtle text-body-md focus:border-light-primary focus:outline-none"
            >
              <option value="TER PP 58/2023">Tarif Efektif Rata-Rata (TER PP 58/2023)</option>
              <option value="Gross Up">Gross-Up Ditanggung Perusahaan</option>
            </select>
          </div>
          <div className="flex justify-end pt-2 border-t border-border-subtle">
            <button
              type="button"
              onClick={() =>
                onNotify(`Pengaturan disimpan: Radius ${geoRadius}m • ${pphMode}`)
              }
              className="px-4 py-2 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container text-label-lg"
            >
              Simpan Perubahan
            </button>
          </div>
        </section>
      </div>
    );
  }

  const MODULE_META: Record<
    string,
    { title: string; subtitle: string; summary: { label: string; value: string }[]; cta: string; target: NavRouteId }
  > = {
    'jadwal-shift': {
      title: 'Jadwal Shift & Pola Kerja',
      subtitle: 'Pengaturan shift reguler, shift malam operasional gudang, asrama, dan poli medis.',
      summary: [
        { label: 'Shift Reguler (08:00–17:00)', value: '812 karyawan' },
        { label: 'Shift Pagi / Asrama', value: '214 karyawan' },
        { label: 'Shift Siang & Malam Gudang', value: '186 karyawan' },
        { label: 'Jadwal Praktik Medis', value: '72 dokter/perawat' },
      ],
      cta: 'Lihat Absensi Hari Ini',
      target: 'absensi',
    },
    'cuti-izin': {
      title: 'Manajemen Cuti & Izin',
      subtitle: 'Saldo cuti tahunan, cuti sakit dengan surat dokter, dan persetujuan izin khusus.',
      summary: [
        { label: 'Sedang Cuti Hari Ini', value: '42 karyawan' },
        { label: 'Cuti Tahunan Aktif', value: '29 karyawan' },
        { label: 'Sakit & Izin Khusus', value: '13 karyawan' },
        { label: 'Menunggu Persetujuan', value: '8 pengajuan' },
      ],
      cta: 'Buka Pusat Persetujuan',
      target: 'pusat-persetujuan',
    },
    'tunjangan-potongan': {
      title: 'Tunjangan & Potongan',
      subtitle: 'Komponen tetap, uang makan/transportasi, BPJS Kesehatan, BPJS TK, dan pinjaman.',
      summary: [
        { label: 'Tunjangan Jabatan & Tetap', value: 'Rp 1.425.600.000' },
        { label: 'Uang Makan & Transportasi', value: 'Rp 512.400.000' },
        { label: 'Iuran BPJS TK & Kesehatan', value: 'Rp 285.600.000' },
        { label: 'Cicilan Pinjaman Karyawan', value: 'Rp 51.600.000' },
      ],
      cta: 'Buka Dasbor Payroll',
      target: 'payroll',
    },
    rekrutmen: {
      title: 'Rekrutmen & Onboarding',
      subtitle: 'Pelacakan kandidat aktif untuk posisi operasional, tenaga medis, dan staf keuangan.',
      summary: [
        { label: 'Lowongan Terbuka', value: '14 posisi' },
        { label: 'Kandidat Tahap Wawancara', value: '32 pelamar' },
        { label: 'Penawaran Kerja (Offering)', value: '6 kandidat' },
        { label: 'Onboarding Bulan Ini', value: '38 karyawan' },
      ],
      cta: 'Buka Direktori Karyawan',
      target: 'karyawan',
    },
    kinerja: {
      title: 'Evaluasi Kinerja & KPI',
      subtitle: 'Penilaian KPI Semester II 2026 lintas departemen dan unit cabang.',
      summary: [
        { label: 'Rata-Rata Skor KPI', value: '90,4 / 100' },
        { label: 'Evaluasi Selesai', value: '1.142 / 1.246' },
        { label: 'Predikat Sangat Baik', value: '348 karyawan' },
        { label: 'Batas Akhir Penilaian', value: '20/12/2026' },
      ],
      cta: 'Lihat Detail Karyawan',
      target: 'karyawan',
    },
    pelatihan: {
      title: 'Pelatihan & Sertifikasi',
      subtitle: 'Program peningkatan kompetensi K3, kepatuhan pajak PPh 21, dan akreditasi medis.',
      summary: [
        { label: 'Kelas Berjalan', value: '7 program' },
        { label: 'Peserta Terdaftar', value: '218 karyawan' },
        { label: 'Sertifikasi K3 Aktif', value: '94% unit gudang' },
        { label: 'Jam Pelatihan Kuartal IV', value: '1.840 jam' },
      ],
      cta: 'Kembali ke Ringkasan',
      target: 'ringkasan',
    },
    'manajemen-aset': {
      title: 'Manajemen Aset Perusahaan',
      subtitle: 'Inventaris laptop kerja, perangkat absensi QR unit, kendaraan operasional, dan seragam.',
      summary: [
        { label: 'Laptop & Perangkat Kerja', value: '412 unit' },
        { label: 'Tablet Absensi QR Cabang', value: '28 unit' },
        { label: 'Kendaraan Operasional', value: '36 unit' },
        { label: 'Perlu Serah Terima', value: '4 aset' },
      ],
      cta: 'Buka Direktori Karyawan',
      target: 'karyawan',
    },
    'portal-karyawan': {
      title: 'Portal Layanan Mandiri Karyawan',
      subtitle: 'Akses slip gaji digital, pengajuan cuti, dan pembaruan data pribadi oleh karyawan.',
      summary: [
        { label: 'Pengguna Aktif Portal', value: '1.210 akun' },
        { label: 'Unduhan Slip Gaji Nov', value: '98,2%' },
        { label: 'Pengajuan via Mobile', value: '87% tiket' },
        { label: 'Status Layanan', value: 'Aktif 24/7' },
      ],
      cta: 'Buka Dasbor Payroll',
      target: 'payroll',
    },
    laporan: {
      title: 'Laporan & Analitik SDM',
      subtitle: 'Ekspor rekapitulasi absensi, beban gaji per cost center, dan laporan kepatuhan BPJS.',
      summary: [
        { label: 'Tingkat Kehadiran 6 Bulan', value: '90,6%' },
        { label: 'Pertumbuhan SDM YoY', value: '+10,7%' },
        { label: 'Rasio Biaya Lembur', value: '4,4% dari bruto' },
        { label: 'Kepatuhan BPJS & PPh 21', value: '100% tervalidasi' },
      ],
      cta: 'Ekspor dari Payroll',
      target: 'payroll',
    },
  };

  const info = MODULE_META[route] || MODULE_META['laporan'];

  return (
    <div className="flex flex-col gap-6">
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface">{info.title}</h1>
          <p className="font-body text-body-md text-light-on-surface-variant mt-0.5">
            {info.subtitle}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate(info.target)}
          className="px-4 py-2 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container text-label-lg whitespace-nowrap self-start md:self-auto"
        >
          {info.cta}
        </button>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {info.summary.map((item) => (
          <article
            key={item.label}
            className="bg-card-white rounded-md border border-border-subtle p-5 shadow-sm flex flex-col gap-1.5"
          >
            <span className="font-title text-title-sm text-light-on-surface-variant">
              {item.label}
            </span>
            <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
              {item.value}
            </span>
          </article>
        ))}
      </section>
    </div>
  );
};
