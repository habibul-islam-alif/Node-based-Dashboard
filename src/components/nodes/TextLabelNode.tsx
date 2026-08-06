import { Handle, Position, type NodeProps } from '@xyflow/react';

type TextData = {
  label: string;
};

export default function TextLabelNode({ data }: NodeProps) {
  const d = data as unknown as TextData;

  return (
    <div className="relative">
      <Handle
        id="right"
        type="source"
        position={Position.Right}
        className="opacity-0! pointer-events-none!"
      />
      <div className="px-2.5 py-1 bg-gray-100 border border-gray-200 rounded-md inline-block">
        <span className="text-[13px] font-semibold text-[#0073F6] whitespace-nowrap">
          {d.label}
        </span>
      </div>
    </div>
  );
}