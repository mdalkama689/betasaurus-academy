import { useState, useEffect } from 'react';
import { CertificateSettings } from '../types';

const DEFAULT_SETTINGS: CertificateSettings = {
  companyName: 'WSCUBE TECH',
  tagline: 'Upskilling Bharat',
  logoUrl: 'https://i.ibb.co/6r3bM2Q/wscube-tech-logo.png',
  founderName: 'Kushagra Bhatia',
  founderTitle: 'Founder\nWsCube Tech',
  directorName: 'Bhagirath Giri',
  directorTitle: 'Director, Jaipur Center\nWsCube Tech',
  signatureUrl: 'https://i.ibb.co/svYvR6x/signature.png',
  sealUrl: 'https://i.ibb.co/jLzVdCM/seal.png',
  verifyUrl: 'www.wscubetech.com/verify-certificate',
  gradeInfo: 'Grade: A+ ≥ 90%, A: 75-89%, B+: 65-74%, B: 50-64%',
  primaryColor: '#085C9C',
  secondaryColor: '#FF69B4',
  textColor: '#374151',
  backgroundColor: '#ffffff',
};

const SETTINGS_STORAGE_KEY = 'betasaurusAcademySettings';

/**
 * Custom hook for managing and persisting certificate settings.
 *
 * This hook handles the state for certificate branding, loading saved settings
 * from localStorage on initial render, and saving any changes back to
 * localStorage automatically.
 *
 * @returns An object containing the current `settings` and a `setSettings` function to update them.
 */
export const useSettings = () => {
  const [settings, setSettings] = useState<CertificateSettings>(() => {
    try {
      const savedSettings = localStorage.getItem(SETTINGS_STORAGE_KEY);
      if (savedSettings) {
        // Ensure that old settings with extra fields don't pollute the new structure
        const parsed = JSON.parse(savedSettings);
        const cleanSettings: Partial<CertificateSettings> = {};
        Object.keys(DEFAULT_SETTINGS).forEach(key => {
          if (parsed[key] !== undefined) {
            (cleanSettings as any)[key] = parsed[key];
          }
        });
        return { ...DEFAULT_SETTINGS, ...cleanSettings };
      }
    } catch (error) {
      console.error('Failed to parse settings from localStorage', error);
    }
    return DEFAULT_SETTINGS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
    } catch (error) {
      console.error('Failed to save settings to localStorage', error);
    }
  }, [settings]);

  return { settings, setSettings };
};