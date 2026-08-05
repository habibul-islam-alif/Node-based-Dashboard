import { Minus, Plus } from 'lucide-react';

interface ZoomControlsProps {
  zoom: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onReset: () => void;
}

export default function ZoomControls({ zoom, onZoomIn, onZoomOut, onReset }: ZoomControlsProps) {
  return (
    <div className="hidden md:flex absolute bottom-6 right-6 z-20 items-center gap-1 px-1.5 py-1.5 bg-white border border-slate-200 rounded-xl shadow-md">
      <button
        onClick={onZoomOut}
        className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center transition-colors"
      >
        <Minus className="w-4 h-4 text-slate-600" strokeWidth={2.5} />
      </button>
      <button
        onClick={onReset}
        className="px-2 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center transition-colors min-w-[56px]"
      >
        <span className="text-[12px] font-semibold text-slate-700">
          {Math.round(zoom * 100)}%
        </span>
      </button>
      <button
        onClick={onZoomIn}
        className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center transition-colors"
      >
        <Plus className="w-4 h-4 text-slate-600" strokeWidth={2.5} />
      </button>
    </div>
  );
}
