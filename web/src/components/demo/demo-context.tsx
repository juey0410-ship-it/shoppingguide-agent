"use client";

import { createContext, useContext, useMemo, useState } from "react";

type SessionId = "laptop" | "aircon" | "logistics";

interface DemoContextValue {
  activeSession: SessionId;
  setActiveSession: (session: SessionId) => void;
}

const DemoContext = createContext<DemoContextValue | null>(null);

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [activeSession, setActiveSession] = useState<SessionId>("laptop");
  const value = useMemo(
    () => ({ activeSession, setActiveSession }),
    [activeSession],
  );

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo() {
  const context = useContext(DemoContext);
  if (!context) {
    throw new Error("useDemo must be used inside DemoProvider");
  }
  return context;
}
