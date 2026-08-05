import { Handle, Position, type NodeProps } from '@xyflow/react';
import { Plus } from 'lucide-react';

export default function InlinePlusNode({ selected: isSelected }: NodeProps) {
  return (
    <div className="relative">
      <Handle type="target" position={Position.Left} className="!bg-white !border-slate-300 !w-2 !h-2" />
      <Handle type="source" position={Position.Right} className="!bg-white !border-slate-300 !w-2 !h-2" />
      <div
        className={`w-[56px] h-[56px] rounded-xl border-2 border-dashed bg-white flex items-center justify-center transition-all ${
          isSelected ? 'border-[#0073F6] bg-blue-50/30' : 'border-slate-300 hover:border-slate-400'
        }`}
      >
        <Plus className="w-4 h-4 text-slate-500" strokeWidth={2.2} />
      </div>
    </div>
  );
}
