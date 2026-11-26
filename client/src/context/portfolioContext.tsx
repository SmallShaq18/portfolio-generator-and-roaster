/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export interface Portfolio {
  bio: { name: string; role: string; summary: string };
  skills: string[];
  projects: { title: string; description: string }[];
  socials: { label: string; url: string }[];
}

const defaultPortfolio: Portfolio = {
  bio: { name: "", role: "", summary: "" },
  skills: [],
  projects: [],
  socials: []
};

const PortfolioContext = createContext<{
  portfolio: Portfolio;
  setPortfolio: React.Dispatch<React.SetStateAction<Portfolio>>;
} | null>(null);

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [portfolio, setPortfolio] = useState<Portfolio>(() => {
    const saved = localStorage.getItem("portfolio");
    return saved ? JSON.parse(saved) : defaultPortfolio;
  });

  useEffect(() => {
    const id = setTimeout(() => {
      localStorage.setItem("portfolio", JSON.stringify(portfolio));
    }, 300);
    return () => clearTimeout(id);
  }, [portfolio]);

  return (
    <PortfolioContext.Provider value={{ portfolio, setPortfolio }}>
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) throw new Error("usePortfolio must be used inside provider");
  return ctx;
}
