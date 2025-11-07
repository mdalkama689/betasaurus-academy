import React, { useState, useEffect } from 'react';
import { STUDENTS_DATA } from '../constants';
import { Student } from '../types';
import Card from './Card';
import StudentModal from './StudentModal';
import CertificateModal from './CertificateModal';

const ProgressBar: React.FC<{ value: number }> = ({ value }) => (
    <div>
        <div className="flex justify-between mb-1">
            <span className="text-xs font-medium text-slate-400">Course Progress</span>
            <span className="text-xs font-medium text-slate-300">{value}%</span>
        </div>
        <div className="w-full bg-slate-700 rounded-full h-2">
            <div className="bg-sky-500 h-2 rounded-full" style={{ width: `${value}%` }}></div>
        </div>
    </div>
);

const StudentCard: React.FC<{ student: Student, onEdit: (student: Student) => void, onDelete: (studentId: number) => void, onCertificate: (student: Student) => void }> = ({ student, onEdit, onDelete, onCertificate }) => (
    <Card className="flex flex-col h-full">
        <div>
            <div className="flex items-start mb-4">
                <img src={student.avatar} alt={student.name} className="w-16 h-16 rounded-full mr-4 border-2 border-slate-600"/>
                <div className="flex-1">
                    <h3 className="text-lg font-bold text-slate-100">{student.name}</h3>
                    <p className="text-xs font-mono bg-slate-700/50 text-sky-300 inline-block px-2 py-0.5 rounded">{student.studentId}</p>
                    <p className="text-xs text-slate-500 mt-1">Enrolled: {student.enrollmentDate}</p>
                </div>
            </div>
            
            <div className="space-y-2 text-sm mb-4">
                <p className="flex items-center gap-2 text-slate-300">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-slate-500 shrink-0" viewBox="0 0 20 20" fill="currentColor"><path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" /><path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" /></svg>
                    <a href={`mailto:${student.email}`} className="text-sky-400 hover:underline truncate" title={student.email}>{student.email}</a>
                </p>
                <p className="flex items-center gap-2 text-slate-300">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-slate-500 shrink-0" viewBox="0 0 20 20" fill="currentColor"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" /></svg>
                    <a href={`tel:${student.mobile}`} className="hover:underline">{student.mobile}</a>
                </p>
                 <p className="flex items-start gap-2 text-slate-400">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-slate-500 shrink-0 mt-0.5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" /></svg>
                    <span className="text-xs">{student.address}</span>
                </p>
            </div>
        </div>

        <div className="mt-auto space-y-4">
            <ProgressBar value={student.progress} />
            <div className="text-center text-sm text-slate-400">
                Tasks: {student.tasksCompleted} / {student.totalTasks} completed
            </div>
            <div className="flex justify-end gap-2 border-t border-slate-700 pt-4">
                <button onClick={() => onCertificate(student)} className="text-xs font-semibold text-slate-300 hover:text-green-400 py-1 px-3 rounded bg-slate-700 hover:bg-slate-600 transition-colors">Certificate</button>
                <button onClick={() => onEdit(student)} className="text-xs font-semibold text-slate-300 hover:text-sky-400 py-1 px-3 rounded bg-slate-700 hover:bg-slate-600 transition-colors">Edit</button>
                <button onClick={() => onDelete(student.id)} className="text-xs font-semibold text-slate-300 hover:text-red-400 py-1 px-3 rounded bg-slate-700 hover:bg-slate-600 transition-colors">Delete</button>
            </div>
        </div>
    </Card>
);

