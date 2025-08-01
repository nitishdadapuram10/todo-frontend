'use client';

import { useRouter } from 'next/navigation';
import TaskForm, { Task } from '../../../components/TaskForm';
import { api } from '../../../lib/api';

export default function NewTaskPage() {
  const router = useRouter();

  const create = async (data: Task) => {
    await api.post('/tasks', data);
    router.push('/tasks');
  };

  return <TaskForm onSubmit={create} />;
}