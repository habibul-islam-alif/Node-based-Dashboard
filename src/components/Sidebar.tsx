import { useState, useEffect, useRef } from 'react';
import {
  Search,
  Settings,
  GitPullRequestClosed,
  Network,
  Shuffle,
  Link2,
  CircleQuestionMark,
  LogOut,
  LayoutDashboard,
  Workflow,
  Plus,
  AppWindow,
  ChevronDown,
  ChevronRight,
  ChevronUp,
} from 'lucide-react';

type DropdownKey = 'app' | 'history' | null;

type DropdownItem = {
  label: string;
};

const mainMenu = [
  { icon: LayoutDashboard, label: 'Dashboard' },
  { icon: Workflow, label: 'Automations', active: true },
  { icon: GitPullRequestClosed, label: 'Control Center' },
  { icon: Network, label: 'Active Workflows' },
  { icon: AppWindow, label: 'AI Agents' },
  { icon: Shuffle, label: 'Execution Log' },
  { icon: Link2, label: 'Integrations' },
];

// First 3 items shown directly, then "+ Add New" appears as the 4th special row.
const dropdownMenus: Record<Exclude<DropdownKey, null>, DropdownItem[]> = {
  app: [
    { label: 'New App' },
    { label: 'Import App' },
    { label: 'App Templates' },
    { label: 'App Library' },
    { label: 'Connected Apps' },
  ],
  history: [
    { label: 'Recent Syncs' },
    { label: 'Failed Syncs' },
    { label: 'Sync Schedule' },
    { label: 'Sync Activity' },
    { label: 'Archived Syncs' },
  ],
};

const general = [
  { icon: Settings, label: 'Settings' },
  { icon: CircleQuestionMark, label: 'Help Desk' },
  { icon: LogOut, label: 'Log out', danger: true },
];

function NavItem({
  icon: Icon,
  label,
  active = false,
  danger = false,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  active?: boolean;
  danger?: boolean;
}) {
  return (
    <button
      className={`w-full cursor-pointer flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
        active
          ? 'bg-[#0070F3] text-white shadow-sm'
          : danger
          ? 'text-rose-600 hover:bg-rose-50'
          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
      }`}
    >
      <Icon
        className={`w-[18px] h-[18px] ${
          active ? 'text-white' : danger ? 'text-rose-500' : 'text-slate-600'
        }`}
      />
      <span className="inline">{label}</span>
      </button>
  );
}

function DropdownNavItem({
  icon: Icon,
  label,
  isOpen,
  onClick,
  buttonRef,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  isOpen: boolean;
  onClick: () => void;
  buttonRef?: React.RefObject<HTMLButtonElement | null>;
}) {
  return (
    <button
      ref={buttonRef}
      onClick={onClick}
      className={`cursor-pointer w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all group ${
        isOpen ? 'bg-slate-100 text-slate-900' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
      }`}
    >
      <Icon className={`w-[18px] h-[18px] ${isOpen ? 'text-slate-700' : 'text-slate-500'}`} />
      <span className="inline">{label}</span>
      <span className="ml-auto w-5 h-5 rounded-md flex items-center justify-center transition-colors">
        <Plus className="w-4 h-4 text-slate-500" strokeWidth={2.5} />
      </span>
    </button>
  );
}

function DropdownPanel({
  items,
  onClose,
  addLabel,
  buttonRef,
}: {
  items: DropdownItem[];
  onClose: () => void;
  addLabel: string;
  buttonRef: React.RefObject<HTMLButtonElement | null>;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      // Ignore clicks on the panel itself or the toggle button
      if (ref.current && ref.current.contains(target)) return;
      if (buttonRef.current && buttonRef.current.contains(target)) return;
      onClose();
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose, buttonRef]);

  return (
    // Same horizontal padding as nav items (px-3), so the panel is flush w/ sidebar buttons
    <div className="px-1 md:px-3 mb-1">
      <div
        ref={ref}
        className="bg-white border border-slate-200 rounded-xl shadow-lg shadow-slate-200/50 overflow-hidden dropdown-enter"
      >
        {/* Scrollable list — internal scroll only, sidebar stays put */}
        <div className="dropdown-scroll max-h-[180px] overflow-y-auto py-1.5">
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <div key={item.label + idx}>
                <button
                  onClick={onClose}
                  className="w-full cursor-pointer flex items-center justify-between px-3 py-2 text-[12px] font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors group"
                >
                  <span>{item.label}</span>
                  <ChevronDown className="w-3.5 h-3.5 -rotate-90 text-slate-400 group-hover:text-slate-600" />
                </button>
                {isLast && (
                  <div className="h-px bg-slate-100 mx-3" />
                )}
              </div>
            );
          })}
        </div>

        {/* 4th item: "+ Add New" custom row (always visible, not scrollable) */}
        <button
          onClick={onClose}
          className="w-full flex items-center gap-2 px-3 py-2.5 text-[12px] font-semibold text-blue-600 bg-blue-50/60 hover:bg-blue-50 border-t border-dashed border-slate-200 transition-colors group"
        >
          <span className="w-5 h-5 rounded-md bg-white border border-blue-200 flex items-center justify-center group-hover:border-blue-400 transition-colors">
            <Plus className="w-3 h-3 text-blue-600" strokeWidth={3} />
          </span>
          <span>{addLabel}</span>
        </button>
      </div>
    </div>
  );
}

