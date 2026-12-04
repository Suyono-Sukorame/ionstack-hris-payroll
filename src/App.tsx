import { useState } from 'react';
import {
  AddEmployeeModal,
  AttendanceCorrectionModal,
  EditEmployeeModal,
  HelpModal,
  PayslipModal,
} from './components/Modals';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import {
  BRANCH_OPTIONS,
  INITIAL_ACTIVITIES,
  INITIAL_APPROVAL_TASKS,
  INITIAL_ATTENDANCE_LOGS,
  INITIAL_EMPLOYEES,
  INITIAL_NOTIFICATIONS,
  ORGANIZATIONS,
  formatIDR,
} from './data/hrisData';
import {
  ActivityLog,
  ApprovalTask,
  AttendanceLog,
  Employee,
  NavRouteId,
  NotificationItem,
  OrganizationEntity,
} from './types';
import { AttendanceDashboardView } from './views/AttendanceDashboardView';
import { EmployeeDetailView } from './views/EmployeeDetailView';
import { EmployeeDirectoryView } from './views/EmployeeDirectoryView';
import { MainDashboardView } from './views/MainDashboardView';
import { PayrollDashboardView } from './views/PayrollDashboardView';
import { SecondaryModuleView } from './views/SecondaryModuleView';

function downloadTextFile(filename: string, content: string, mime = 'text/csv;charset=utf-8;') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export default function App() {
  const [activeRoute, setActiveRoute] = useState<NavRouteId>('ringkasan');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [activeOrg, setActiveOrg] = useState<OrganizationEntity>(ORGANIZATIONS[0]);
  const [selectedBranch, setSelectedBranch] = useState<string>(BRANCH_OPTIONS[0]);

  const [employees, setEmployees] = useState<Employee[]>(INITIAL_EMPLOYEES);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<string>(INITIAL_EMPLOYEES[0].id);

  const [attendanceLogs, setAttendanceLogs] = useState<AttendanceLog[]>(INITIAL_ATTENDANCE_LOGS);
  const [approvals, setApprovals] = useState<ApprovalTask[]>(INITIAL_APPROVAL_TASKS);
  const [pendingCount, setPendingCount] = useState<number>(19);
  const [activities, setActivities] = useState<ActivityLog[]>(INITIAL_ACTIVITIES);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [payrollLocked, setPayrollLocked] = useState<boolean>(false);

  // Modals & Toast
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [correctionModalOpen, setCorrectionModalOpen] = useState(false);
  const [payslipEmployee, setPayslipEmployee] = useState<Employee | null>(null);
  const [helpOpen, setHelpOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const selectedEmployee =
    employees.find((e) => e.id === selectedEmployeeId) || employees[0];

  const handleSelectEmployee = (id: string) => {
    setSelectedEmployeeId(id);
    setActiveRoute('karyawan-detail');
  };

  const handleApproveTask = (taskId: string) => {
    const target = approvals.find((t) => t.id === taskId);
    if (!target || target.status !== 'Menunggu') return;
    setApprovals((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, status: 'Disetujui' } : t))
    );
    setPendingCount((c) => Math.max(0, c - 1));
    setActivities((prev) => [
      {
        id: `act-${Date.now()}`,
        tone: 'success',
        message: `${target.title} disetujui oleh Nadia Kusuma.`,
        meta: 'Baru saja • Direktur HRD',
      },
      ...prev,
    ]);
    showToast(`Disetujui: ${target.title}`);
  };

  const handleRejectTask = (taskId: string) => {
    const target = approvals.find((t) => t.id === taskId);
    if (!target || target.status !== 'Menunggu') return;
    setApprovals((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, status: 'Ditolak' } : t))
    );
    setPendingCount((c) => Math.max(0, c - 1));
    showToast(`Ditolak: ${target.title}`);
  };

  const handleAddEmployee = (emp: Employee) => {
    setEmployees((prev) => [emp, ...prev]);
    setActivities((prev) => [
      {
        id: `act-${Date.now()}`,
        tone: 'info',
        message: `Karyawan baru ${emp.name} ditambahkan ke ${emp.branch}.`,
        meta: 'Baru saja • Nadia Kusuma',
      },
      ...prev,
    ]);
    showToast(`Karyawan baru ${emp.name} berhasil ditambahkan.`);
  };

  const handleUpdateEmployee = (updated: Employee) => {
    setEmployees((prev) => prev.map((e) => (e.id === updated.id ? updated : e)));
    showToast(`Profil ${updated.name} berhasil diperbarui.`);
  };

  const handleAddAttendanceCorrection = (log: AttendanceLog) => {
    setAttendanceLogs((prev) => [log, ...prev]);
    setActivities((prev) => [
      {
        id: `act-${Date.now()}`,
        tone: 'success',
        message: `Koreksi absensi manual disimpan untuk ${log.employeeName}.`,
        meta: 'Baru saja • Nadia Kusuma',
      },
      ...prev,
    ]);
    showToast(`Koreksi absensi ${log.employeeName} tersimpan.`);
  };

  const handleExportEmployeesCsv = (rows: Employee[]) => {
    const header = 'NIP,Nama,Email,Entitas,Cabang,Departemen,Jabatan,Tipe Kerja,Status';
    const lines = rows.map(
      (r) =>
        `"${r.nip}","${r.name}","${r.email}","${r.entity}","${r.branch}","${r.department}","${r.position}","${r.workTypeLabel}","${r.status}"`
    );
    downloadTextFile('direktori-karyawan-ionstack.csv', [header, ...lines].join('\n'));
    showToast(`Berhasil mengekspor ${rows.length} data karyawan (CSV).`);
  };

  const handleExportAttendanceCsv = (rows: AttendanceLog[]) => {
    const header = 'NIP,Nama,Cabang & Shift,Masuk,Pulang,Metode & Lokasi,Status';
    const lines = rows.map(
      (r) =>
        `"${r.nip}","${r.employeeName}","${r.branchAndShift}","${r.checkIn}","${r.checkOut}","${r.methodLocation}","${r.statusLabel}"`
    );
    downloadTextFile('rekap-absensi-04122026.csv', [header, ...lines].join('\n'));
    showToast(`Rekap absensi (${rows.length} baris) berhasil diunduh.`);
  };

  const handleExportBankTransfer = () => {
    const header = 'NIP,Nama Karyawan,Rekening Payroll,Take-Home Pay (IDR)';
    const lines = employees.map((e) => {
      const thp = e.baseSalary + e.allowances - e.deductions;
      return `"${e.nip}","${e.name}","${e.bankAccount}",${thp}`;
    });
    downloadTextFile('batch-transfer-payroll-des2026.csv', [header, ...lines].join('\n'));
    showToast('File transfer bank (Desember 2026) berhasil diunduh.');
  };

  const handleLockPayroll = () => {
    setPayrollLocked(true);
    setActivities((prev) => [
      {
        id: `act-${Date.now()}`,
        tone: 'success',
        message: 'Payroll periode Desember 2026 disetujui dan dikunci oleh Direktur HRD.',
        meta: 'Baru saja • Nadia Kusuma',
      },
      ...prev,
    ]);
    showToast('Payroll Desember 2026 berhasil disetujui & dikunci.');
  };

  const handleDownloadPayslip = (emp: Employee) => {
    const thp = emp.baseSalary + emp.allowances - emp.deductions;
    const text = [
      'IONSTACK HRIS & PAYROLL — SLIP GAJI DIGITAL',
      'Periode: Desember 2026 (26/11/2026 - 25/12/2026)',
      '----------------------------------------------',
      `Nama       : ${emp.name}`,
      `NIP        : ${emp.nip}`,
      `Entitas    : ${emp.entity} (${emp.branch})`,
      `Jabatan    : ${emp.position}`,
      `Rekening   : ${emp.bankAccount}`,
      '----------------------------------------------',
      `Gaji Pokok             : ${formatIDR(emp.baseSalary)}`,
      `Tunjangan & Lembur     : ${formatIDR(emp.allowances)}`,
      `Potongan (PPh21 & BPJS): -${formatIDR(emp.deductions)}`,
      '----------------------------------------------',
      `TAKE-HOME PAY (THP)    : ${formatIDR(thp)}`,
    ].join('\n');
    downloadTextFile(`slip-gaji-${emp.nip}-des2026.txt`, text, 'text/plain;charset=utf-8;');
    showToast(`Slip gaji ${emp.name} berhasil diunduh.`);
  };

  return (
    <div className="min-h-screen flex bg-canvas-gray text-light-on-surface font-body">
      <Sidebar
        activeRoute={activeRoute}
        onNavigate={setActiveRoute}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        pendingCount={pendingCount}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <TopBar
          activeRoute={activeRoute}
          activeOrg={activeOrg}
          onSelectOrg={(org) => {
            setActiveOrg(org);
            showToast(`Entitas aktif: ${org.name}`);
          }}
          selectedBranch={selectedBranch}
          onSelectBranch={(b) => {
            setSelectedBranch(b);
            showToast(`Filter unit: ${b}`);
          }}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onBackToDirectory={() => setActiveRoute('karyawan')}
          onEditEmployeeProfile={() => setEditModalOpen(true)}
          employees={employees}
          onSelectEmployee={handleSelectEmployee}
          onNavigate={setActiveRoute}
          notifications={notifications}
          onMarkAllRead={() =>
            setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
          }
          onOpenHelp={() => setHelpOpen(true)}
        />

        <main className="flex-1 p-4 lg:p-6 max-w-[1440px] w-full mx-auto">
          {activeRoute === 'ringkasan' && (
            <MainDashboardView
              activeOrg={activeOrg}
              employees={employees}
              approvals={approvals}
              pendingCount={pendingCount}
              activities={activities}
              onApproveTask={handleApproveTask}
              onNavigate={setActiveRoute}
              onSelectEmployee={handleSelectEmployee}
            />
          )}

          {activeRoute === 'karyawan' && (
            <EmployeeDirectoryView
              employees={employees}
              onSelectEmployee={handleSelectEmployee}
              onOpenAddModal={() => setAddModalOpen(true)}
              onExportCsv={handleExportEmployeesCsv}
            />
          )}

          {activeRoute === 'karyawan-detail' && selectedEmployee && (
            <EmployeeDetailView employee={selectedEmployee} />
          )}

          {activeRoute === 'absensi' && (
            <AttendanceDashboardView
              logs={attendanceLogs}
              onOpenCorrectionModal={() => setCorrectionModalOpen(true)}
              onExportCsv={handleExportAttendanceCsv}
              onSelectEmployee={handleSelectEmployee}
            />
          )}

          {activeRoute === 'payroll' && (
            <PayrollDashboardView
              employees={employees}
              payrollLocked={payrollLocked}
              onLockPayroll={handleLockPayroll}
              onExportBankTransfer={handleExportBankTransfer}
              onOpenPayslip={(emp) => setPayslipEmployee(emp)}
            />
          )}

          {activeRoute !== 'ringkasan' &&
            activeRoute !== 'karyawan' &&
            activeRoute !== 'karyawan-detail' &&
            activeRoute !== 'absensi' &&
            activeRoute !== 'payroll' && (
              <SecondaryModuleView
                route={activeRoute}
                employees={employees}
                approvals={approvals}
                pendingCount={pendingCount}
                onApproveTask={handleApproveTask}
                onRejectTask={handleRejectTask}
                onSelectEmployee={handleSelectEmployee}
                onNavigate={setActiveRoute}
                onNotify={showToast}
              />
            )}
        </main>
      </div>

      {/* Modals */}
      <AddEmployeeModal
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        onSave={handleAddEmployee}
        nextIndex={employees.length}
      />

      <EditEmployeeModal
        employee={selectedEmployee}
        open={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        onUpdate={handleUpdateEmployee}
      />

      <AttendanceCorrectionModal
        open={correctionModalOpen}
        onClose={() => setCorrectionModalOpen(false)}
        employees={employees}
        onSubmitCorrection={handleAddAttendanceCorrection}
      />

      <PayslipModal
        employee={payslipEmployee}
        onClose={() => setPayslipEmployee(null)}
        onDownload={handleDownloadPayslip}
      />

      <HelpModal open={helpOpen} onClose={() => setHelpOpen(false)} />

      {/* Feedback Toast */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-md bg-light-inverse-surface text-light-inverse-on-surface text-body-sm shadow-lg border border-border-subtle/20"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
