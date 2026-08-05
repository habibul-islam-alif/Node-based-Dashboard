import { Handle, Position, type NodeProps } from '@xyflow/react';
import { Calendar, User, Users, Flag, RefreshCw, Database, MessageCircle } from 'lucide-react';

type AttrData = {
  label: string;
  icon: 'calendar' | 'user' | 'users' | 'flag' | 'sync' | 'database' | 'message';
};

const icons = {
  calendar: Calendar,
  user: User,
  users: Users,
  flag: Flag,
  sync: RefreshCw,
  database: Database,
  message: MessageCircle,
};

export default function AttributeNode({ data }: NodeProps) {
  const d = data as unknown as AttrData;
  const Icon = icons[d.icon];

  return (
    <div className="relative flex flex-col items-center gap-1.5">
      {/* Icon Box Container with Center-Anchored Handles */}
      <div className="relative w-10 h-10 border border-gray-400 border-dashed bg-white rounded-xl flex items-center justify-center shadow-sm transition-all">
        <Handle id="top" type="target" position={Position.Top} className="!opacity-0 !pointer-events-none" />
        <Handle id="bottom" type="source" position={Position.Bottom} className="!opacity-0 !pointer-events-none" />
        <Handle id="left" type="target" position={Position.Left} className="!opacity-0 !pointer-events-none" />
        <Handle id="right" type="source" position={Position.Right} className="!opacity-0 !pointer-events-none" />

        <Icon className="w-4 h-4 text-gray-700" strokeWidth={2.5} fill="white" />
      </div>

      <span className="text-[10px] font-medium text-slate-600 whitespace-nowrap">
        {d.label}
      </span>
    </div>
  );
}