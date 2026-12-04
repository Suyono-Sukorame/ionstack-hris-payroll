import React, { useState } from 'react';
import { CheckCircle2, FileSpreadsheet, Lock } from 'lucide-react';
import { formatIDR } from '../data/hrisData';
import { Employee } from '../types';

interface PayrollDashboardViewProps {
  employees: Employee[];
  payrollLocked: boolean;
  onLockPayroll: () => void;
  onExportBankTransfer: () => void;
  onOpenPayslip: (employee: Employee) => void;
}

export const PayrollDashboardView: React.FC<PayrollDashboardViewProps> = ({
  employees,
  payrollLocked,
  onLockPayroll,
  onExportBankTransfer,
  onOpenPayslip,
}) => {
  const [confirmLockOpen, setConfirmLockOpen] = useState(false);

  return (
    <div className="flex flex-col gap-6">
      {/* Page Header */}
      <section className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="font-headline text-headline-lg text-light-on-surface">
              Penggajian &amp; Payroll
            </h1>
            {payrollLocked ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-success" />
                <span>Disetujui &amp; Terkunci</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-warning" />
                <span>Menunggu Persetujuan Keuangan</span>
              </span>
            )}
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant mt-0.5">
            Periode: Desember 2026 (26/11/2026 – 25/12/2026) • Kebijakan Multi-Entitas (PPh 21 TER &amp; BPJS)
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onExportBankTransfer}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded bg-card-white text-light-on-surface border border-border-subtle hover:bg-subtle-gray font-label text-label-lg whitespace-nowrap transition-colors duration-150"
          >
            <FileSpreadsheet className="w-4 h-4" aria-hidden="true" />
            <span>Ekspor Transfer Bank</span>
          </button>
          <button
            type="button"
            disabled={payrollLocked}
            onClick={() => setConfirmLockOpen(true)}
            className={`inline-flex items-center justify-center gap-2 px-4 py-2 rounded shadow-sm font-label text-label-lg whitespace-nowrap transition-colors duration-150 ${
              payrollLocked
                ? 'bg-success-container text-on-success-container cursor-default'
                : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
            }`}
          >
            {payrollLocked ? (
              <>
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>Payroll Terkunci</span>
              </>
            ) : (
              <>
                <Lock className="w-4 h-4" aria-hidden="true" />
                <span>Setujui &amp; Kunci Payroll</span>
              </>
            )}
          </button>
        </div>
      </section>

      {/* Payroll KPI Summary */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
        <article className="bg-card-white rounded-md border border-border-subtle p-5 shadow-sm flex flex-col justify-between gap-2">
          <span className="font-title text-title-sm text-light-on-surface-variant">
            Total Pendapatan Bruto
          </span>
          <p className="font-headline text-headline-md text-light-on-surface tabular-nums">
            Rp 9.184.200.000
          </p>
          <span className="font-body text-body-sm text-light-on-surface-variant">
            Gaji Pokok, Tunjangan, Lembur
          </span>
        </article>
        <article className="bg-card-white rounded-md border border-border-subtle p-5 shadow-sm flex flex-col justify-between gap-2">
          <span className="font-title text-title-sm text-light-on-surface-variant">
            Total Potongan
          </span>
          <p className="font-headline text-headline-md text-light-error tabular-nums">
            Rp 721.700.000
          </p>
          <span className="font-body text-body-sm text-light-on-surface-variant">
            BPJS Kes, BPJS TK, PPh 21, Pinjaman
          </span>
        </article>
        <article className="bg-card-white rounded-md border border-border-subtle p-5 shadow-sm flex flex-col justify-between gap-2">
          <span className="font-title text-title-sm text-light-on-surface-variant">
            Total Take-Home Pay (THP)
          </span>
          <p className="font-headline text-headline-md text-light-primary tabular-nums">
            Rp 8.462.500.000
          </p>
          <span className="font-body text-body-sm text-success">
            {payrollLocked
              ? 'Terkunci • Siap disbursement 25/12/2026'
              : 'Siap ditransfer tgl 25/12/2026'}
          </span>
        </article>
        <article className="bg-card-white rounded-md border border-border-subtle p-5 shadow-sm flex flex-col justify-between gap-2">
          <span className="font-title text-title-sm text-light-on-surface-variant">
            Karyawan Terhitung
          </span>
          <p className="font-headline text-headline-md text-light-on-surface tabular-nums">
            1.246 / 1.246
          </p>
          <span className="font-body text-body-sm text-light-on-surface-variant">
            Bulanan, Harian, &amp; Proyek
          </span>
        </article>
      </section>

      {/* Income vs Deduction Breakdown */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
        <article className="bg-card-white rounded-md border border-border-subtle p-5 shadow-sm flex flex-col gap-3">
          <h2 className="font-title text-title-md text-light-on-surface pb-2 border-b border-border-subtle">
            Rincian Komponen Pendapatan
          </h2>
          <div className="flex justify-between text-body-md">
            <span className="text-light-on-surface-variant">Gaji Pokok (1.246 karyawan)</span>
            <span className="font-medium tabular-nums">Rp 6.840.000.000</span>
          </div>
          <div className="flex justify-between text-body-md">
            <span className="text-light-on-surface-variant">Tunjangan Jabatan &amp; Kehadiran</span>
            <span className="font-medium tabular-nums">Rp 1.425.600.000</span>
          </div>
          <div className="flex justify-between text-body-md">
            <span className="text-light-on-surface-variant">Uang Makan &amp; Transportasi</span>
            <span className="font-medium tabular-nums">Rp 512.400.000</span>
          </div>
          <div className="flex justify-between text-body-md">
            <span className="text-light-on-surface-variant">Lembur &amp; Insentif Kinerja</span>
            <span className="font-medium tabular-nums">Rp 406.200.000</span>
          </div>
        </article>

        <article className="bg-card-white rounded-md border border-border-subtle p-5 shadow-sm flex flex-col gap-3">
          <h2 className="font-title text-title-md text-light-on-surface pb-2 border-b border-border-subtle">
            Rincian Komponen Potongan
          </h2>
          <div className="flex justify-between text-body-md">
            <span className="text-light-on-surface-variant">
              PPh 21 (Tarif Efektif Rata-Rata)
            </span>
            <span className="font-medium text-light-error tabular-nums">Rp 384.500.000</span>
          </div>
          <div className="flex justify-between text-body-md">
            <span className="text-light-on-surface-variant">BPJS Kesehatan (1% Karyawan)</span>
            <span className="font-medium text-light-error tabular-nums">Rp 89.200.000</span>
          </div>
          <div className="flex justify-between text-body-md">
            <span className="text-light-on-surface-variant">
              BPJS Ketenagakerjaan (JHT 2% + JP 1%)
            </span>
            <span className="font-medium text-light-error tabular-nums">Rp 196.400.000</span>
          </div>
          <div className="flex justify-between text-body-md">
            <span className="text-light-on-surface-variant">
              Cicilan Pinjaman, Kasbon &amp; Alpa
            </span>
            <span className="font-medium text-light-error tabular-nums">Rp 51.600.000</span>
          </div>
        </article>
      </section>

      {/* Payroll Employee List */}
      <section className="bg-card-white rounded-md border border-border-subtle shadow-sm overflow-hidden">
        <div className="p-4 border-b border-border-subtle flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-title text-title-md text-light-on-surface">
            Daftar Perhitungan Gaji Karyawan
          </h2>
          <span className="font-body text-body-sm text-light-on-surface-variant">
            Menampilkan rincian per karyawan (IDR)
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-subtle-gray border-b border-border-subtle">
              <tr>
                <th scope="col" className="px-4 py-3 text-light-on-surface-variant font-label text-label-md">
                  Karyawan
                </th>
                <th scope="col" className="px-4 py-3 text-light-on-surface-variant font-label text-label-md text-right">
                  Gaji Pokok
                </th>
                <th scope="col" className="px-4 py-3 text-light-on-surface-variant font-label text-label-md text-right">
                  Tunjangan &amp; Lembur
                </th>
                <th scope="col" className="px-4 py-3 text-light-on-surface-variant font-label text-label-md text-right">
                  Potongan (BPJS &amp; PPh 21)
                </th>
                <th scope="col" className="px-4 py-3 text-light-on-surface-variant font-label text-label-md text-right">
                  Take-Home Pay
                </th>
                <th scope="col" className="px-4 py-3 text-light-on-surface-variant font-label text-label-md text-right">
                  Slip Gaji
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {employees.slice(0, 6).map((emp) => {
                const thp = emp.baseSalary + emp.allowances - emp.deductions;
                return (
                  <tr key={emp.id} className="hover:bg-canvas-gray transition-colors">
                    <td className="px-4 py-3">
                      <p className="font-title text-title-sm text-light-on-surface">{emp.name}</p>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {emp.entity} • {emp.branch}
                      </p>
                    </td>
                    <td className="px-4 py-3 text-right font-body text-body-md tabular-nums">
                      {formatIDR(emp.baseSalary)}
                    </td>
                    <td className="px-4 py-3 text-right font-body text-body-md tabular-nums">
                      {formatIDR(emp.allowances)}
                    </td>
                    <td className="px-4 py-3 text-right font-body text-body-md text-light-error tabular-nums">
                      -{formatIDR(emp.deductions)}
                    </td>
                    <td className="px-4 py-3 text-right font-title text-title-sm text-light-primary tabular-nums">
                      {formatIDR(thp)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => onOpenPayslip(emp)}
                        className="px-2.5 py-1.5 rounded bg-subtle-gray hover:bg-light-primary hover:text-light-on-primary text-label-sm transition-colors whitespace-nowrap"
                      >
                        Lihat Slip
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Confirmation Modal for Locking Payroll */}
      {confirmLockOpen && (
        <div className="fixed inset-0 z-50 bg-light-scrim/40 flex items-center justify-center p-4">
          <div className="bg-card-white rounded-md border border-border-subtle shadow-xl max-w-md w-full p-6 flex flex-col gap-4">
            <h3 className="font-headline text-headline-md text-light-on-surface">
              Konfirmasi Kunci Payroll Desember 2026
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Setelah dikunci, seluruh perhitungan gaji bruto (Rp 9.184.200.000), potongan PPh 21
              TER, dan BPJS untuk 1.246 karyawan akan difinalisasi untuk pencairan tanggal 25/12/2026.
            </p>
            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setConfirmLockOpen(false)}
                className="px-4 py-2 rounded border border-border-subtle bg-card-white text-light-on-surface hover:bg-subtle-gray text-label-lg"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  onLockPayroll();
                  setConfirmLockOpen(false);
                }}
                className="px-4 py-2 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container text-label-lg"
              >
                Ya, Setujui &amp; Kunci
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
