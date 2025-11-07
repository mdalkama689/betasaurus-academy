import React, { useState } from 'react';
import Card from './Card';
import { useSettings } from '../hooks/useSettings';
import { CertificateSettings } from '../types';

interface InputFieldProps {
  label: string;
  name: keyof CertificateSettings;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
}

const InputField: React.FC<InputFieldProps> = ({ label, name, value, onChange, type = 'text' }) => (
    <div className={type === 'color' ? 'flex items-center gap-2' : ''}>
      <label htmlFor={name} className={`block text-sm font-medium text-slate-400 mb-1 ${type === 'color' ? 'mb-0' : ''}`}>{label}</label>
      <input
        type={type}
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        className={`w-full bg-slate-900 border border-slate-700 rounded-md px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-sky-500 ${type === 'color' ? 'h-10 p-1' : ''}`}
      />
    </div>
);

interface TextAreaFieldProps {
  label: string;
  name: keyof CertificateSettings;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  rows?: number;
}

const TextAreaField: React.FC<TextAreaFieldProps> = ({ label, name, value, onChange, rows = 3 }) => (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-slate-400 mb-1">{label}</label>
      <textarea
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        rows={rows}
        className="w-full bg-slate-900 border border-slate-700 rounded-md px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
      />
    </div>
);

const SettingsView: React.FC = () => {
  const { settings, setSettings } = useSettings();
  const [localSettings, setLocalSettings] = useState<CertificateSettings>(settings);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const inputName = name as keyof CertificateSettings;
    setLocalSettings(prev => ({ ...prev, [inputName]: value }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaveStatus('saving');
    setSettings(localSettings);
    setTimeout(() => {
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus('idle'), 2000);
    }, 1000);
  };
  
  return (
    <div>
      <h2 className="text-3xl font-extrabold mb-6 text-white">Application Settings</h2>
      <Card>
        <form onSubmit={handleSave}>
          <h3 className="text-2xl font-bold mb-6 text-sky-400 border-b border-slate-700 pb-4">Certificate Branding Customization</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
            
            <div className="space-y-4">
              <h4 className="font-semibold text-lg text-slate-200">Company Info</h4>
              <InputField label="Company Name" name="companyName" value={localSettings.companyName} onChange={handleChange} />
              <InputField label="Tagline" name="tagline" value={localSettings.tagline} onChange={handleChange} />
              <TextAreaField label="Grade Info Text" name="gradeInfo" value={localSettings.gradeInfo} onChange={handleChange} rows={2} />
              <InputField label="Verification URL" name="verifyUrl" value={localSettings.verifyUrl} onChange={handleChange} />
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-lg text-slate-200">Signatories</h4>
              <InputField label="Founder Name" name="founderName" value={localSettings.founderName} onChange={handleChange} />
              <TextAreaField label="Founder Title" name="founderTitle" value={localSettings.founderTitle} onChange={handleChange} rows={2}/>
              <InputField label="Director Name" name="directorName" value={localSettings.directorName} onChange={handleChange} />
              <TextAreaField label="Director Title" name="directorTitle" value={localSettings.directorTitle} onChange={handleChange} rows={2} />
            </div>

            <div className="md:col-span-2">
              <h4 className="font-semibold text-lg text-slate-200 mt-4">Assets</h4>
              <div className="space-y-4 mt-2">
                 <InputField label="Logo URL" name="logoUrl" value={localSettings.logoUrl} onChange={handleChange} />
                 <p className="text-xs text-slate-500 -mt-2">Hint: Use a public URL to an image (e.g., from a site like imgbb.com), or a Base64 encoded data URI.</p>
                 <InputField label="Seal URL" name="sealUrl" value={localSettings.sealUrl} onChange={handleChange} />
                 <InputField label="Signature Image URL" name="signatureUrl" value={localSettings.signatureUrl} onChange={handleChange} />
              </div>
            </div>

            <div className="md:col-span-2">
              <h4 className="font-semibold text-lg text-slate-200 mt-4">Colors</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-2">
                <InputField label="Primary" name="primaryColor" value={localSettings.primaryColor} onChange={handleChange} type="color" />
                <InputField label="Secondary" name="secondaryColor" value={localSettings.secondaryColor} onChange={handleChange} type="color" />
                <InputField label="Text" name="textColor" value={localSettings.textColor} onChange={handleChange} type="color" />
                <InputField label="Background" name="backgroundColor" value={localSettings.backgroundColor} onChange={handleChange} type="color" />
              </div>
            </div>
          </div>
          
          <div className="flex justify-end items-center gap-4 mt-8 pt-6 border-t border-slate-700">
            {saveStatus === 'saved' && <span className="text-green-400 text-sm">Settings saved successfully!</span>}
            <button 
              type="submit" 
              className="px-6 py-2 bg-sky-600 hover:bg-sky-500 text-white rounded-lg font-semibold transition-colors disabled:bg-slate-600 disabled:cursor-not-allowed"
              disabled={saveStatus === 'saving'}
            >
              {saveStatus === 'saving' ? 'Saving...' : 'Save Settings'}
            </button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default SettingsView;