export type NavRouteId =
  | 'ringkasan'
  | 'organisasi'
  | 'karyawan'
  | 'karyawan-detail'
  | 'absensi'
  | 'jadwal-shift'
  | 'cuti-izin'
  | 'payroll'
  | 'tunjangan-potongan'
  | 'rekrutmen'
  | 'kinerja'
  | 'pelatihan'
  | 'kontrak-dokumen'
  | 'manajemen-aset'
  | 'portal-karyawan'
  | 'laporan'
  | 'pusat-persetujuan'
  | 'pengaturan';

export interface OrganizationEntity {
  id: string;
  name: string;
  sector: string;
  totalEmployees: number;
  activeEmployees: number;
  presentToday: number;
  absentToday: number;
  onLeaveToday: number;
  lateToday: number;
  monthlyPayroll: number;
  pendingApprovals: number;
}

export type WorkType = 'Tetap' | 'PKWT' | 'Harian' | 'Medis' | 'Pendidik';
export type EmployeeStatus = 'Aktif' | 'Masa Percobaan' | 'Cuti' | 'Segera Habis';

export interface Employee {
  id: string;
  nip: string;
  name: string;
  email: string;
  phone: string;
  avatarUrl?: string;
  initials: string;
  initialsTone: 'info' | 'neutral' | 'success' | 'warning';
  entity: string;
  branch: string;
  department: string;
  deptFilterKey: 'Operasional' | 'Keuangan' | 'Teknologi' | 'Medis' | 'Pendidikan';
  position: string;
  workType: WorkType;
  workTypeLabel: string;
  status: EmployeeStatus;
  joinDate: string;
  // Tab 1: Pribadi & Keluarga
  nik: string;
  birthPlaceDate: string;
  maritalStatus: string;
  education: string;
  address: string;
  spouseName: string;
  emergencyPhone: string;
  dependents: string;
  supervisor: string;
  // Tab 2: Organisasi & Jabatan
  legalEntity: string;
  workLocation: string;
  costCenter: string;
  schedule: string;
  remainingLeave: number;
  // Tab 3: Gaji, Pajak & BPJS
  baseSalary: number;
  allowances: number;
  deductions: number;
  bankAccount: string;
  npwp: string;
  bpjsKesehatan: string;
  bpjsKetenagakerjaan: string;
  // Tab 4: Kontrak & Dokumen
  contractSummary: string;
  contractEndDate?: string;
  // Tab 5: Absensi & Cuti
  attendanceThisMonth: { present: number; late: number };
  // Tab 6: Evaluasi Kinerja
  kpiScore: string;
  kpiRating: string;
  kpiEvaluator: string;
}

export interface AttendanceLog {
  id: string;
  employeeId: string;
  employeeName: string;
  nip: string;
  entity: string;
  branchAndShift: string;
  checkIn: string;
  checkOut: string;
  methodLocation: string;
  methodCategory: 'GPS Geofencing' | 'Swafoto Mobile' | 'QR Code Unit' | 'Disetujui Atasan';
  status: 'Hadir' | 'Terlambat' | 'Dinas Luar' | 'Sakit / Cuti';
  statusLabel: string;
}

export interface ApprovalTask {
  id: string;
  category: 'Cuti' | 'Koreksi' | 'Lembur';
  title: string;
  detail: string;
  entity: string;
  status: 'Menunggu' | 'Disetujui' | 'Ditolak';
}

export interface ActivityLog {
  id: string;
  tone: 'success' | 'info' | 'warning';
  message: string;
  meta: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  time: string;
  read: boolean;
}
