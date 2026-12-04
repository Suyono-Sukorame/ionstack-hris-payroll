import React from 'react';
import {
  Banknote,
  BarChart3,
  Building2,
  CalendarClock,
  CalendarOff,
  CheckSquare,
  Clock,
  FileText,
  GraduationCap,
  Laptop,
  Layers,
  LayoutDashboard,
  Settings,
  Target,
  UserCheck,
  UserPlus,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import { NavRouteId } from '../types';

interface SidebarProps {
  activeRoute: NavRouteId;
  onNavigate: (route: NavRouteId) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  pendingCount: number;
}

interface NavItem {
  id: NavRouteId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeRoute,
  onNavigate,
  mobileOpen,
  onCloseMobile,
  pendingCount,
}) => {
  const effectiveActive = activeRoute === 'karyawan-detail' ? 'karyawan' : activeRoute;

  const navItems: NavItem[] = [
    { id: 'ringkasan', label: 'Ringkasan', icon: LayoutDashboard },
    { id: 'organisasi', label: 'Organisasi', icon: Building2 },
    { id: 'karyawan', label: 'Manajemen Karyawan', icon: Users },
    { id: 'absensi', label: 'Absensi', icon: Clock },
    { id: 'jadwal-shift', label: 'Jadwal Shift', icon: CalendarClock },
    { id: 'cuti-izin', label: 'Cuti & Izin', icon: CalendarOff },
    { id: 'payroll', label: 'Payroll', icon: Banknote },
    { id: 'tunjangan-potongan', label: 'Tunjangan & Potongan', icon: Wallet },
    { id: 'rekrutmen', label: 'Rekrutmen', icon: UserPlus },
    { id: 'kinerja', label: 'Kinerja', icon: Target },
    { id: 'pelatihan', label: 'Pelatihan', icon: GraduationCap },
    { id: 'kontrak-dokumen', label: 'Kontrak & Dokumen', icon: FileText },
    { id: 'manajemen-aset', label: 'Manajemen Aset', icon: Laptop },
    { id: 'portal-karyawan', label: 'Portal Karyawan', icon: UserCheck },
    { id: 'laporan', label: 'Laporan & Analitik', icon: BarChart3 },
    { id: 'pusat-persetujuan', label: 'Pusat Persetujuan', icon: CheckSquare, badge: pendingCount },
    { id: 'pengaturan', label: 'Pengaturan', icon: Settings },
  ];

  const handleClick = (id: NavRouteId) => {
    onNavigate(id);
    onCloseMobile();
  };

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-light-scrim/40 lg:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 shrink-0 bg-card-white border-r border-border-subtle flex flex-col min-h-screen transform transition-transform duration-200 lg:translate-x-0 lg:static ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="h-16 px-5 flex items-center justify-between border-b border-border-subtle shrink-0">
          <button
            type="button"
            onClick={() => handleClick('ringkasan')}
            className="flex items-center gap-2.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded"
          >
            <span className="inline-flex items-center justify-center w-8 h-8 rounded bg-light-primary text-light-on-primary">
              <Layers className="w-4 h-4" aria-hidden="true" />
            </span>
            <span className="flex flex-col">
              <span className="font-headline text-title-md text-light-on-surface leading-none">
                IONSTACK
              </span>
              <span className="font-label text-label-sm text-light-primary tracking-wider mt-0.5">
                HRIS &amp; PAYROLL
              </span>
            </span>
          </button>
          <button
            type="button"
            onClick={onCloseMobile}
            className="lg:hidden p-1.5 rounded text-light-on-surface-variant hover:bg-subtle-gray"
            aria-label="Tutup menu"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav aria-label="Navigasi utama" className="flex-1 overflow-y-auto px-3 py-4 flex flex-col gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = effectiveActive === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded font-label text-label-lg transition-colors duration-150 text-left whitespace-nowrap ${
                  isActive
                    ? 'bg-success-container text-on-success-container'
                    : 'text-light-on-surface-variant hover:bg-subtle-gray hover:text-light-on-surface'
                }`}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">{item.label}</span>
                </span>
                {typeof item.badge === 'number' && (
                  <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm tabular-nums shrink-0">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </aside>
    </>
  );
};
