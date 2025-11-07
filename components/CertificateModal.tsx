import React from 'react';
import { Student } from '../types';
import Card from './Card';
import { useSettings } from '../hooks/useSettings';

interface CertificateModalProps {
  student: Student | null;
  onClose: () => void;
}

const CertificateModal: React.FC<CertificateModalProps> = ({ student, onClose }) => {
  const { settings } = useSettings();
  
  if (!student) return null;

  const getGrade = (progress: number): string => {
    if (progress >= 90) return 'A+';
    if (progress >= 75) return 'A';
    if (progress >= 65) return 'B+';
    if (progress >= 50) return 'B';
    return 'C';
  };

  const grade = getGrade(student.progress);

  const handlePrint = () => {
    window.print();
  };
  
  const handleContentClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  const renderTitleWithBreaks = (title: string) => {
    return title.split('\n').map((line, index, arr) => (
      <React.Fragment key={index}>
        {line}
        {index < arr.length - 1 && <br />}
      </React.Fragment>
    ));
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    try {
        // Use a timezone that doesn't cause off-by-one day errors
        const date = new Date(dateString + 'T00:00:00');
        return date.toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            timeZone: 'UTC',
        });
    } catch (e) {
        return dateString;
    }
  };


  return (
    <div
      className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in print:hidden"
      onClick={onClose}
    >
      <Card
        className="w-full max-w-4xl max-h-[90vh] flex flex-col !p-0"
        onClick={handleContentClick}
      >
        <div className="flex justify-between items-center p-4 border-b border-slate-700">
          <h2 className="text-xl font-bold text-sky-400">Certificate Preview</h2>
          <div>
            <button
              onClick={handlePrint}
              className="mr-4 px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white rounded-lg font-semibold transition-colors text-sm"
            >
              Print
            </button>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white transition-colors"
              aria-label="Close modal"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
        <div className="p-2 overflow-y-auto bg-slate-200">
          <div 
              id="certificate-content" 
              className="printable-area aspect-[1/1.414] w-full max-w-full mx-auto p-8 relative font-serif border-8"
              style={{
                backgroundColor: settings.backgroundColor,
                color: settings.textColor,
                borderColor: `${settings.primaryColor}33`,
                backgroundImage: "url('data:image/svg+xml,%3Csvg width=\"100\" height=\"100\" viewBox=\"0 0 100 100\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cpath d=\"M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63-9c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm-52-24c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM9 86c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zm1-68c0-1.105-.895-2-2-2s-2 .895-2 2 .895 2 2 2 2-.895 2-2zm76 56c0-1.105-.895-2-2-2s-2 .895-2 2 .895 2 2 2 2-.895 2-2zM28 85c0-1.105-.895-2-2-2s-2 .895-2 2 .895 2 2 2 2-.895 2-2zm-12-6c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM80 94c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zm10-54c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM52 9c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM33 3c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zm34 94c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM98 62c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM69 1c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23e0f2fe' fill-opacity='0.2' fill-rule='evenodd'/%3E%3C/svg%3E')"
          }}>
            <div className="text-right text-xs text-gray-500 mb-8">
              <p>Issued: {formatDate(student.issueDate)}</p>
              <p>Reg. ID: {student.studentId}</p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center gap-2 h-10 mb-2">
                {settings.logoUrl && <img src={settings.logoUrl} alt="Company Logo" className="h-full" />}
                <span className="text-lg font-semibold tracking-wider" style={{ color: settings.textColor }}>{settings.companyName}</span>
              </div>
              <p className="text-xs text-gray-500 mb-10">{settings.tagline}</p>
              
              <h1 className="text-5xl font-bold tracking-widest" style={{ color: settings.textColor }}>CERTIFICATE</h1>
              <p className="text-lg mt-2 text-gray-600">OF COMPLETION</p>
              
              <p className="mt-12 text-sm text-gray-500">THIS IS TO CERTIFY</p>
              <p className="text-3xl font-bold mt-2" style={{ color: settings.primaryColor }}>{student.name}</p>
              <p className="mt-4 text-sm text-gray-600">has successfully completed with honors</p>
              <p className="text-2xl font-semibold mt-1" style={{ color: settings.textColor }}>{student.programName}</p>
              <p className="mt-2 text-sm text-gray-500">From {formatDate(student.termStartDate)} to {formatDate(student.termEndDate)}</p>
              
              <p className="mt-8 text-sm italic text-gray-500">"{student.certificateComment}"</p>

              <div className="flex justify-center mt-8">
                <div className="relative w-24 h-24">
                  <div className="absolute inset-0 rounded-full" style={{ backgroundColor: settings.secondaryColor }}></div>
                  <div className="absolute inset-1 rounded-full flex items-center justify-center" style={{ backgroundColor: settings.backgroundColor }}>
                    <span className="text-2xl font-bold" style={{ color: settings.secondaryColor }}>{grade}</span>
                  </div>
                  <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent border-t-[30px] border-t-gray-800 transform rotate-[15deg]"></div>
                  <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent border-t-[30px] border-t-gray-800 transform -rotate-[15deg]"></div>
                </div>
              </div>
            </div>

            <div className="mt-16 flex justify-between items-end">
              <div className="text-center w-1/3">
                {settings.signatureUrl && <img src={settings.signatureUrl} alt="Founder Signature" className="h-12 mx-auto mb-1" />}
                <p className="font-bold text-lg" style={{ color: settings.textColor }}>{settings.founderName}</p>
                <p className="text-sm text-gray-600 border-t-2 border-gray-300 pt-1">
                    {renderTitleWithBreaks(settings.founderTitle)}
                </p>
              </div>
              <div className="text-center w-1/3">
                {settings.sealUrl && <img src={settings.sealUrl} alt="Company Seal" className="w-20 h-20 mx-auto mb-2" />}
              </div>
              <div className="text-center w-1/3">
                <p className="font-bold text-lg" style={{ color: settings.textColor }}>{settings.directorName}</p>
                <p className="text-sm text-gray-600 border-t-2 border-gray-300 pt-1">
                    {renderTitleWithBreaks(settings.directorTitle)}
                </p>
              </div>
            </div>

            <div className="text-center mt-8 pt-4 border-t border-gray-200">
                <p className="text-xs" style={{ color: settings.primaryColor }}>Verify your certificate: {settings.verifyUrl}</p>
                <p className="text-xs text-gray-500 mt-1">{settings.gradeInfo}</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default CertificateModal;