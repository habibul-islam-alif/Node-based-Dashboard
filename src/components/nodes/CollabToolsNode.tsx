import { Handle, Position, type NodeProps } from '@xyflow/react';
import { Users, MessageSquarePlus } from 'lucide-react';

type CollabData = {
  icon: 'team' | 'comment';
};

const icons = {
  team: { Icon: Users, color: '#0073F6', bg: '#E6F1FE' },
  comment: { Icon: MessageSquarePlus, color: '#7C3AED', bg: '#F3EEFF' },
};

export default function CollabToolsNode({ data }: NodeProps) {
  const d = data as unknown as CollabData;
  const { Icon, color, bg } = icons[d.icon];

  return (
    <div className="relative">
      <Handle type="target" position={Position.Left} className="bg-white! border-slate-300! w-2! h-2!" />
      <Handle type="source" position={Position.Right} className="bg-white! border-slate-300! w-2! h-2!" />
      <div
        className="w-10 h-10 rounded-full flex items-center justify-center shadow-sm"
        style={{ backgroundColor: bg }}
      >
        <Icon className="w-4 h-4" style={{ color }} strokeWidth={2.2} />
      </div>
    </div>
  );
}
