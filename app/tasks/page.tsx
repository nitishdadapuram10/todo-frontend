'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { api } from '../../lib/api';
import TaskCard, { Task } from '../../components/TaskCard';

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    api.get<Task[]>('/tasks').then(res => setTasks(res.data || []));
  }, []);

  const toggle = async (t: Task) => {
    await api.put(`/tasks/${t.id}`, { ...t, completed: !t.completed });
    setTasks(list =>
      list.map(x => (x.id === t.id ? { ...x, completed: !x.completed } : x))
    );
  };

  const remove = async (t: Task) => {
    if (!confirm('Delete this task?')) return;
    await api.delete(`/tasks/${t.id}`);
    setTasks(list => list.filter(x => x.id !== t.id));
  };

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.completed).length;

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-white">
      <div className="w-[736px] mx-auto py-8 px-6">
        {/* Create Task Button */}
        <div className="mb-8">
          <Link
            href="/tasks/new"
            className="
              w-full flex items-center justify-center gap-2
              bg-[#1E6F9F] hover:bg-[#4EA8DE] 
              text-white font-medium py-4 px-6 rounded-lg
              transition-colors duration-200
            "
          >
            Create Task
            <svg 
              width="16" 
              height="16" 
              viewBox="0 0 16 16" 
              fill="none" 
              className="text-white"
            >
              <path 
                d="M7.98828 1V15M1 8H15" 
                stroke="currentColor" 
                strokeWidth="1.5" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>

        {/* Stats */}
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-2">
            <span className="text-[#4EA8DE] font-bold text-sm">Tasks</span>
            <span className="bg-[#333] text-white text-xs px-2 py-1 rounded-full">
              {totalTasks}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[#8284FA] font-bold text-sm">Completed</span>
            <span className="bg-[#333] text-white text-xs px-2 py-1 rounded-full">
              {completedTasks === 0 ? '0' : `${completedTasks} de ${totalTasks}`}
            </span>
          </div>
        </div>

        {/* Content */}
        {totalTasks === 0 ? (
          <div>
            {/* Separator line */}
            <div className="border-t border-[#333333] mb-16"></div>
            
            <div className="text-center py-16">
              <div className="mb-4">
              <svg 
                width="56" 
                height="56" 
                viewBox="0 0 56 56" 
                fill="none" 
                className="mx-auto text-[#333]"
              >
                <path 
                  d="M14 8.75C14 6.675 15.675 5 17.75 5H31.5L42 15.5V47.25C42 49.325 40.325 51 38.25 51H17.75C15.675 51 14 49.325 14 47.25V8.75Z" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                />
                <path 
                  d="M31.5 5V15.5H42" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                />
                <path 
                  d="M21 28H35" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                />
                <path 
                  d="M21 35H35" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                />
                <path 
                  d="M21 21H28" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <p className="text-[#808080] text-lg font-bold mb-2">
              You don't have any tasks registered yet.
            </p>
            <p className="text-[#808080]">
              Create tasks and organize your to-do items.
            </p>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {tasks.map(t => (
              <TaskCard
                key={t.id}
                task={t}
                onToggle={() => toggle(t)}
                onDelete={() => remove(t)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}