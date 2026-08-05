import { type NodeProps } from '@xyflow/react';

type SD = { count?: number };

export default function SubmissionTaskNode({ data }: NodeProps) {
  const d = (data as unknown as SD) || {};
  const count = d.count ?? 5;

  return (
    <div className="relative">
      <div className="px-2.5 py-1 bg-gray-100 border border-gray-200 rounded-md inline-block">
        <span className="text-[13px] font-semibold text-[#0073F6] whitespace-nowrap">
          {count} New Submissions Task
        </span>
      </div>
    </div>
  );
}
