import type { PortfolioData } from "../types/portfolio";

interface Props {
  data: PortfolioData;
  onChange: (data: PortfolioData) => void;
}

const templates: PortfolioData["template"][] = [
  "minimal",
  "modern",
  "creative",
];

export default function TemplateTabs({ data, onChange }: Props) {
  return (
    <div className="flex gap-2 p-3 border-b bg-white sticky top-0 z-10">
      {templates.map((t) => (
        <button
          key={t}
          onClick={() => onChange({ ...data, template: t })}
          className={`px-4 py-1.5 rounded-md text-sm capitalize transition
            ${
              data.template === t
                ? "bg-blue-600 text-white shadow"
                : "bg-gray-100 hover:bg-gray-200"
            }`}
        >
          {t}
        </button>
      ))}
    </div>
  );
}
