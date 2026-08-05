import { Handle, Position, type NodeProps } from '@xyflow/react';
import { Plus } from 'lucide-react';

export default function ExtendedToolsNode({ selected: isSelected }: NodeProps) {
  return (
    <div className="relative flex items-center gap-3">
      <div className="relative">
        <Handle
          id="top"
          type="target"
          position={Position.Top}
          className="!opacity-0 !pointer-events-none"
        />
        <div
          className={`w-[40px] h-[40px] rounded-xl border-2 border-dashed bg-white flex items-center justify-center transition-all ${
            isSelected ? 'border-[#0073F6] bg-blue-50/30' : 'border-slate-300 hover:border-slate-400'
          }`}
        >
          <Plus className="w-5 h-5 text-blue-500" strokeWidth={2.2} />
        </div>
      </div>
      <span className="text-[12px] font-semibold text-slate-700 whitespace-nowrap">
        Extended Tools
      </span>
    </div>
  );
}