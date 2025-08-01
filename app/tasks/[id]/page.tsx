'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import TaskForm, { Task } from '../../../components/TaskForm';
import { api } from '../../../lib/api';

export default function EditTaskPage() {
  const { id } = useParams();
  const router = useRouter();
  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTask = async () => {
      try {
        const response = await api.get(`/tasks/${id}`);
        setTask(response.data as Task);
      } catch (err) {
        console.error('Error fetching task:', err);
        setError('Failed to load task');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchTask();
    }
  }, [id]);

  const updateTask = async (data: Task) => {
    await api.put(`/tasks/${id}`, data);
    router.push('/tasks');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#15181C] flex items-center justify-center">
        <div className="text-white">Loading task...</div>
      </div>
    );
  }

  if (error || !task) {
    return (
      <div className="min-h-screen bg-[#15181C] flex items-center justify-center">
        <div className="text-red-400">{error || 'Task not found'}</div>
      </div>
    );
  }

  return (
    <TaskForm 
      initial={{ 
        id: task.id,
        title: task.title, 
        color: task.color 
      }} 
      onSubmit={updateTask} 
    />
  );
}