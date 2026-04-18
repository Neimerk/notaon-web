"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

interface StudyContextType {
  completedLessons: string[];
  lastLesson: string | null;
  markAsComplete: (lessonId: string) => void;
  setLastLesson: (lessonId: string) => void;
}

const StudyContext = createContext<StudyContextType | undefined>(undefined);

export function StudyProvider({ children }: { children: React.ReactNode }) {
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);
  const [lastLesson, setLastLessonState] = useState<string | null>(null);

  // Carrega do localStorage ao montar o componente
  useEffect(() => {
    const saved = localStorage.getItem("notaon_progress");
    if (saved) {
      const { completed, last } = JSON.parse(saved);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCompletedLessons(completed || []);
      setLastLessonState(last || null);
    }
  }, []);

  const markAsComplete = (id: string) => {
    setCompletedLessons((prev) => {
      const updated = prev.includes(id) ? prev : [...prev, id];
      localStorage.setItem("notaon_progress", JSON.stringify({ completed: updated, last: lastLesson }));
      return updated;
    });
  };

  const setLastLesson = (id: string) => {
    setLastLessonState(id);
    const saved = JSON.parse(localStorage.getItem("notaon_progress") || '{"completed":[]}');
    localStorage.setItem("notaon_progress", JSON.stringify({ ...saved, last: id }));
  };

  return (
    <StudyContext.Provider value={{ completedLessons, lastLesson, markAsComplete, setLastLesson }}>
      {children}
    </StudyContext.Provider>
  );
}

export const useStudy = () => {
  const context = useContext(StudyContext);
  if (!context) throw new Error("useStudy deve ser usado dentro de um StudyProvider");
  return context;
};