export default function Sidebar({
  isOpen = false,
  onClose = () => {},
}: {
  isOpen?: boolean;
  onClose?: () => void;
}) {
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const appBtnRef = useRef<HTMLButtonElement>(null);
  const historyBtnRef = useRef<HTMLButtonElement>(null);

  const toggleDropdown = (key: Exclude<DropdownKey, null>) => {
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  return (
    <>
      {/* Mobile-only backdrop: closes sidebar when tapping outside.
          Hidden on md+ so desktop behavior is untouched. */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-slate-900/40 z-30 md:hidden transition-opacity duration-200 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden="true"
      />

      <aside
        className={`fixed md:static z-40 md:z-auto w-[260px] shrink-0 h-screen bg-white border-slate-200 flex flex-col transition-transform duration-200 ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
      {/* Brand */}
      <div className="px-6 pt-6 pb-5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#0070F3] flex items-center justify-center shadow-sm overflow-hidden">
            <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7 text-white">
              <path
                d="M5 12L9 8L13 12L9 16L5 12Z"
                fill="currentColor"
                transform="translate(-1, 0)"
              />
              <path
                d="M11 12L15 8L19 12L15 16L11 12Z"
                fill="currentColor"
                transform="translate(1, 0)"
              />
            </svg>
          </div>
          <div>
            <div className="text-[20px] font-bold text-slate-900 tracking-tight">FlowForge AI</div>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="px-4 pb-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600" />
          <input
            type="text"
            placeholder="Search..."
            className="w-full pl-9 pr-14 py-2.5 text-sm bg-transparent border border-slate-200 rounded-lg text-slate-700 placeholder:text-slate-500 focus:outline-none focus:bg-white focus:border-slate-200 transition-all"
          />
          <kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 px-1.5 py-0.5 text-[10px] font-semibold text-slate-500 bg-white border border-slate-200 rounded-md">
            ⌘K
          </kbd>
        </div>
      </div>

      {/* MAIN MENU */}
      <nav className="scrollbar-none flex-1 overflow-y-auto px-3 pb-4">
        <div className="px-3 pt-2 pb-2 text-[11px] font-semibold text-slate-400 tracking-wider block">
          MAIN MENU
        </div>
        <div className="space-y-1">
          {mainMenu.map((item) => (
            <NavItem key={item.label} icon={item.icon} label={item.label} active={item.active} />
          ))}

          {/* Dropdown: App */}
          <DropdownNavItem
            icon={ChevronRight}
            label="App"
            isOpen={openDropdown === 'app'}
            onClick={() => toggleDropdown('app')}
            buttonRef={appBtnRef}
          />
          {openDropdown === 'app' && (
            <DropdownPanel
              items={dropdownMenus.app}
              onClose={() => setOpenDropdown(null)}
              addLabel="Add New App"
              buttonRef={appBtnRef}
            />
          )}

          {/* Dropdown: Sync History */}
          <DropdownNavItem
            icon={ChevronRight}
            label="Sync History"
            isOpen={openDropdown === 'history'}
            onClick={() => toggleDropdown('history')}
            buttonRef={historyBtnRef}
          />
          {openDropdown === 'history' && (
            <DropdownPanel
              items={dropdownMenus.history}
              onClose={() => setOpenDropdown(null)}
              addLabel="Add New Sync"
              buttonRef={historyBtnRef}
            />
          )}
        </div>

        <div className="px-3 pt-6 pb-2 text-[11px] font-semibold text-slate-400 tracking-wider block">
          GENERAL
        </div>
        <div className="space-y-1">
          {general.map((item) => (
            <NavItem key={item.label} icon={item.icon} label={item.label} danger={item.danger} />
          ))}
        </div>
      </nav>

      {/* User Badge */}
      <div className="p-3 border-slate-200">
        <div className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 border border-slate-200 transition-colors cursor-pointer justify-center md:justify-start">
          <div className="relative shrink-0">
            <img
              src="https://images.unsplash.com/photo-1615109398623-88346a601842?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Michael Andrew"
              className="w-10 h-10 rounded-lg object-cover shadow-sm"
            />
        </div>
          <div className="flex-1 min-w-0 block">
            <div className="text-sm font-semibold text-slate-900 truncate">Michael Andrew</div>
            <div className="text-[11px] text-slate-500 truncate">Admin</div>
          </div>
          <div className="hidden md:flex flex-col items-center justify-center w-7 h-7 rounded-md hover:bg-slate-100 transition-colors group cursor-pointer" title="Switch account">
            <ChevronUp className="w-3.5 h-3.5 mb-1 text-slate-500 group-hover:text-slate-700 transition-colors" strokeWidth={2.5} />
            <ChevronDown className="w-3.5 h-3.5 -mt-1 text-slate-500 group-hover:text-slate-700 transition-colors" strokeWidth={2.5} />
          </div>
        </div>
      </div>
    </aside>
    </>
  );
}
