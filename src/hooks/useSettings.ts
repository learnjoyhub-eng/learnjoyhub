import { useState, useEffect } from 'react';
import type { GameSettings } from '../types';
import { getSettings, saveSettings, DEFAULT_SETTINGS } from '../utils/localStorage';

const SETTINGS_EVENT = 'learnjoy-settings-change';

export const useSettings = () => {
  const [settings, setSettings] = useState<GameSettings>(DEFAULT_SETTINGS);

  useEffect(() => {
    const loadSettings = () => {
      setSettings(getSettings());
    };

    loadSettings();
    // Other components (e.g. the header grade switcher) announce changes so open menus update at once.
    window.addEventListener(SETTINGS_EVENT, loadSettings);
    return () => window.removeEventListener(SETTINGS_EVENT, loadSettings);
  }, []);

  const updateSettings = (newSettings: GameSettings) => {
    setSettings(newSettings);
    saveSettings(newSettings);
    window.dispatchEvent(new Event(SETTINGS_EVENT));
  };

  return { settings, updateSettings };
};
