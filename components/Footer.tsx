import React from "react";
import { useHydrated } from "./useHydrated";

export const Footer: React.FC = () => {
  const year = useHydrated() ? new Date().getFullYear() : 2026;

  return (
    <footer className="px-6 py-12 border-t border-line">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-sm text-neutral-400">
        <p>
          <span className="text-ink font-semibold">Sakthivel S</span> · Full Stack Developer, Frontend &amp; UI/UX
        </p>
        <p>© {year} Sakthivel S. All rights reserved.</p>
      </div>
    </footer>
  );
};
