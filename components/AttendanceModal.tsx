import React, { useState, useEffect } from 'react';
import { Student, DailyAttendance, AttendanceStatus } from '../types';
import Card from './Card';

interface AttendanceModalProps {
  date: Date;
  students: Student[];
  initialAttendance: DailyAttendance;
  onClose: () => void;
  onSave: (dailyAttendance: DailyAttendance) => void;
}

const AttendanceModal: React.FC<AttendanceModalProps> = ({ date, students, initialAttendance, onClose, onSave }) => {
  const [attendance, setAttendance] = useState<DailyAttendance>(initialAttendance);
  
  useEffect(() => {
    setAttendance(initialAttendance);
  }, [initialAttendance]);

  const handleStatusChange = (studentId: number, status: AttendanceStatus) => {
    setAttendance(prev => ({
      ...prev,
      [studentId]: status,
    }));
  };
  
  const handleMarkAllPresent = () => {
    const allPresent: DailyAttendance = {};
    students.forEach(student => {
      allPresent[student.id] = 'Present';
    });
    setAttendance(allPresent);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(attendance);
  };

  const handleContentClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  const StatusButton: React.FC<{ studentId: number, status: AttendanceStatus, label: string, color: string }> = ({ studentId, status, label, color }) => {
    const isSelected = attendance[studentId] === status;
    return (
        <button
            type="button"
            onClick={() => handleStatusChange(studentId, status)}
            className={`px-3 py-1 text-xs font-semibold rounded-full border transition-all ${isSelected ? `${color} text-white` : 'border-slate-600 text-slate-400 hover:bg-slate-700'}`}
        >
            {label}
        </button>
    );
  };

  return (
    <div
      className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <Card
        className="w-full max-w-md max-h-[90vh] flex flex-col"
        onClick={handleContentClick}
      >
        <div className="flex justify-between items-center mb-4">
            <div>
                <h2 className="text-xl font-bold text-sky-400">Mark Attendance</h2>
                <p className="text-slate-400">{date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
            </div>
            <button onClick={handleMarkAllPresent} className="text-sm font-semibold text-sky-400 hover:text-sky-300">Mark All Present</button>
        </div>
        
        <form onSubmit={handleSubmit} className="flex-grow overflow-y-auto pr-2 -mr-4 space-y-3">
          {students.map(student => (
            <div key={student.id} className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg">
              <div className="flex items-center gap-3">
                <img src={student.avatar} alt={student.name} className="w-10 h-10 rounded-full"/>
                <span className="font-semibold text-slate-200">{student.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <StatusButton studentId={student.id} status="Present" label="P" color="bg-green-500 border-green-500" />
                <StatusButton studentId={student.id} status="Absent" label="A" color="bg-red-500 border-red-500" />
                <StatusButton studentId={student.id} status="Late" label="L" color="bg-yellow-500 border-yellow-500" />
              </div>
            </div>
          ))}
        </form>

        <div className="flex justify-end gap-4 pt-6 mt-4 border-t border-slate-700">
            <button type="button" onClick={onClose} className="px-6 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg font-semibold transition-colors">Cancel</button>
            <button type="button" onClick={handleSubmit} className="px-6 py-2 bg-sky-600 hover:bg-sky-500 text-white rounded-lg font-semibold transition-colors">Save</button>
        </div>
      </Card>
    </div>
  );
};

export default AttendanceModal;
