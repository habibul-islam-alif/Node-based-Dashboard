import { Handle, Position, type NodeProps } from '@xyflow/react';
import { Flag, FileDown } from 'lucide-react';

type ExecData = {
  variant: 'finish' | 'export';
};

const variants = {
  finish: {
    Icon: Flag,
    label: 'Finish',
    color: '#0073F6',
    bg: '#E6F1FE',
  },
  export: {
    Icon: FileDown,
    label: 'Export Report',
    color: '#00A843',
    bg: '#E6F7EC',
  },
};

export default function ExecutionGroupNode({ data, selected: isSelected }: NodeProps) {
  const d = data as unknown as ExecData;
  const v = variants[d.variant];
  const Icon = v.Icon;

  return (
    <div className="relative flex flex-col items-center gap-1.5">
      <Handle type="target" position={Position.Left} className="bg-white! border-slate-300! w-2! h-2!" />
      <Handle type="source" position={Position.Right} className="bg-white! border-slate-300! w-2! h-2!" />
      <div
        className={`w-14 h-14 border border-slate-200 shadow-sm rounded-xl bg-white flex items-center justify-center transition-all ${
          isSelected ? 'border-[#0073F6] border-2' : ''
        }`}
      >
        <div
          className="w-9 h-9 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: v.bg }}
        >
          <Icon className="w-4 h-4" style={{ color: v.color }} strokeWidth={2.2} />
        </div>
      </div>
      <span className="text-[10px] font-medium text-slate-600 whitespace-nowrap">
        {v.label}
      </span>
    </div>
  );
}
