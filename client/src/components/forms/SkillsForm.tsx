import type { PortfolioData } from "../../types/portfolio";
import { useState } from "react";

interface Props {
  data: PortfolioData;
  onChange: (data: PortfolioData) => void;
}

export default function SkillsForm({ data, onChange }: Props) {
  const [skill, setSkill] = useState("");

  return (
    <section className="space-y-4">
      <h2 className="font-semibold mb-3">Skills</h2>

      <div>
        <label htmlFor="skill-input" className="block text-sm text-gray-400 mb-1">Add Skill</label>
        <div className="flex gap-2">
          <input
            id="skill-input"
            className="input flex-1 bg-zinc-900 border border-gray-800 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="e.g. React, TypeScript"
            value={skill}
            onChange={(e) => setSkill(e.target.value)}
          />
          <button
            className="btn px-4 py-2 bg-white text-black rounded text-sm font-semibold hover:bg-gray-200 transition focus:outline-none focus:ring-2 focus:ring-blue-500"
            onClick={() => {
              if (!skill.trim()) return;
              onChange({ ...data, skills: [...data.skills, skill.trim()] });
              setSkill("");
            }}
          >
            Add
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mt-3">
        {data.skills.map((s, i) => (
          <span key={i} className="px-3 py-1 bg-zinc-800 rounded text-xs text-gray-200">
            {s}
          </span>
        ))}
      </div>
    </section>
  );
}
