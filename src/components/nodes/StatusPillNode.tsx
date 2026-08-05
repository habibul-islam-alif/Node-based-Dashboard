import { Handle, Position, type NodeProps } from '@xyflow/react';
import { X, CheckCircle2 } from 'lucide-react';

type StatusData = {
  variant: 'orange' | 'green';
  count: number;
  label: string;
};

export default function StatusPillNode({ data }: NodeProps) {
  const d = data as unknown as StatusData;
  const isOrange = d.variant === 'orange';
  const bg = isOrange ? '#FF8A00' : '#00A843';

  return (
    <div className="relative">
      <Handle id="top" type="target" position={Position.Top} className="!opacity-0 !pointer-events-none" />
      <Handle id="bottom" type="source" position={Position.Bottom} className="!opacity-0 !pointer-events-none" />
      <Handle id="left" type="source" position={Position.Left} className="!opacity-0 !pointer-events-none" />
      <Handle id="right" type="source" position={Position.Right} className="!opacity-0 !pointer-events-none" />

      <div
        className="text-white px-4 py-2 rounded-full shadow-sm flex items-center gap-2 font-medium text-sm whitespace-nowrap"
        style={{ backgroundColor: bg }}
      >
        <div className="w-5 h-5 rounded flex items-center justify-center shrink-0">
          {isOrange ? (
            <div className="flex items-center justify-center gap-[1px]">
              <X className="w-4 h-4 text-white" strokeWidth={3} />
            </div>
          ) : (
            <CheckCircle2 className="w-3.5 h-3.5 text-white" strokeWidth={2.5} />
          )}
        </div>
        <span>
          {d.count} {d.label}
        </span>
      </div>
    </div>
  );
}