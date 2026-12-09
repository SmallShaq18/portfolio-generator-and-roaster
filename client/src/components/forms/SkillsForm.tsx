import type { PortfolioData } from "../../types/portfolio";
import { useState } from "react";
import { Badge, Button, Field, Input } from "../ui";

interface Props {
  data: PortfolioData;
  onChange: (data: PortfolioData) => void;
}

export default function SkillsForm({ data, onChange }: Props) {
  const [skill, setSkill] = useState("");

  return (
    <section className="space-y-4">
      <h2 className="font-semibold mb-3">Skills</h2>

      <Field label="Add Skill" htmlFor="skill-input">
        <div className="flex gap-2">
          <Input
            id="skill-input"
            className="flex-1"
            placeholder="e.g. React, TypeScript"
            value={skill}
            onChange={(e) => setSkill(e.target.value)}
          />
          <Button
            onClick={() => {
              if (!skill.trim()) return;
              onChange({ ...data, skills: [...data.skills, skill.trim()] });
              setSkill("");
            }}
          >
            Add
          </Button>
        </div>
      </Field>

      <div className="flex flex-wrap gap-2 mt-3">
        {data.skills.map((s, i) => (
          <Badge key={i} variant="secondary">
            {s}
          </Badge>
        ))}
      </div>
    </section>
  );
}
