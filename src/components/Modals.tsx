import React, { useState } from 'react';
import { Printer, X } from 'lucide-react';
import { ORGANIZATIONS, formatIDR } from '../data/hrisData';
import { AttendanceLog, Employee, WorkType } from '../types';

interface AddEmployeeModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (employee: Employee) => void;
  nextIndex: number;
}

export const AddEmployeeModal: React.FC<AddEmployeeModalProps> = ({
  open,
  onClose,
  onSave,
  nextIndex,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [entity, setEntity] = useState(ORGANIZATIONS[0].name);
  const [branch, setBranch] = useState('Cabang Makassar');
  const [department, setDepartment] = useState('Operasional');
  const [deptKey, setDeptKey] = useState<Employee['deptFilterKey']>('Operasional');
  const [position, setPosition] = useState('');
  const [workType, setWorkType] = useState<WorkType>('Tetap');
  const [baseSalary, setBaseSalary] = useState('7500000');

  if (!open) return null;

  const workTypeLabels: Record<WorkType, string> = {
    Tetap: 'Tetap (PKWTT)',
    PKWT: 'PKWT (Kontrak)',
    Harian: 'Pekerja Harian',
    Medis: 'Tenaga Medis',
    Pendidik: 'Tenaga Pendidik',
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !position.trim()) return;
    const cleanName = name.trim();
    const parts = cleanName.split(/\s+/);
    const initials = (
      (parts[0]?.[0] || 'K') + (parts[1]?.[0] || parts[0]?.[1] || 'R')
    ).toUpperCase();
    const salaryNum = Number(baseSalary) || 6500000;

    const newEmployee: Employee = {
      id: `emp-${Date.now()}`,
      nip: `ION-2026-0${620 + nextIndex}`,
      name: cleanName,
      email: email.trim() || `${cleanName.toLowerCase().replace(/[^a-z0-9]/g, '.')}@ionstack.id`,
      phone: '+62 812-4400-1122',
      initials,
      initialsTone: 'success',
      entity,
      branch,
      department,
      deptFilterKey: deptKey,
      position: position.trim(),
      workType,
      workTypeLabel: workTypeLabels[workType],
      status: 'Aktif',
      joinDate: '04/12/2026',
      nik: '7371010412960001',
      birthPlaceDate: 'Makassar, 04/12/1996',
      maritalStatus: 'Belum Menikah (TK/0)',
      education: 'S1',
      address: `${branch}, Indonesia`,
      spouseName: '-',
      emergencyPhone: '+62 811-4400-9911',
      dependents: '0',
      supervisor: 'Nadia Kusuma (Direktur HRD)',
      legalEntity: entity,
      workLocation: `${branch} (WITA)`,
      costCenter: 'CC-OPS-NEW-01',
      schedule: 'Kantor Reguler (08:00 – 17:00 WITA)',
      remainingLeave: 12,
      baseSalary: salaryNum,
      allowances: Math.round(salaryNum * 0.25),
      deductions: Math.round(salaryNum * 0.08),
      bankAccount: 'Bank Mandiri • 1520099112233',
      npwp: '88.120.445.1-805.000 (TK/0)',
      bpjsKesehatan: '0001850221100 (Aktif)',
      bpjsKetenagakerjaan: '26010099211 (JHT, JKK, JKM)',
      contractSummary: `SK Penempatan ${workTypeLabels[workType]} per 04/12/2026 • Terverifikasi Digital.`,
      attendanceThisMonth: { present: 1, late: 0 },
      kpiScore: '85,0 / 100',
      kpiRating: 'Baik',
      kpiEvaluator: 'Nadia Kusuma',
    };

    onSave(newEmployee);
    setName('');
    setEmail('');
    setPosition('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-light-scrim/40 flex items-center justify-center p-4">
      <div className="bg-card-white rounded-md border border-border-subtle shadow-xl max-w-lg w-full overflow-hidden">
        <div className="px-6 py-4 border-b border-border-subtle flex items-center justify-between">
          <h2 className="font-headline text-headline-md text-light-on-surface">
            Tambah Karyawan Baru
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded text-light-on-surface-variant hover:bg-subtle-gray"
            aria-label="Tutup"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block font-label text-label-md text-light-on-surface mb-1">
                Nama Lengkap &amp; Gelar
              </label>
              <input
                required
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Contoh: Andi Firmansyah, S.E."
                className="w-full px-3 py-2 rounded bg-canvas-gray border border-border-subtle text-body-md focus:border-light-primary focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-label text-label-md text-light-on-surface mb-1">
                Email Kerja
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@perusahaan.co.id"
                className="w-full px-3 py-2 rounded bg-canvas-gray border border-border-subtle text-body-md focus:border-light-primary focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-label text-label-md text-light-on-surface mb-1">
                Jabatan
              </label>
              <input
                required
                type="text"
                value={position}
                onChange={(e) => setPosition(e.target.value)}
                placeholder="Contoh: Staf Keuangan"
                className="w-full px-3 py-2 rounded bg-canvas-gray border border-border-subtle text-body-md focus:border-light-primary focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-label text-label-md text-light-on-surface mb-1">
                Entitas
              </label>
              <select
                value={entity}
                onChange={(e) => setEntity(e.target.value)}
                className="w-full px-3 py-2 rounded bg-canvas-gray border border-border-subtle text-body-md focus:border-light-primary focus:outline-none"
              >
                {ORGANIZATIONS.map((o) => (
                  <option key={o.id} value={o.name}>
                    {o.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-label text-label-md text-light-on-surface mb-1">
                Cabang / Unit
              </label>
              <input
                type="text"
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                className="w-full px-3 py-2 rounded bg-canvas-gray border border-border-subtle text-body-md focus:border-light-primary focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-label text-label-md text-light-on-surface mb-1">
                Departemen
              </label>
              <select
                value={deptKey}
                onChange={(e) => {
                  const val = e.target.value as Employee['deptFilterKey'];
                  setDeptKey(val);
                  setDepartment(val);
                }}
                className="w-full px-3 py-2 rounded bg-canvas-gray border border-border-subtle text-body-md focus:border-light-primary focus:outline-none"
              >
                <option value="Operasional">Operasional</option>
                <option value="Keuangan">Keuangan</option>
                <option value="Teknologi">Teknologi</option>
                <option value="Medis">Medis &amp; Perawat</option>
                <option value="Pendidikan">Pendidikan &amp; Ustadz</option>
              </select>
            </div>
            <div>
              <label className="block font-label text-label-md text-light-on-surface mb-1">
                Tipe Kerja
              </label>
              <select
                value={workType}
                onChange={(e) => setWorkType(e.target.value as WorkType)}
                className="w-full px-3 py-2 rounded bg-canvas-gray border border-border-subtle text-body-md focus:border-light-primary focus:outline-none"
              >
                <option value="Tetap">Tetap (PKWTT)</option>
                <option value="PKWT">PKWT (Kontrak)</option>
                <option value="Harian">Pekerja Harian</option>
                <option value="Medis">Tenaga Medis</option>
                <option value="Pendidik">Tenaga Pendidik</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="block font-label text-label-md text-light-on-surface mb-1">
                Gaji Pokok (IDR)
              </label>
              <input
                type="number"
                value={baseSalary}
                onChange={(e) => setBaseSalary(e.target.value)}
                className="w-full px-3 py-2 rounded bg-canvas-gray border border-border-subtle text-body-md tabular-nums focus:border-light-primary focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-border-subtle">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded border border-border-subtle bg-card-white text-light-on-surface hover:bg-subtle-gray text-label-lg"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container text-label-lg"
            >
              Simpan Karyawan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

interface EditEmployeeModalProps {
  employee: Employee | null;
  open: boolean;
  onClose: () => void;
  onUpdate: (updated: Employee) => void;
}

export const EditEmployeeModal: React.FC<EditEmployeeModalProps> = ({
  employee,
  open,
  onClose,
  onUpdate,
}) => {
  const [name, setName] = useState(employee?.name || '');
  const [position, setPosition] = useState(employee?.position || '');
  const [phone, setPhone] = useState(employee?.phone || '');
  const [status, setStatus] = useState<Employee['status']>(employee?.status || 'Aktif');
  const [baseSalary, setBaseSalary] = useState(String(employee?.baseSalary || 0));

  React.useEffect(() => {
    if (employee) {
      setName(employee.name);
      setPosition(employee.position);
      setPhone(employee.phone);
      setStatus(employee.status);
      setBaseSalary(String(employee.baseSalary));
    }
  }, [employee]);

  if (!open || !employee) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate({
      ...employee,
      name: name.trim() || employee.name,
      position: position.trim() || employee.position,
      phone: phone.trim() || employee.phone,
      status,
      baseSalary: Number(baseSalary) || employee.baseSalary,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-light-scrim/40 flex items-center justify-center p-4">
      <div className="bg-card-white rounded-md border border-border-subtle shadow-xl max-w-md w-full overflow-hidden">
        <div className="px-6 py-4 border-b border-border-subtle flex items-center justify-between">
          <h2 className="font-headline text-headline-md text-light-on-surface">
            Edit Profil Karyawan
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded text-light-on-surface-variant hover:bg-subtle-gray"
            aria-label="Tutup"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
          <div>
            <label className="block font-label text-label-md text-light-on-surface mb-1">
              Nama Lengkap
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 rounded bg-canvas-gray border border-border-subtle text-body-md focus:border-light-primary focus:outline-none"
            />
          </div>
          <div>
            <label className="block font-label text-label-md text-light-on-surface mb-1">
              Jabatan
            </label>
            <input
              type="text"
              value={position}
              onChange={(e) => setPosition(e.target.value)}
              className="w-full px-3 py-2 rounded bg-canvas-gray border border-border-subtle text-body-md focus:border-light-primary focus:outline-none"
            />
          </div>
          <div>
            <label className="block font-label text-label-md text-light-on-surface mb-1">
              Nomor Telepon
            </label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-3 py-2 rounded bg-canvas-gray border border-border-subtle text-body-md tabular-nums focus:border-light-primary focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-label text-label-md text-light-on-surface mb-1">
                Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as Employee['status'])}
                className="w-full px-3 py-2 rounded bg-canvas-gray border border-border-subtle text-body-md focus:border-light-primary focus:outline-none"
              >
                <option value="Aktif">Aktif</option>
                <option value="Masa Percobaan">Masa Percobaan</option>
                <option value="Cuti">Cuti</option>
                <option value="Segera Habis">Segera Habis</option>
              </select>
            </div>
            <div>
              <label className="block font-label text-label-md text-light-on-surface mb-1">
                Gaji Pokok (IDR)
              </label>
              <input
                type="number"
                value={baseSalary}
                onChange={(e) => setBaseSalary(e.target.value)}
                className="w-full px-3 py-2 rounded bg-canvas-gray border border-border-subtle text-body-md tabular-nums focus:border-light-primary focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-border-subtle">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded border border-border-subtle bg-card-white text-light-on-surface hover:bg-subtle-gray text-label-lg"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container text-label-lg"
            >
              Simpan Perubahan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

interface AttendanceCorrectionModalProps {
  open: boolean;
  onClose: () => void;
  employees: Employee[];
  onSubmitCorrection: (log: AttendanceLog) => void;
}

export const AttendanceCorrectionModal: React.FC<AttendanceCorrectionModalProps> = ({
  open,
  onClose,
  employees,
  onSubmitCorrection,
}) => {
  const [selectedEmpId, setSelectedEmpId] = useState(employees[1]?.id || employees[0]?.id || '');
  const [checkIn, setCheckIn] = useState('08:00 WITA');
  const [checkOut, setCheckOut] = useState('17:05 WITA');
  const [note, setNote] = useState('Koreksi Manual HRD (Verifikasi Atasan)');

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emp = employees.find((item) => item.id === selectedEmpId) || employees[0];
    if (!emp) return;

    onSubmitCorrection({
      id: `att-${Date.now()}`,
      employeeId: emp.id,
      employeeName: emp.name,
      nip: emp.nip,
      entity: emp.entity,
      branchAndShift: `${emp.branch} • Reguler (08:00)`,
      checkIn,
      checkOut,
      methodLocation: note,
      methodCategory: 'GPS Geofencing',
      status: 'Hadir',
      statusLabel: 'Hadir (Dikoreksi)',
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-light-scrim/40 flex items-center justify-center p-4">
      <div className="bg-card-white rounded-md border border-border-subtle shadow-xl max-w-md w-full overflow-hidden">
        <div className="px-6 py-4 border-b border-border-subtle flex items-center justify-between">
          <h2 className="font-headline text-headline-md text-light-on-surface">
            Koreksi Absensi Manual
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded text-light-on-surface-variant hover:bg-subtle-gray"
            aria-label="Tutup"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
          <div>
            <label className="block font-label text-label-md text-light-on-surface mb-1">
              Pilih Karyawan
            </label>
            <select
              value={selectedEmpId}
              onChange={(e) => setSelectedEmpId(e.target.value)}
              className="w-full px-3 py-2 rounded bg-canvas-gray border border-border-subtle text-body-md focus:border-light-primary focus:outline-none"
            >
              {employees.map((emp) => (
                <option key={emp.id} value={emp.id}>
                  {emp.name} ({emp.nip})
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-label text-label-md text-light-on-surface mb-1">
                Jam Masuk
              </label>
              <input
                type="text"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full px-3 py-2 rounded bg-canvas-gray border border-border-subtle font-mono text-mono-md focus:border-light-primary focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-label text-label-md text-light-on-surface mb-1">
                Jam Pulang
              </label>
              <input
                type="text"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full px-3 py-2 rounded bg-canvas-gray border border-border-subtle font-mono text-mono-md focus:border-light-primary focus:outline-none"
              />
            </div>
          </div>
          <div>
            <label className="block font-label text-label-md text-light-on-surface mb-1">
              Keterangan / Alasan Koreksi
            </label>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full px-3 py-2 rounded bg-canvas-gray border border-border-subtle text-body-md focus:border-light-primary focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-border-subtle">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded border border-border-subtle bg-card-white text-light-on-surface hover:bg-subtle-gray text-label-lg"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container text-label-lg"
            >
              Simpan Koreksi
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

interface PayslipModalProps {
  employee: Employee | null;
  onClose: () => void;
  onDownload: (employee: Employee) => void;
}

export const PayslipModal: React.FC<PayslipModalProps> = ({ employee, onClose, onDownload }) => {
  if (!employee) return null;

  const gross = employee.baseSalary + employee.allowances;
  const thp = gross - employee.deductions;

  return (
    <div className="fixed inset-0 z-50 bg-light-scrim/40 flex items-center justify-center p-4">
      <div className="bg-card-white rounded-md border border-border-subtle shadow-xl max-w-lg w-full overflow-hidden">
        <div className="px-6 py-4 border-b border-border-subtle flex items-center justify-between bg-subtle-gray/60">
          <div>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Slip Gaji Digital • Desember 2026
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              {employee.entity} • {employee.branch}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded text-light-on-surface-variant hover:bg-subtle-gray"
            aria-label="Tutup"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between text-body-sm border-b border-border-subtle pb-3">
            <div>
              <p className="font-title text-title-sm text-light-on-surface">{employee.name}</p>
              <p className="text-light-on-surface-variant">{employee.position}</p>
            </div>
            <div className="text-right">
              <p className="font-mono text-mono-md text-light-on-surface">{employee.nip}</p>
              <p className="text-light-on-surface-variant">{employee.bankAccount}</p>
            </div>
          </div>

          <div className="flex flex-col gap-2 text-body-md">
            <div className="flex justify-between">
              <span className="text-light-on-surface-variant">Gaji Pokok</span>
              <span className="tabular-nums font-medium">{formatIDR(employee.baseSalary)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-light-on-surface-variant">Tunjangan Jabatan &amp; Lembur</span>
              <span className="tabular-nums font-medium">{formatIDR(employee.allowances)}</span>
            </div>
            <div className="flex justify-between text-light-error">
              <span>Potongan (PPh 21 TER, BPJS Kes &amp; TK)</span>
              <span className="tabular-nums font-medium">-{formatIDR(employee.deductions)}</span>
            </div>
          </div>

          <div className="pt-3 border-t border-border-subtle flex items-center justify-between">
            <span className="font-title text-title-md text-light-on-surface">
              Take-Home Pay (THP)
            </span>
            <span className="font-headline text-headline-md text-light-primary tabular-nums">
              {formatIDR(thp)}
            </span>
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded border border-border-subtle bg-card-white text-light-on-surface hover:bg-subtle-gray text-label-lg"
            >
              Tutup
            </button>
            <button
              type="button"
              onClick={() => onDownload(employee)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container text-label-lg"
            >
              <Printer className="w-4 h-4" />
              <span>Unduh Slip (TXT)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

interface HelpModalProps {
  open: boolean;
  onClose: () => void;
}

export const HelpModal: React.FC<HelpModalProps> = ({ open, onClose }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-light-scrim/40 flex items-center justify-center p-4">
      <div className="bg-card-white rounded-md border border-border-subtle shadow-xl max-w-md w-full overflow-hidden">
        <div className="px-6 py-4 border-b border-border-subtle flex items-center justify-between">
          <h2 className="font-headline text-headline-md text-light-on-surface">
            Pusat Bantuan IONSTACK
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded text-light-on-surface-variant hover:bg-subtle-gray"
            aria-label="Tutup"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-6 flex flex-col gap-3 text-body-md text-light-on-surface-variant">
          <p>
            <strong className="text-light-on-surface">Multi-Entitas:</strong> Gunakan pemilih
            entitas di bilah atas untuk memantau metrik per organisasi atau gabungan.
          </p>
          <p>
            <strong className="text-light-on-surface">Direktori &amp; Detail:</strong> Klik nama
            karyawan atau tombol <em>Lihat Detail</em> untuk meninjau 6 tab profil lengkap termasuk
            PPh 21, BPJS, dan KPI.
          </p>
          <p>
            <strong className="text-light-on-surface">Payroll &amp; Slip Gaji:</strong> Ekspor file
            transfer bank atau buka slip gaji digital setiap karyawan langsung dari tabel penggajian.
          </p>
        </div>
        <div className="px-6 py-3 border-t border-border-subtle flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container text-label-lg"
          >
            Mengerti
          </button>
        </div>
      </div>
    </div>
  );
};
