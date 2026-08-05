import { Plus, Bell, Settings, MessageCircleMore, Menu } from 'lucide-react';

type TopNavProps = {
  onMenuClick?: () => void;
};

export default function TopNav({ onMenuClick = () => {} }: TopNavProps) {
  return (
    <header className="h-auto min-h-[72px] shrink-0 bg-white border-slate-200 px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
      {/* Left: Hamburger (mobile) + Greeting */}
      <div className="flex items-center gap-3 min-w-0">
        {/* Hamburger — visible only on smaller screens (below md) */}
        <button
          onClick={onMenuClick}
          aria-label="Open menu"
          className="md:hidden shrink-0 w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition-all"
        >
          <Menu className="w-5 h-5 text-slate-700" strokeWidth={2.25} />
        </button>

        {/* Greeting */}
        <div className="min-w-0">
          <h1 className="text-[18px] sm:text-[22px] font-bold text-slate-900 tracking-tight truncate">
            Hi, Michael!
          </h1>
          <p className="text-[12px] text-slate-500 mt-0.5 hidden sm:block">
            manage your cards and review recent transactions.
          </p>
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
        {/* CTA Buttons — hidden on smaller screens (view-only on mobile) */}
        <button className="hidden sm:flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 bg-[#0070F3] text-white text-[13px] sm:text-sm font-semibold rounded-xl hover:bg-[#025ec8] transition-all shadow-sm shadow-blue-600/20 whitespace-nowrap">
          <span>New Automation</span>
          <Plus className="w-4 h-4" strokeWidth={2.5} />
        </button>
        <button className="hidden md:flex items-center gap-2 px-4 py-2.5 bg-white border border-[#0070F3] text-[#0070F3] text-sm font-semibold rounded-xl hover:bg-slate-50 transition-all whitespace-nowrap">
          Test Automation
        </button>

        {/* Icon Buttons */}
        <div className="flex items-center gap-2 ml-0 sm:ml-2">
          <button className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition-all">
            <MessageCircleMore className="w-[18px] h-[18px] text-slate-600" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-white" />
          </button>
          <button className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition-all">
            <Bell className="w-[18px] h-[18px] text-slate-600" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-white" />
          </button>
          <button className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition-all">
            <Settings className="w-[18px] h-[18px] text-slate-600" />
          </button>
        </div>
      </div>
    </header>
  );
}
