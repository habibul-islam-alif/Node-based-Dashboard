import { Handle, Position, type NodeProps } from '@xyflow/react';
import { Plus, ArrowDownToLine, ArrowRightToLine } from 'lucide-react';

export default function EntryPointNode({ selected: isSelected }: NodeProps) {
  const options = [
    {
      id: 'direct' as const,
      icon: ArrowDownToLine,
      label: 'Direct Entry',
      desc: 'Create a blank project from scratch',
    },
    {
      id: 'template' as const,
      icon: ArrowRightToLine,
      label: 'User Template',
      desc: 'Create a blank project from scratch',
    },
  ];

  return (
    <div className="relative">
      {/* Left handle stays centered on left edge */}
      <Handle 
        id="left" 
        type="source" 
        position={Position.Left} 
        className="!opacity-0 !pointer-events-none" 
      />

      {/* Right handle positioned near top (~68px from top) aligned with Direct Entry */}
      <Handle
        id="right"
        type="source"
        position={Position.Right}
        style={{ top: '68px' }}
        className="!opacity-0 !pointer-events-none"
      />

      <div
        className={`bg-white rounded-xl shadow-sm border w-64 p-4 transition-all ${
          isSelected ? 'border-[#0073F6]' : 'border-slate-200'
        }`}
      >
        <h3 className="text-[14px] font-bold text-slate-900 mb-3 tracking-tight">
          Choose Your Entry Point
        </h3>

        <div className="space-y-2 mb-3">
          {options.map((opt) => {
            const Icon = opt.icon;
            return (
              <div
                key={opt.id}
                className="flex items-center gap-3 p-2.5 rounded-xl border cursor-pointer transition-all bg-blue-50/40 border-slate-200 hover:border-slate-300 hover:bg-slate-50"
              >
                <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 bg-slate-100">
                  <Icon className="w-3.5 h-3.5 text-slate-500" strokeWidth={2.2} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[12px] font-semibold text-slate-900">{opt.label}</div>
                  <div className="text-[10px] text-slate-500 leading-snug">{opt.desc}</div>
                </div>
              </div>
            );
          })}
        </div>

        <button className="flex w-full justify-center items-center gap-1.5 px-2 py-1.5 text-[11px] font-semibold text-[#0073F6] bg-gray-50 border border-dashed border-slate-200 rounded-lg transition-colors">
          <span className="w-4 h-4 rounded-md flex items-center justify-center">
            <Plus className="w-3 h-3 text-[#0073F6]" strokeWidth={3} />
          </span>
          <span>Add Data Feed</span>
        </button>
      </div>
    </div>
  );
}