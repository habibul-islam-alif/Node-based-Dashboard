import {
  Square,
  MessageSquareText,
  Sparkles,
  ArrowRight,
  Hand,
  PenTool,
  Network,
} from 'lucide-react';

const items = [
  { icon: Hand, label: 'Move' },
  { icon: Square, label: 'Shape' },
  { icon: PenTool, label: 'Tool' },
  { icon: Network, label: 'Form' },
  { icon: MessageSquareText, label: 'Comment' },
];

export default function FloatingToolbar() {
  return (
    <div className="hidden md:flex absolute bottom-5 left-1/2 -translate-x-1/2 z-20 items-center gap-2">
      {/* Bottom-left Move to Next Section */}
      <div className="absolute left-[-580px] top-1/2 mt-3 -translate-y-1/2">
        <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl shadow-md text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-all">
          <span>Move to Next Section</span>
          <ArrowRight className="w-4 h-4 text-slate-500" />
        </button>
      </div>

      {/* Main Toolbar */}
      <div className="flex items-center gap-1 px-2 py-2 bg-white border border-slate-200 rounded-2xl shadow-lg shadow-slate-200/50">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              className="cursor-pointer flex flex-col items-center gap-1 h-16 w-16 px-3 py-3 rounded-xl hover:bg-slate-50 border border-gray-200 transition-colors group"
            >
              <Icon className="w-[18px] h-[18px] text-slate-600 group-hover:text-slate-900" />
              <span className="text-[10px] font-medium text-slate-500 group-hover:text-slate-700">
                {item.label}
              </span>
            </button>
          );
        })}

        <div className="w-px h-10 bg-slate-200 mx-1" />

        {/* Ask AI - Gradient border */}
        <button className="cursor-pointer relative flex flex-col items-center gap-1 px-3 py-3 rounded-xl group">
          <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-teal-500 via-violet-500 opacity-100" />
          <div className="absolute inset-[1.5px] rounded-[10px] bg-white" />
          <div className="relative flex flex-col items-center gap-1 px-2 py-0.5">
            <Sparkles className="w-[18px] h-[18px] text-teal-400" fill="currentColor" />
            <span className="text-[10px] font-bold bg-gradient-to-br from-teal-600 via-violet-600 bg-clip-text text-transparent">
              Ask AI
            </span>
          </div>
        </button>
      </div>
    </div>
  );
}
