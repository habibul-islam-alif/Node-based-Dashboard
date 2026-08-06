import { Handle, Position, type NodeProps } from '@xyflow/react';
import { Users, User, Database } from 'lucide-react';

type TeamData = {
  icon: 'sync' | 'assignee' | 'metadata';
};

const icons = {
  sync: { Icon: Users, color: '#0073F6', bg: '#E6F1FE' },
  assignee: { Icon: User, color: '#7C3AED', bg: '#F3EEFF' },
  metadata: { Icon: Database, color: '#00A843', bg: '#E6F7EC' },
};

export default function TeamAttributesNode({ data }: NodeProps) {
  const d = data as unknown as TeamData;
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
