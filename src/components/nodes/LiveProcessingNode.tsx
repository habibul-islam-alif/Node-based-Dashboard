import { Handle, Position, type NodeProps } from '@xyflow/react';
import { Zap } from 'lucide-react';

export default function LiveProcessingNode({ selected: isSelected }: NodeProps) {
  return (
    <div className="relative flex items-center gap-3">
      <div className="relative">
        <Handle id="top" type="target" position={Position.Top} className="!opacity-0 !pointer-events-none" />
        <Handle id="left" type="target" position={Position.Left} className="!opacity-0 !pointer-events-none" />
        <Handle id="bottom" type="source" position={Position.Bottom} className="!opacity-0 !pointer-events-none" />
        <Handle id="right" type="source" position={Position.Right} className="!opacity-0 !pointer-events-none" />

        <div
          className={`w-14 h-14 border border-dashed bg-white rounded-xl flex items-center justify-center shadow-sm transition-all ${
            isSelected ? 'border-[#0073F6]' : ''
          }`}
          style={{ borderColor: isSelected ? '#0073F6' : '#00A843' }}
        >
          <div className="w-12 h-12 rounded-lg border border-green-700 flex items-center justify-center">
            <Zap className="w-4 h-4 text-green-700" strokeWidth={2.5} fill="white" />
          </div>
        </div>
      </div>

      <span className="text-[12px] font-semibold text-slate-700 whitespace-nowrap">
        Live Processing
      </span>
    </div>
  );
}