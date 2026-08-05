import { Handle, Position, type NodeProps } from '@xyflow/react';
import { FileText } from 'lucide-react';

export default function TaskQueueNode({ selected: isSelected }: NodeProps) {
  return (
    <div className="relative flex items-center gap-3">
      {/* Icon Box Container with Invisible Handles (right handle is moved out so the
          arrow starts AFTER the "Task Queue" text rather than from behind it) */}
      <div className="relative">
        <Handle id="top" type="target" position={Position.Top} className="!opacity-0 !pointer-events-none" />
        <Handle id="left" type="target" position={Position.Left} className="!opacity-0 !pointer-events-none" />
        <Handle id="bottom" type="source" position={Position.Bottom} className="!opacity-0 !pointer-events-none" />

        <div
          className={`w-14 h-14 border border-dashed border-blue-300 bg-gray-200 rounded-xl flex items-center justify-center shadow-sm transition-all ${
            isSelected ? 'border-[#0073F6]' : ''
          }`}
        >
          <div className="w-12 h-12 rounded-lg border border-blue-400 flex items-center justify-center">
            <FileText className="w-4 h-4 text-gray-700" strokeWidth={2.5} fill="white" />
          </div>
        </div>
      </div>

      {/* Floating Text Label */}
      <span className="text-[12px] font-semibold text-slate-700 whitespace-nowrap">
        Task Queue
      </span>

      {/* Right-source handle sits at the far right of the entire node (after the text)
          so outgoing arrows start after "Task Queue" rather than from behind it. */}
      <Handle
        id="right"
        type="source"
        position={Position.Right}
        className="!opacity-0 !pointer-events-none"
        style={{ right: -8 }}
      />
    </div>
  );
}