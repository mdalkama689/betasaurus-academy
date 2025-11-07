import React, { useState, useMemo, useEffect } from 'react';
import { Student, DailyAttendance } from '../types';
import { useAttendance } from '../hooks/useAttendance';
import Card from './Card';
import AttendanceModal from './AttendanceModal';
import { STUDENTS_DATA } from '../constants';

// Helper to get student data from localStorage, with fallback
const useStudents = () => {
  const [students, setStudents] = useState<Student[]>([]);
  useEffect(() => {
    try {
        const savedStudents = localStorage.getItem('students');
        setStudents(savedStudents ? JSON.parse(savedStudents) : STUDENTS_DATA);
    } catch (error) {
        console.error("Error reading students from localStorage", error);
        setStudents(STUDENTS_DATA);
    }
  }, []);
  return students;
};


const AttendanceView: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  
  const students = useStudents();
  const { attendanceData, setAttendanceForDay, getHolidaysForMonth } = useAttendance();
  
  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();

  const holidays = useMemo(() => getHolidaysForMonth(currentYear, currentMonth), [getHolidaysForMonth, currentYear, currentMonth]);

  const calendarGrid = useMemo(() => {
    const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const grid: (Date | null)[] = Array(firstDayOfMonth).fill(null);
    for (let day = 1; day <= daysInMonth; day++) {
      grid.push(new Date(currentYear, currentMonth, day));
    }
    return grid;
  }, [currentYear, currentMonth]);

  const handleDateClick = (date: Date) => {
    if (date > new Date()) return; // Disable future dates
    setSelectedDate(date);
    setIsModalOpen(true);
  };

  const handleSaveAttendance = (date: Date, dailyAttendance: DailyAttendance) => {
    const dateString = date.toISOString().split('T')[0];
    setAttendanceForDay(dateString, dailyAttendance);
    setIsModalOpen(false);
  };
  
  const changeMonth = (offset: number) => {
    setCurrentDate(prev => {
        const newDate = new Date(prev);
        newDate.setMonth(newDate.getMonth() + offset);
        return newDate;
    });
  };

  const getDayStatus = (date: Date | null): { bgColor: string; textColor: string; isClickable: boolean; tooltip: string } => {
    if (!date) return { bgColor: 'bg-slate-800/50', textColor: '', isClickable: false, tooltip: '' };

    const dateString = date.toISOString().split('T')[0];
    const today = new Date();
    today.setHours(0,0,0,0);
    
    if (date > today) return { bgColor: 'bg-slate-800/50', textColor: 'text-slate-600', isClickable: false, tooltip: 'Future date' };
    
    if (holidays.some(h => h.date === dateString)) return { bgColor: 'bg-indigo-600/30', textColor: 'text-indigo-300', isClickable: false, tooltip: holidays.find(h => h.date === dateString)?.name || 'Holiday' };
    
    const dayAttendance = attendanceData[dateString];
    if (dayAttendance && Object.keys(dayAttendance).length > 0) {
      const total = students.length;
      const present = Object.values(dayAttendance).filter(s => s === 'Present' || s === 'Late').length;
      const percentage = total > 0 ? (present / total) * 100 : 0;
      let color = 'bg-green-500/20';
      if (percentage < 75) color = 'bg-yellow-500/20';
      if (percentage < 50) color = 'bg-red-500/20';
      return { bgColor: color, textColor: 'text-slate-200', isClickable: true, tooltip: `${present}/${total} present` };
    }
    
    return { bgColor: 'bg-slate-700/50 hover:bg-slate-600', textColor: 'text-slate-300', isClickable: true, tooltip: 'Mark attendance' };
  };

  const studentStats = useMemo(() => {
    return students.map(student => {
        let present = 0, absent = 0, late = 0;
        for (let day = 1; day <= new Date(currentYear, currentMonth + 1, 0).getDate(); day++) {
            const dateStr = new Date(currentYear, currentMonth, day).toISOString().split('T')[0];
            const status = attendanceData[dateStr]?.[student.id];
            if (status === 'Present') present++;
            if (status === 'Absent') absent++;
            if (status === 'Late') late++;
        }
        return { ...student, present, absent, late };
    });
  }, [students, attendanceData, currentYear, currentMonth]);

  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div>
        <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-extrabold text-white">Attendance Tracker</h2>
            <div className="flex items-center gap-4">
                <button onClick={() => changeMonth(-1)} className="p-2 rounded-md bg-slate-700 hover:bg-slate-600 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                </button>
                <h3 className="text-xl font-bold w-40 text-center text-sky-400">
                    {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
                </h3>
                <button onClick={() => changeMonth(1)} className="p-2 rounded-md bg-slate-700 hover:bg-slate-600 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </button>
            </div>
        </div>

        <Card>
            <div className="grid grid-cols-7 gap-1 text-center font-semibold text-slate-400 mb-2">
                {weekdays.map(day => <div key={day}>{day}</div>)}
            </div>
            <div className="grid grid-cols-7 gap-1">
                {calendarGrid.map((date, index) => {
                    const { bgColor, textColor, isClickable, tooltip } = getDayStatus(date);
                    return (
                        <div key={index} className={`relative group h-16 md:h-20 rounded-md transition-colors ${bgColor} ${isClickable ? 'cursor-pointer' : ''}`} onClick={() => date && isClickable && handleDateClick(date)}>
                            <span className={`absolute top-2 left-2 text-sm font-semibold ${textColor}`}>
                                {date?.getDate()}
                            </span>
                            {tooltip && <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-max p-2 bg-slate-900 text-slate-300 text-xs rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none">{tooltip}</div>}
                        </div>
                    );
                })}
            </div>
        </Card>

        <Card className="mt-6">
            <h3 className="text-xl font-bold text-sky-400 mb-4">Monthly Summary</h3>
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="text-xs text-slate-400 uppercase bg-slate-800/50">
                        <tr>
                            <th scope="col" className="px-6 py-3">Student</th>
                            <th scope="col" className="px-6 py-3 text-center">Present</th>
                            <th scope="col" className="px-6 py-3 text-center">Absent</th>
                            <th scope="col" className="px-6 py-3 text-center">Late</th>
                        </tr>
                    </thead>
                    <tbody>
                        {studentStats.map(student => (
                            <tr key={student.id} className="border-b border-slate-700 hover:bg-slate-800/30">
                                <th scope="row" className="px-6 py-4 font-medium text-slate-200 whitespace-nowrap flex items-center gap-3">
                                    <img src={student.avatar} alt={student.name} className="w-8 h-8 rounded-full"/>
                                    {student.name}
                                </th>
                                <td className="px-6 py-4 text-center text-green-400 font-semibold">{student.present}</td>
                                <td className="px-6 py-4 text-center text-red-400 font-semibold">{student.absent}</td>
                                <td className="px-6 py-4 text-center text-yellow-400 font-semibold">{student.late}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </Card>
        
        {isModalOpen && selectedDate && (
            <AttendanceModal
                date={selectedDate}
                students={students}
                initialAttendance={attendanceData[selectedDate.toISOString().split('T')[0]] || {}}
                onClose={() => setIsModalOpen(false)}
                onSave={(dailyAttendance) => handleSaveAttendance(selectedDate, dailyAttendance)}
            />
        )}
    </div>
  );
};

export default AttendanceView;
