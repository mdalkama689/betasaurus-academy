import React, { useState, useEffect } from 'react';
import { Student } from '../types';
import Card from './Card';

interface StudentModalProps {
  student: Student | null;
  onClose: () => void;
  onSave: (student: Partial<Student>) => void;
}

const FormSection: React.FC<{title: string, children: React.ReactNode}> = ({ title, children }) => (
    <fieldset className="border-t border-slate-700 pt-4 mt-4">
        <legend className="text-lg font-semibold text-slate-300 px-2 -ml-2">{title}</legend>
        <div className="space-y-4 pt-2">
            {children}
        </div>
    </fieldset>
);

const StudentModal: React.FC<StudentModalProps> = ({ student, onClose, onSave }) => {
  const defaultState: Partial<Student> = {
    name: '',
    email: '',
    mobile: '',
    address: '',
    enrollmentDate: new Date().toISOString().split('T')[0],
    progress: 0,
    tasksCompleted: 0,
    totalTasks: 20,
    programName: 'Digital Marketing with AI',
    termStartDate: '2024-01-01',
    termEndDate: '2024-08-31',
    issueDate: new Date().toISOString().split('T')[0],
    certificateComment: 'We found him/her pretty active and confident in assigned projects.',
  };

  const [formData, setFormData] = useState<Partial<Student>>(defaultState);

  useEffect(() => {
    if (student) {
      setFormData(student);
    } else {
      setFormData(defaultState);
    }
  }, [student]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const type = 'type' in e.target ? e.target.type : 'textarea';
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? parseInt(value, 10) || 0 : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };
  
  const handleContentClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  return (
    <div
      className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <Card
        className="w-full max-w-lg max-h-[90vh] flex flex-col"
        onClick={handleContentClick}
      >
        <h2 className="text-2xl font-bold text-sky-400 mb-6">{student ? 'Edit Student' : 'Add New Student'}</h2>
        <form onSubmit={handleSubmit} className="overflow-y-auto pr-2 -mr-4 space-y-4">
          
          <FormSection title="Personal Details">
            {student && (
                <div>
                <label htmlFor="studentId" className="block text-sm font-medium text-slate-400 mb-1">Student ID</label>
                <input type="text" id="studentId" name="studentId" value={formData.studentId} className="w-full bg-slate-800 border border-slate-700 rounded-md px-4 py-2 text-slate-400 cursor-not-allowed" readOnly />
                </div>
            )}
            <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-400 mb-1">Full Name</label>
                <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} className="w-full bg-slate-900 border border-slate-700 rounded-md px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-sky-500" required />
            </div>
            <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-400 mb-1">Email Address</label>
                <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} className="w-full bg-slate-900 border border-slate-700 rounded-md px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-sky-500" required />
            </div>
            <div>
                <label htmlFor="mobile" className="block text-sm font-medium text-slate-400 mb-1">Mobile Number</label>
                <input type="tel" id="mobile" name="mobile" value={formData.mobile} onChange={handleChange} className="w-full bg-slate-900 border border-slate-700 rounded-md px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-sky-500" />
            </div>
            <div>
                <label htmlFor="address" className="block text-sm font-medium text-slate-400 mb-1">Address</label>
                <textarea id="address" name="address" value={formData.address} onChange={handleChange} className="w-full bg-slate-900 border border-slate-700 rounded-md px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-sky-500" rows={2} />
            </div>
          </FormSection>

          <FormSection title="Course Details">
             <div>
                <label htmlFor="enrollmentDate" className="block text-sm font-medium text-slate-400 mb-1">Enrollment Date</label>
                <input type="date" id="enrollmentDate" name="enrollmentDate" value={formData.enrollmentDate} onChange={handleChange} className="w-full bg-slate-900 border border-slate-700 rounded-md px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-sky-500" required />
            </div>
            <div className="grid grid-cols-3 gap-4">
                <div>
                    <label htmlFor="progress" className="block text-sm font-medium text-slate-400 mb-1">Progress (%)</label>
                    <input type="number" id="progress" name="progress" value={formData.progress} onChange={handleChange} min="0" max="100" className="w-full bg-slate-900 border border-slate-700 rounded-md px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-sky-500" />
                </div>
                <div>
                    <label htmlFor="tasksCompleted" className="block text-sm font-medium text-slate-400 mb-1">Tasks Done</label>
                    <input type="number" id="tasksCompleted" name="tasksCompleted" value={formData.tasksCompleted} onChange={handleChange} min="0" className="w-full bg-slate-900 border border-slate-700 rounded-md px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-sky-500" />
                </div>
                <div>
                    <label htmlFor="totalTasks" className="block text-sm font-medium text-slate-400 mb-1">Total Tasks</label>
                    <input type="number" id="totalTasks" name="totalTasks" value={formData.totalTasks} onChange={handleChange} min="0" className="w-full bg-slate-900 border border-slate-700 rounded-md px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-sky-500" />
                </div>
            </div>
          </FormSection>
          
          <FormSection title="Certificate Details">
            <div>
              <label htmlFor="programName" className="block text-sm font-medium text-slate-400 mb-1">Program Name</label>
              <input type="text" id="programName" name="programName" value={formData.programName} onChange={handleChange} className="w-full bg-slate-900 border border-slate-700 rounded-md px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-sky-500" />
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label htmlFor="termStartDate" className="block text-sm font-medium text-slate-400 mb-1">Term Start Date</label>
                    <input type="date" id="termStartDate" name="termStartDate" value={formData.termStartDate} onChange={handleChange} className="w-full bg-slate-900 border border-slate-700 rounded-md px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-sky-500" />
                </div>
                <div>
                    <label htmlFor="termEndDate" className="block text-sm font-medium text-slate-400 mb-1">Term End Date</label>
                    <input type="date" id="termEndDate" name="termEndDate" value={formData.termEndDate} onChange={handleChange} className="w-full bg-slate-900 border border-slate-700 rounded-md px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-sky-500" />
                </div>
            </div>
            <div>
                <label htmlFor="issueDate" className="block text-sm font-medium text-slate-400 mb-1">Certificate Issue Date</label>
                <input type="date" id="issueDate" name="issueDate" value={formData.issueDate} onChange={handleChange} className="w-full bg-slate-900 border border-slate-700 rounded-md px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-sky-500" />
            </div>
            <div>
                <label htmlFor="certificateComment" className="block text-sm font-medium text-slate-400 mb-1">Personalized Comment</label>
                <textarea id="certificateComment" name="certificateComment" value={formData.certificateComment} onChange={handleChange} className="w-full bg-slate-900 border border-slate-700 rounded-md px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-sky-500" rows={2} />
            </div>
          </FormSection>

          <div className="flex justify-end gap-4 pt-4 sticky bottom-0 bg-slate-800 pb-2 -mb-2">
            <button type="button" onClick={onClose} className="px-6 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg font-semibold transition-colors">Cancel</button>
            <button type="submit" className="px-6 py-2 bg-sky-600 hover:bg-sky-500 text-white rounded-lg font-semibold transition-colors">Save</button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default StudentModal;