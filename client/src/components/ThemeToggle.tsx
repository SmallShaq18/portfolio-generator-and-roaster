import type { PortfolioData } from "../types/portfolio";

export default function ThemeToggle({
  data,
  onChange,
}: {
  data: PortfolioData;
  onChange: (data: PortfolioData) => void;
}) {
  return (
    <button
      onClick={() =>
        onChange({
          ...data,
          theme: data.theme === "light" ? "dark" : "light",
        })
      }
      className="px-3 py-1 text-xs rounded bg-slate-800 text-white"
    >
      {data.theme === "light" ? "Dark mode" : "Light mode"}
    </button>
  );
}
