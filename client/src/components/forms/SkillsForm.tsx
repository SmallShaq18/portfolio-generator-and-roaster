import type { PortfolioData } from "../../types/portfolio";
import { useState } from "react";

interface Props {
  data: PortfolioData;
  onChange: (data: PortfolioData) => void;
}

export default function SkillsForm({ data, onChange }: Props) {
  const [skill, setSkill] = useState("");

  return (
    <section>
      <h2 className="font-semibold mb-3">Skills</h2>

      <div className="flex gap-2">
        <input
          className="input"
          value={skill}
          onChange={(e) => setSkill(e.target.value)}
        />
        <button
          className="btn"
          onClick={() => {
            if (!skill) return;
            onChange({ ...data, skills: [...data.skills, skill] });
            setSkill("");
          }}
        >
          Add
        </button>
      </div>

      <div className="flex flex-wrap gap-2 mt-3">
        {data.skills.map((s, i) => (
          <span key={i} className="badge">
            {s}
          </span>
        ))}
      </div>
    </section>
  );
}
