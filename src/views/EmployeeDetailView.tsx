import React, { useState } from 'react';
import { Hash, Mail, Phone } from 'lucide-react';
import { Avatar } from '../components/Avatar';
import { formatIDR } from '../data/hrisData';
import { Employee } from '../types';

interface EmployeeDetailViewProps {
  employee: Employee;
}

type DetailTabId = 'pribadi' | 'pekerjaan' | 'gaji' | 'dokumen' | 'absensi' | 'kinerja';

export const EmployeeDetailView: React.FC<EmployeeDetailViewProps> = ({ employee }) => {
  const [activeTab, setActiveTab] = useState<DetailTabId>('pribadi');

  const takeHomePay = employee.baseSalary + employee.allowances - employee.deductions;

  const tabs: { id: DetailTabId; label: string }[] = [
    { id: 'pribadi', label: 'Informasi Pribadi & Keluarga' },
    { id: 'pekerjaan', label: 'Organisasi & Jabatan' },
    { id: 'gaji', label: 'Gaji, Pajak & BPJS' },
    { id: 'dokumen', label: 'Kontrak & Dokumen' },
    { id: 'absensi', label: 'Riwayat Absensi & Cuti' },
    { id: 'kinerja', label: 'Evaluasi Kinerja' },
  ];

  const badgeTone =
    employee.status === 'Aktif'
      ? 'bg-success-container text-on-success-container'
      : employee.status === 'Cuti'
        ? 'bg-info-container text-on-info-container'
        : 'bg-warning-container text-on-warning-container';

  const dotTone =
    employee.status === 'Aktif'
      ? 'bg-success'
      : employee.status === 'Cuti'
        ? 'bg-info'
        : 'bg-warning';

  return (
    <div className="flex flex-col gap-6">
      {/* Employee Summary Banner Card */}
      <section className="bg-card-white rounded-md border border-border-subtle p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
          <Avatar
            src={employee.avatarUrl}
            name={employee.name}
            initials={employee.initials}
            tone={employee.initialsTone}
            size="lg"
            className="border-2 border-light-primary/20"
          />
          <div className="flex flex-col gap-1.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="font-headline text-headline-lg text-light-on-surface">
                {employee.name}
              </h1>
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-label text-label-sm ${badgeTone}`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${dotTone}`} />
                <span>
                  {employee.status} • {employee.workType === 'Tetap' ? 'Karyawan Tetap' : employee.workTypeLabel}
                </span>
              </span>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {employee.position} • {employee.entity} ({employee.branch})
            </p>
            <div className="flex flex-wrap items-center gap-4 text-body-sm text-light-on-surface-variant mt-1">
              <span className="inline-flex items-center gap-1.5 font-mono text-mono-md text-light-on-surface">
                <Hash className="w-3.5 h-3.5 text-light-primary" aria-hidden="true" />
                {employee.nip}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-light-on-surface-variant" aria-hidden="true" />
                {employee.email}
              </span>
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Phone className="w-3.5 h-3.5 text-light-on-surface-variant" aria-hidden="true" />
                {employee.phone}
              </span>
            </div>
          </div>
        </div>
        <div className="flex flex-col sm:items-end gap-1 border-t md:border-t-0 pt-4 md:pt-0 border-border-subtle">
          <span className="font-label text-label-sm text-light-on-surface-variant">
            Gaji Bersih (Take-Home Pay)
          </span>
          <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
            {formatIDR(takeHomePay)}
          </span>
          <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
            Bergabung sejak {employee.joinDate}
          </span>
        </div>
      </section>

      {/* Tabbed Profile Sections */}
      <section className="bg-card-white rounded-md border border-border-subtle shadow-sm">
        <div
          role="tablist"
          aria-label="Bagian profil karyawan"
          className="flex items-center gap-6 px-6 pt-4 border-b border-border-subtle overflow-x-auto"
        >
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`pb-3 border-b-2 font-label text-label-lg whitespace-nowrap transition-colors duration-150 ${
                  active
                    ? 'border-light-primary text-light-primary'
                    : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Panel 1: Pribadi & Keluarga */}
        {activeTab === 'pribadi' && (
          <div role="tabpanel" className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="flex flex-col gap-4">
              <h2 className="font-title text-title-md text-light-on-surface pb-2 border-b border-border-subtle">
                Identitas &amp; Data Pribadi
              </h2>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-body-md">
                <div>
                  <dt className="text-label-md text-light-on-surface-variant">NIK (KTP)</dt>
                  <dd className="font-mono text-mono-md text-light-on-surface mt-0.5 tabular-nums">
                    {employee.nik}
                  </dd>
                </div>
                <div>
                  <dt className="text-label-md text-light-on-surface-variant">
                    Tempat, Tanggal Lahir
                  </dt>
                  <dd className="text-light-on-surface mt-0.5 tabular-nums">
                    {employee.birthPlaceDate}
                  </dd>
                </div>
                <div>
                  <dt className="text-label-md text-light-on-surface-variant">Status Pernikahan</dt>
                  <dd className="text-light-on-surface mt-0.5">{employee.maritalStatus}</dd>
                </div>
                <div>
                  <dt className="text-label-md text-light-on-surface-variant">
                    Pendidikan Terakhir
                  </dt>
                  <dd className="text-light-on-surface mt-0.5">{employee.education}</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-label-md text-light-on-surface-variant">Alamat Domisili</dt>
                  <dd className="text-light-on-surface mt-0.5">{employee.address}</dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-col gap-4">
              <h2 className="font-title text-title-md text-light-on-surface pb-2 border-b border-border-subtle">
                Kontak Darurat &amp; Keluarga
              </h2>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-body-md">
                <div>
                  <dt className="text-label-md text-light-on-surface-variant">Nama Pasangan</dt>
                  <dd className="text-light-on-surface mt-0.5">{employee.spouseName}</dd>
                </div>
                <div>
                  <dt className="text-label-md text-light-on-surface-variant">
                    Nomor Telepon Darurat
                  </dt>
                  <dd className="text-light-on-surface mt-0.5 tabular-nums">
                    {employee.emergencyPhone}
                  </dd>
                </div>
                <div>
                  <dt className="text-label-md text-light-on-surface-variant">Jumlah Tanggungan</dt>
                  <dd className="text-light-on-surface mt-0.5">{employee.dependents}</dd>
                </div>
                <div>
                  <dt className="text-label-md text-light-on-surface-variant">Atasan Langsung</dt>
                  <dd className="text-light-on-surface mt-0.5">{employee.supervisor}</dd>
                </div>
              </dl>
            </div>
          </div>
        )}

        {/* Panel 2: Organisasi */}
        {activeTab === 'pekerjaan' && (
          <div role="tabpanel" className="p-6">
            <h2 className="font-title text-title-md text-light-on-surface pb-2 border-b border-border-subtle mb-4">
              Penempatan Organisasi &amp; Pusat Biaya
            </h2>
            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-body-md">
              <div>
                <dt className="text-label-md text-light-on-surface-variant">Entitas Legal</dt>
                <dd className="mt-0.5 text-light-on-surface">{employee.legalEntity}</dd>
              </div>
              <div>
                <dt className="text-label-md text-light-on-surface-variant">Cabang / Lokasi Kerja</dt>
                <dd className="mt-0.5 text-light-on-surface">{employee.workLocation}</dd>
              </div>
              <div>
                <dt className="text-label-md text-light-on-surface-variant">
                  Pusat Biaya (Cost Center)
                </dt>
                <dd className="mt-0.5 font-mono text-mono-md text-light-on-surface">
                  {employee.costCenter}
                </dd>
              </div>
              <div>
                <dt className="text-label-md text-light-on-surface-variant">Tipe Kepegawaian</dt>
                <dd className="mt-0.5 text-light-on-surface">{employee.workTypeLabel}</dd>
              </div>
              <div>
                <dt className="text-label-md text-light-on-surface-variant">Jadwal Kerja</dt>
                <dd className="mt-0.5 text-light-on-surface">{employee.schedule}</dd>
              </div>
              <div>
                <dt className="text-label-md text-light-on-surface-variant">Sisa Cuti Tahunan</dt>
                <dd className="mt-0.5 text-light-primary font-medium tabular-nums">
                  {employee.remainingLeave} Hari Kerja
                </dd>
              </div>
            </dl>
          </div>
        )}

        {/* Panel 3: Gaji, Pajak & BPJS */}
        {activeTab === 'gaji' && (
          <div role="tabpanel" className="p-6">
            <h2 className="font-title text-title-md text-light-on-surface pb-2 border-b border-border-subtle mb-4">
              Kompensasi, Rekening Bank &amp; Kepatuhan Pajak
            </h2>
            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-body-md">
              <div>
                <dt className="text-label-md text-light-on-surface-variant">Gaji Pokok</dt>
                <dd className="mt-0.5 font-medium tabular-nums">{formatIDR(employee.baseSalary)}</dd>
              </div>
              <div>
                <dt className="text-label-md text-light-on-surface-variant">
                  Tunjangan Jabatan &amp; Tetap
                </dt>
                <dd className="mt-0.5 font-medium tabular-nums">{formatIDR(employee.allowances)}</dd>
              </div>
              <div>
                <dt className="text-label-md text-light-on-surface-variant">Rekening Payroll</dt>
                <dd className="mt-0.5 font-mono text-mono-md">{employee.bankAccount}</dd>
              </div>
              <div>
                <dt className="text-label-md text-light-on-surface-variant">NPWP (Status PTKP)</dt>
                <dd className="mt-0.5 font-mono text-mono-md">{employee.npwp}</dd>
              </div>
              <div>
                <dt className="text-label-md text-light-on-surface-variant">BPJS Kesehatan</dt>
                <dd className="mt-0.5 font-mono text-mono-md">{employee.bpjsKesehatan}</dd>
              </div>
              <div>
                <dt className="text-label-md text-light-on-surface-variant">BPJS Ketenagakerjaan</dt>
                <dd className="mt-0.5 font-mono text-mono-md">{employee.bpjsKetenagakerjaan}</dd>
              </div>
            </dl>
          </div>
        )}

        {/* Panel 4: Dokumen */}
        {activeTab === 'dokumen' && (
          <div role="tabpanel" className="p-6">
            <h2 className="font-title text-title-md text-light-on-surface pb-2 border-b border-border-subtle mb-4">
              Kontrak Kerja &amp; Sertifikat
            </h2>
            <p className="text-body-md text-light-on-surface-variant">{employee.contractSummary}</p>
          </div>
        )}

        {/* Panel 5: Absensi */}
        {activeTab === 'absensi' && (
          <div role="tabpanel" className="p-6">
            <h2 className="font-title text-title-md text-light-on-surface pb-2 border-b border-border-subtle mb-4">
              Ringkasan Absensi Bulan Desember 2026
            </h2>
            <p className="text-body-md text-light-on-surface-variant tabular-nums">
              Hadir: {employee.attendanceThisMonth.present} hari • Terlambat:{' '}
              {employee.attendanceThisMonth.late} kali • Sisa Cuti Tahunan: {employee.remainingLeave}{' '}
              hari.
            </p>
          </div>
        )}

        {/* Panel 6: Kinerja */}
        {activeTab === 'kinerja' && (
          <div role="tabpanel" className="p-6">
            <h2 className="font-title text-title-md text-light-on-surface pb-2 border-b border-border-subtle mb-4">
              Penilaian Kinerja Semester II 2026
            </h2>
            <p className="text-body-md text-light-on-surface-variant tabular-nums">
              Skor KPI Gabungan: {employee.kpiScore} ({employee.kpiRating}) • Dinilai oleh{' '}
              {employee.kpiEvaluator}.
            </p>
          </div>
        )}
      </section>
    </div>
  );
};