const StudentsView: React.FC = () => {
    const [students, setStudents] = useState<Student[]>(() => {
        try {
            const savedStudents = localStorage.getItem('students');
            return savedStudents ? JSON.parse(savedStudents) : STUDENTS_DATA;
        } catch (error) {
            console.error("Error reading students from localStorage", error);
            return STUDENTS_DATA;
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem('students', JSON.stringify(students));
        } catch (error) {
            console.error("Error saving students to localStorage", error);
        }
    }, [students]);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingStudent, setEditingStudent] = useState<Student | null>(null);
    const [certificateStudent, setCertificateStudent] = useState<Student | null>(null);


    const handleOpenModal = (student: Student | null = null) => {
        setEditingStudent(student);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingStudent(null);
    };

    const handleOpenCertificate = (student: Student) => {
        setCertificateStudent(student);
    };

    const handleCloseCertificate = () => {
        setCertificateStudent(null);
    };


    const handleSaveStudent = (studentToSave: Partial<Student>) => {
        if (studentToSave.id) {
            // Edit
            setStudents(students.map(s => s.id === studentToSave.id ? {...s, ...studentToSave} as Student : s));
        } else {
            // Add new
            const generateNewStudentId = (): string => {
                const prefix = 'BA/DM/2025-26/';
                if (students.length === 0) {
                    return `${prefix}001`;
                }

                const maxId = students.reduce((max, student) => {
                    const parts = student.studentId.split('/');
                    const idNumber = parseInt(parts[parts.length - 1], 10);
                    return isNaN(idNumber) ? max : Math.max(max, idNumber);
                }, 0);

                const newIdNumber = maxId + 1;
                const paddedId = String(newIdNumber).padStart(3, '0');

                return `${prefix}${paddedId}`;
            };

            const newStudent: Student = {
                id: Date.now(),
                studentId: generateNewStudentId(),
                avatar: `https://i.pravatar.cc/150?u=${Date.now()}`,
                name: studentToSave.name || '',
                email: studentToSave.email || '',
                mobile: studentToSave.mobile || '',
                address: studentToSave.address || '',
                enrollmentDate: studentToSave.enrollmentDate || new Date().toISOString().split('T')[0],
                progress: studentToSave.progress || 0,
                tasksCompleted: studentToSave.tasksCompleted || 0,
                totalTasks: studentToSave.totalTasks || 20,
                programName: studentToSave.programName || 'Digital Marketing with AI',
                termStartDate: studentToSave.termStartDate || '2024-01-01',
                termEndDate: studentToSave.termEndDate || '2024-08-31',
                issueDate: studentToSave.issueDate || new Date().toISOString().split('T')[0],
                certificateComment: studentToSave.certificateComment || 'We found him/her pretty active and confident in assigned projects.',
            };
            setStudents([...students, newStudent]);
        }
        handleCloseModal();
    };

    const handleDeleteStudent = (studentId: number) => {
        if (window.confirm('Are you sure you want to delete this student?')) {
            setStudents(students.filter(s => s.id !== studentId));
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-extrabold text-white">Student Management</h2>
                <button onClick={() => handleOpenModal()} className="bg-sky-600 text-white font-bold py-2 px-4 rounded-md hover:bg-sky-500 transition-colors flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                    </svg>
                    Add Student
                </button>
            </div>

            {students.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {students.map(student => (
                        <StudentCard key={student.id} student={student} onEdit={handleOpenModal} onDelete={handleDeleteStudent} onCertificate={handleOpenCertificate} />
                    ))}
                </div>
            ) : (
                <Card className="text-center py-12">
                    <h3 className="text-xl font-semibold text-slate-300">No Students Found</h3>
                    <p className="text-slate-500 mt-2 mb-4">Add your first student to get started.</p>
                    <button onClick={() => handleOpenModal()} className="bg-sky-600 text-white font-bold py-2 px-4 rounded-md hover:bg-sky-500 transition-colors">
                        Add Student
                    </button>
                </Card>
            )}

            {isModalOpen && (
                <StudentModal 
                    student={editingStudent} 
                    onClose={handleCloseModal} 
                    onSave={handleSaveStudent} 
                />
            )}
            <CertificateModal student={certificateStudent} onClose={handleCloseCertificate} />
        </div>
    );
};

export default StudentsView;