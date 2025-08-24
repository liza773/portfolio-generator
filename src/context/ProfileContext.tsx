// src/context/ProfileContext.tsx

import { createContext, useContext, useEffect, useState } from 'react';
import type { ProfileData } from '../types/profile';

type ProfileContextType = {
  profiles: ProfileData[];
  addProfile: (p: Omit<ProfileData, 'id'>) => void;
  updateProfile: (id: string, data: Partial<ProfileData>) => void;
  getProfile: (id: string) => ProfileData | undefined;
};

const ProfileContext = createContext<ProfileContextType | null>(null);
export const useProfiles = () => useContext(ProfileContext)!;

export function ProfileProvider({ children }: { children: React.ReactNode }) {
  const [profiles, setProfiles] = useState<ProfileData[]>([]);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('profiles');
    if (saved) setProfiles(JSON.parse(saved));
  }, []);

  // Save to localStorage whenever profiles change
  useEffect(() => {
    localStorage.setItem('profiles', JSON.stringify(profiles));
  }, [profiles]);

  // Add a new profile
  const addProfile = (p: Omit<ProfileData, 'id'>) => {
    const newProfile = { ...p, id: crypto.randomUUID() };
    setProfiles((prev) => [...prev, newProfile]);
  };

  // Update existing profile
  const updateProfile = (id: string, data: Partial<ProfileData>) => {
    setProfiles((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...data } : p))
    );
  };

  // Get profile by ID
  const getProfile = (id: string) => profiles.find((p) => p.id === id);

  return (
    <ProfileContext.Provider
      value={{ profiles, addProfile, updateProfile, getProfile }}
    >
      {children}
    </ProfileContext.Provider>
  );
}
