import { useState, useEffect, useCallback } from 'react';
import { AttendanceData, DailyAttendance, Holiday } from '../types';
import { HOLIDAYS_DATA } from '../constants';

const ATTENDANCE_STORAGE_KEY = 'betasaurusAttendance';

/**
 * Custom hook for managing and persisting student attendance data.
 *
 * This hook handles loading and saving attendance records to localStorage.
 * It provides functions to get and set attendance for a specific day,
 * and to retrieve a list of holidays for a given month.
 *
 * @returns An object with attendance data and functions to interact with it.
 */
export const useAttendance = () => {
  const [attendanceData, setAttendanceData] = useState<AttendanceData>(() => {
    try {
      const saved = localStorage.getItem(ATTENDANCE_STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch (error) {
      console.error("Failed to parse attendance data from localStorage", error);
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem(ATTENDANCE_STORAGE_KEY, JSON.stringify(attendanceData));
  }, [attendanceData]);

  const getAttendanceForDay = useCallback((date: string): DailyAttendance | undefined => {
    return attendanceData[date];
  }, [attendanceData]);

  const setAttendanceForDay = useCallback((date: string, dailyAttendance: DailyAttendance) => {
    setAttendanceData(prev => ({
      ...prev,
      [date]: dailyAttendance,
    }));
  }, []);
  
  const getHolidaysForMonth = useCallback((year: number, month: number): Holiday[] => {
    const monthStr = String(month + 1).padStart(2, '0');
    const yearStr = String(year);
    return HOLIDAYS_DATA.filter(h => h.date.startsWith(`${yearStr}-${monthStr}`));
  }, []);

  return { attendanceData, getAttendanceForDay, setAttendanceForDay, getHolidaysForMonth };
};