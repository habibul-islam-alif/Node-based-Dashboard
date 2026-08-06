import { Handle, Position, type NodeProps } from '@xyflow/react';
import { Calendar, User, UserPlus, Flag } from 'lucide-react';

type AttrData = {
  icon: 'date' | 'assignee' | 'team' | 'priority';
};

const items = {
  date: { Icon: Calendar, label: 'Due date', color: '#0073F6' },
  assignee: { Icon: User, label: 'Assignee', color: '#7C3AED' },
  team: { Icon: UserPlus, label: 'Add team', color: '#00A843' },
  priority: { Icon: Flag, label: 'Priority', color: '#FF8A00' },
};

export default function EntryAttributesNode({ data }: NodeProps) {
  const d = data as unknown as AttrData;
  const { Icon, label, color } = items[d.icon];

  return (
    <div className="relative">
      <Handle type="target" position={Position.Left} className="bg-white! border-slate-300! w-2! h-2!" />
      <Handle type="source" position={Position.Right} className="bg-white! border-slate-300! w-2! h-2!" />
      <div className="flex flex-col items-center gap-1.5">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center"
          style={{ backgroundColor: `${color}1A` }}
        >
          <Icon className="w-4 h-4" style={{ color }} strokeWidth={2.2} />
        </div>
        <span className="text-[10px] font-medium text-slate-600 whitespace-nowrap">
          {label}
        </span>
      </div>
    </div>
  );
}
