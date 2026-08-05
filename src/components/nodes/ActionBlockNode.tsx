import { Handle, Position, type NodeProps } from '@xyflow/react';
import { FileDown, File } from 'lucide-react';

type ActionData = {
  variant: 'finish' | 'export';
};

const variants = {
  finish: {
    Icon: File,
    label: 'Finish',
  },
  export: {
    Icon: FileDown,
    label: 'Export Report',
  },
};

export default function ActionBlockNode({ data }: NodeProps) {
  const d = data as unknown as ActionData;
  const v = variants[d.variant];
  const Icon = v.Icon;

  return (
    <div className="relative flex flex-col items-center gap-1.5">
      {/* Handles moved INSIDE the icon box div for true vertical centering */}
      <div className="relative w-10 h-10 border border-gray-400 border-dashed bg-white rounded-xl flex items-center justify-center shadow-sm transition-all">
        <Handle id="top" type="target" position={Position.Top} className="!opacity-0 !pointer-events-none" />
        <Handle id="left" type="target" position={Position.Left} className="!opacity-0 !pointer-events-none" />
        <Handle id="right" type="target" position={Position.Right} className="!opacity-0 !pointer-events-none" />

        <div className="w-8 h-8 rounded-lg border border-gray-400 flex items-center justify-center">
          <Icon className="w-4 h-4 text-gray-700" strokeWidth={2.5} fill="white" />
        </div>
      </div>

      <span className="text-[10px] font-medium text-slate-600 whitespace-nowrap">
        {v.label}
      </span>
    </div>
  );
}