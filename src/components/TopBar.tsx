import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Bell,
  Building2,
  Check,
  ChevronDown,
  HelpCircle,
  Menu,
  Pencil,
  Search,
} from 'lucide-react';
import { BRANCH_OPTIONS, DIRECTOR_AVATAR, ORGANIZATIONS } from '../data/hrisData';
import { Employee, NavRouteId, NotificationItem, OrganizationEntity } from '../types';
import { Avatar } from './Avatar';

interface TopBarProps {
  activeRoute: NavRouteId;
  activeOrg: OrganizationEntity;
  onSelectOrg: (org: OrganizationEntity) => void;
  selectedBranch: string;
  onSelectBranch: (branch: string) => void;
  onOpenMobileMenu: () => void;
  onBackToDirectory: () => void;
  onEditEmployeeProfile: () => void;
  employees: Employee[];
  onSelectEmployee: (empId: string) => void;
  onNavigate: (route: NavRouteId) => void;
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
  onOpenHelp: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeRoute,
  activeOrg,
  onSelectOrg,
  selectedBranch,
  onSelectBranch,
  onOpenMobileMenu,
  onBackToDirectory,
  onEditEmployeeProfile,
  employees,
  onSelectEmployee,
  onNavigate,
  notifications,
  onMarkAllRead,
  onOpenHelp,
}) => {
  const [orgOpen, setOrgOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  const orgRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (orgRef.current && !orgRef.current.contains(e.target as Node)) setOrgOpen(false);
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setNotifOpen(false);
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) setSearchFocused(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const matchedEmployees = trimmedQuery
    ? employees
        .filter(
          (emp) =>
            emp.name.toLowerCase().includes(trimmedQuery) ||
            emp.nip.toLowerCase().includes(trimmedQuery) ||
            emp.position.toLowerCase().includes(trimmedQuery)
        )
        .slice(0, 5)
    : [];

  const moduleSuggestions: { id: NavRouteId; label: string }[] = [
    { id: 'ringkasan', label: 'Ringkasan Eksekutif' },
    { id: 'karyawan', label: 'Direktori Karyawan' },
    { id: 'absensi', label: 'Pemantauan Absensi' },
    { id: 'payroll', label: 'Penggajian & Payroll' },
    { id: 'pusat-persetujuan', label: 'Pusat Persetujuan' },
  ];
  const matchedModules = trimmedQuery
    ? moduleSuggestions.filter((m) => m.label.toLowerCase().includes(trimmedQuery))
    : [];

  if (activeRoute === 'karyawan-detail') {
    return (
      <header className="sticky top-0 z-30 h-16 bg-card-white border-b border-border-subtle px-4 lg:px-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded border border-border-subtle text-light-on-surface hover:bg-subtle-gray"
            aria-label="Buka navigasi"
          >
            <Menu className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onBackToDirectory}
            className="inline-flex items-center gap-2 text-label-lg text-light-on-surface-variant hover:text-light-on-surface font-label whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              <span className="hidden sm:inline">Kembali ke </span>Direktori Karyawan
            </span>
          </button>
        </div>
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onEditEmployeeProfile}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container shadow-sm font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150"
          >
            <Pencil className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Edit Profil</span>
          </button>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-30 h-16 bg-card-white border-b border-border-subtle px-4 lg:px-6 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded border border-border-subtle text-light-on-surface hover:bg-subtle-gray"
          aria-label="Buka navigasi"
        >
          <Menu className="w-4 h-4" />
        </button>

        {/* Organization Selector */}
        <div className="relative" ref={orgRef}>
          <button
            type="button"
            onClick={() => setOrgOpen((prev) => !prev)}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-canvas-gray border border-border-subtle hover:border-light-primary text-light-on-surface font-label text-label-md transition-colors duration-150 whitespace-nowrap"
          >
            <Building2 className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
            <span className="truncate max-w-[180px]">{activeOrg.name}</span>
            <ChevronDown className="w-3.5 h-3.5 text-light-on-surface-variant shrink-0" aria-hidden="true" />
          </button>
          {orgOpen && (
            <div className="absolute left-0 mt-2 w-72 bg-card-white rounded-md border border-border-subtle shadow-lg p-1.5 z-50">
              <div className="px-2.5 py-1.5 text-label-sm text-light-on-surface-variant border-b border-border-subtle mb-1">
                Pilih Entitas Organisasi
              </div>
              {ORGANIZATIONS.map((org) => {
                const selected = org.id === activeOrg.id;
                return (
                  <button
                    key={org.id}
                    type="button"
                    onClick={() => {
                      onSelectOrg(org);
                      setOrgOpen(false);
                    }}
                    className="w-full text-left px-2.5 py-2 rounded-sm hover:bg-subtle-gray flex items-center justify-between text-body-sm text-light-on-surface"
                  >
                    <span>
                      {org.name} ({org.sector})
                    </span>
                    {selected && <Check className="w-3.5 h-3.5 text-light-primary shrink-0" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Branch / Unit Selector */}
        <div className="hidden md:flex items-center">
          <select
            aria-label="Pilih cabang atau unit"
            value={selectedBranch}
            onChange={(e) => onSelectBranch(e.target.value)}
            className="px-3 py-1.5 rounded bg-canvas-gray border border-border-subtle text-label-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
          >
            {BRANCH_OPTIONS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Global Search & Right Controls */}
      <div className="flex items-center gap-3">
        <div className="hidden xl:block relative w-72" ref={searchRef}>
          <span
            aria-hidden="true"
            className="absolute left-3 top-1/2 -translate-y-1/2 text-light-on-surface-variant pointer-events-none"
          >
            <Search className="w-4 h-4" />
          </span>
          <input
            type="search"
            value={searchQuery}
            onFocus={() => setSearchFocused(true)}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setSearchFocused(true);
            }}
            placeholder="Cari karyawan, NIP, atau modul..."
            className="w-full pl-9 pr-3 py-1.5 rounded bg-canvas-gray border border-border-subtle text-body-sm text-light-on-surface placeholder:text-light-on-surface-variant/60 focus:bg-card-white focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
          />
          {searchFocused && trimmedQuery.length > 0 && (
            <div className="absolute left-0 right-0 mt-1.5 bg-card-white rounded-md border border-border-subtle shadow-lg p-1.5 z-50">
              {matchedEmployees.length === 0 && matchedModules.length === 0 ? (
                <div className="px-3 py-2 text-body-sm text-light-on-surface-variant">
                  Tidak ada hasil untuk &ldquo;{searchQuery}&rdquo;
                </div>
              ) : (
                <>
                  {matchedEmployees.length > 0 && (
                    <div className="mb-1">
                      <div className="px-2.5 py-1 text-label-sm text-light-on-surface-variant">
                        Karyawan
                      </div>
                      {matchedEmployees.map((emp) => (
                        <button
                          key={emp.id}
                          type="button"
                          onClick={() => {
                            onSelectEmployee(emp.id);
                            setSearchFocused(false);
                            setSearchQuery('');
                          }}
                          className="w-full text-left px-2.5 py-1.5 rounded-sm hover:bg-subtle-gray flex items-center justify-between gap-2"
                        >
                          <span className="text-body-sm text-light-on-surface truncate">
                            {emp.name}
                          </span>
                          <span className="font-mono text-label-sm text-light-on-surface-variant shrink-0">
                            {emp.nip}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                  {matchedModules.length > 0 && (
                    <div>
                      <div className="px-2.5 py-1 text-label-sm text-light-on-surface-variant border-t border-border-subtle">
                        Modul
                      </div>
                      {matchedModules.map((mod) => (
                        <button
                          key={mod.id}
                          type="button"
                          onClick={() => {
                            onNavigate(mod.id);
                            setSearchFocused(false);
                            setSearchQuery('');
                          }}
                          className="w-full text-left px-2.5 py-1.5 rounded-sm hover:bg-subtle-gray text-body-sm text-light-primary"
                        >
                          Buka {mod.label}
                        </button>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>

        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button
            type="button"
            onClick={() => setNotifOpen((prev) => !prev)}
            aria-label={`Notifikasi (${unreadCount} belum dibaca)`}
            className="relative inline-flex items-center justify-center w-9 h-9 rounded bg-card-white text-light-on-surface-variant border border-border-subtle hover:bg-subtle-gray hover:text-light-on-surface transition-colors duration-150"
          >
            <Bell className="w-4 h-4" aria-hidden="true" />
            {unreadCount > 0 && (
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-emerald-brand" />
            )}
          </button>
          {notifOpen && (
            <div className="absolute right-0 mt-2 w-80 bg-card-white rounded-md border border-border-subtle shadow-lg z-50 overflow-hidden">
              <div className="px-3.5 py-2.5 border-b border-border-subtle flex items-center justify-between">
                <span className="font-title text-title-sm text-light-on-surface">
                  Notifikasi ({unreadCount})
                </span>
                <button
                  type="button"
                  onClick={onMarkAllRead}
                  className="text-label-sm text-light-primary hover:underline"
                >
                  Tandai semua dibaca
                </button>
              </div>
              <div className="divide-y divide-border-subtle max-h-72 overflow-y-auto">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className={`px-3.5 py-2.5 text-body-sm ${
                      n.read ? 'bg-card-white text-light-on-surface-variant' : 'bg-canvas-gray text-light-on-surface'
                    }`}
                  >
                    <p className="font-medium leading-snug">{n.title}</p>
                    <p className="text-label-sm text-light-on-surface-variant mt-0.5">{n.time}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Help Center */}
        <button
          type="button"
          onClick={onOpenHelp}
          aria-label="Pusat Bantuan"
          className="inline-flex items-center justify-center w-9 h-9 rounded bg-card-white text-light-on-surface-variant border border-border-subtle hover:bg-subtle-gray hover:text-light-on-surface transition-colors duration-150"
        >
          <HelpCircle className="w-4 h-4" aria-hidden="true" />
        </button>

        {/* User Profile */}
        <div className="flex items-center gap-2.5 pl-3 border-l border-border-subtle">
          <Avatar src={DIRECTOR_AVATAR} name="Nadia Kusuma" initials="NK" size="sm" />
          <div className="hidden sm:flex flex-col text-left">
            <span className="font-label text-label-md text-light-on-surface leading-tight">
              Nadia Kusuma
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant leading-tight">
              Direktur HRD
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};
