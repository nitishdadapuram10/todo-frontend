'use client';

import Link from 'next/link';

export interface Task {
  id: number;
  title: string;
  color: string;
  completed: boolean;
}

interface Props {
  task: Task;
  onToggle(): void;
  onDelete(): void;
}

// Map of your color names to their exact hex values
const COLOR_HEX: Record<string,string> = {
  red:    '#EF4444',
  orange: '#F97316',
  yellow: '#FACC15',
  green:  '#4ADE80',
  blue:   '#3B82F6',
  indigo: '#6366F1',
  purple: '#A855F7',
  pink:   '#EC4899',
  amber:  '#C79954',
};

export default function TaskCard({ task, onToggle, onDelete }: Props) {
  // Convert the hex code into an rgba string with 10% opacity
  const hex = COLOR_HEX[task.color] || '#1F2937';
  const backgroundColor = hex.replace(
    /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i,
    (_match, r, g, b) =>
      `rgba(${parseInt(r, 16)},${parseInt(g, 16)},${parseInt(b, 16)},0.1)`
  );

  return (
    <div
      style={{ backgroundColor }}
      className="
        w-[736px]                  /* match panel width */
        border border-[#2A2E36]     /* subtle border */
        rounded-lg                 /* 12px radius */
        p-4                        /* 16px padding */
        flex items-center justify-between
        hover:bg-[#242F3D]         /* hover lifts to a slightly lighter dark */
        transition
        mx-auto                    /* center in container */
      "
    >
      {/* Left: checkbox + title */}
      <div className="flex items-center gap-4">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={e => {
            e.stopPropagation();
            onToggle();
          }}
          className="
            h-5 w-5
            text-[#2563EB]            /* blue check */
            bg-[#0D0D0D]              /* page-dark bg for the box */
            border border-[#2A2E36]   /* match card border */
            rounded
            focus:ring-2 focus:ring-[#2563EB]
          "
        />
        <Link
          href={`/tasks/${task.id}`}
          className={`
            truncate
            ${task.completed ? 'line-through opacity-50' : ''}
            cursor-pointer
          `}
          style={{ color: COLOR_HEX[task.color] }}
        >
          {task.title}
        </Link>
      </div>

      {/* Right: delete icon */}
      <button
        onClick={e => {
          e.stopPropagation();
          onDelete();
        }}
        className="text-gray-400 hover:text-red-500 p-2 rounded transition"
      >
        🗑️
      </button>
    </div>
  );
}