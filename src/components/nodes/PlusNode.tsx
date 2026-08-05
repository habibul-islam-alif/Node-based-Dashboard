import { Handle, Position, type NodeProps } from '@xyflow/react';
import { Plus } from 'lucide-react';

type PlusData = {
  variant?: 'blue' | 'orange';
};

export default function PlusNode({ data, selected: isSelected }: NodeProps) {
  const d = (data as unknown as PlusData) || {};
  const isBlue = d.variant === 'blue';

  return (
    <div className="relative">
      <Handle id="top" type="target" position={Position.Top} className="!opacity-0 !pointer-events-none" />
      <Handle id="bottom" type="source" position={Position.Bottom} className="!opacity-0 !pointer-events-none" />

      <div
        className={`w-8 h-8 border rounded-lg bg-gray-100 flex items-center justify-center transition-all ${
          isBlue
            ? `border-dashed border-slate-300 text-[#0073F6] ${isSelected ? '!border-[#0073F6]' : 'hover:border-slate-400'}`
            : `border-dashed border-orange-300 text-orange-400 ${isSelected ? '!border-[#0073F6] !text-[#0073F6]' : 'hover:border-orange-400'}`
        }`}
      >
        <Plus className="w-4 h-4" strokeWidth={2.2} />
      </div>
    </div>
  );
}