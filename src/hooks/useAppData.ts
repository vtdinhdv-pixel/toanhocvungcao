import { useState, useEffect } from 'react';
import { INITIAL_DATA, AppData } from '../types';

const STORAGE_KEY = 'toan_hoc_vung_cao_data';

export function useAppData() {
  const [data, setData] = useState<AppData>(() => {
    try {
      const savedData = localStorage.getItem(STORAGE_KEY);
      if (savedData) return JSON.parse(savedData);
    } catch (e) {
      console.error("Failed to parse saved data", e);
    }
    return INITIAL_DATA;
  });

  // Save data to LocalStorage
  useEffect(() => {
    if (data.settings.autoSave) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }
  }, [data]);

  const exportData = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `math_app_data_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importData = (file: File): Promise<boolean> => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const imported = JSON.parse(event.target?.result as string);
          setData(imported);
          resolve(true);
        } catch {
          resolve(false);
        }
      };
      reader.readAsText(file);
    });
  };

  return { data, setData, exportData, importData };
}
