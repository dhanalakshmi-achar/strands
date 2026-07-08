import React, { createContext, useState } from 'react';

export const HairDataContext = createContext(null);

export function HairDataProvider({ children }) {
  const [hairProfile, setHairProfile] = useState({
    density: 'Medium',
    porosity: 'Unknown',
    scalpType: 'Normal/Dry',
    quizCompleted: false
  });

  const [diaryEntries, setDiaryEntries] = useState([]);

  const updateHairProfile = (newData) => {
    setHairProfile((prev) => ({ ...prev, ...newData }));
  };

  const addDiaryEntry = (entry) => {
    setDiaryEntries((prev) => [
      { id: Date.now().toString(), date: new Date().toISOString(), ...entry },
      ...prev
    ]);
  };

  return (
    <HairDataContext.Provider value={{ hairProfile, updateHairProfile, diaryEntries, addDiaryEntry }}>
      {children}
    </HairDataContext.Provider>
  );
}
