import { Handle, Position, type NodeProps } from '@xyflow/react';
import { Plus } from 'lucide-react';

export default function AppAddNode({ selected: isSelected }: NodeProps) {
  return (
    <div className="relative">
      <Handle
        id="top"
        type="target"
        position={Position.Top}
        className="!opacity-0 !pointer-events-none"
      />
      <Handle
        id="left"
        type="target"
        position={Position.Left}
        className="!opacity-0 !pointer-events-none"
      />
      <div
        className={`w-10 h-10 rounded-xl border-2 border-dashed bg-white flex items-center justify-center transition-all ${
          isSelected ? 'border-[#0073F6] bg-blue-50/30' : 'border-slate-300 hover:border-slate-400'
        }`}
      >
        <Plus className="w-4 h-4 text-blue-500" strokeWidth={2.2} />
      </div>
    </div>
  );
}