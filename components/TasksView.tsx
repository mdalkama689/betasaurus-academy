import React, { useState } from 'react';
import { DAILY_TASKS_DATA } from '../constants';
import { Task } from '../types';
import Card from './Card';

const TasksView: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>(DAILY_TASKS_DATA);

  const handleToggleTask = (taskId: number) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const completedTasks = tasks.filter(task => task.completed).length;
  const totalTasks = tasks.length;
  const progressPercentage = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  return (
    <div>
      <h2 className="text-3xl font-extrabold mb-6 text-white">Daily Tasks</h2>
      <Card className="mb-6">
        <h3 className="font-bold text-lg mb-2 text-sky-400">Your Progress</h3>
        <div className="w-full bg-slate-700 rounded-full h-4">
          <div
            className="bg-sky-500 h-4 rounded-full transition-all duration-500"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
        <p className="text-right mt-2 text-sm text-slate-400">{completedTasks} of {totalTasks} tasks completed</p>
      </Card>

      <div className="space-y-3">
        {tasks.map((task) => (
          <div
            key={task.id}
            onClick={() => handleToggleTask(task.id)}
            className="flex items-center p-4 bg-slate-800 border border-slate-700 rounded-lg cursor-pointer hover:bg-slate-700 transition-colors"
          >
            <div className={`w-6 h-6 rounded-md flex-shrink-0 flex items-center justify-center border-2 ${task.completed ? 'bg-sky-500 border-sky-500' : 'border-slate-500'}`}>
              {task.completed && (
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
                </svg>
              )}
            </div>
            <span className={`ml-4 ${task.completed ? 'line-through text-slate-500' : 'text-slate-200'}`}>
              {task.text}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TasksView;
