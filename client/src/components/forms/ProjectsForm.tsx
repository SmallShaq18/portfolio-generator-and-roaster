import type { PortfolioData } from "../../types/portfolio";
import { Button, Field, Input, Textarea } from "../ui";

interface Props {
  data: PortfolioData;
  onChange: (data: PortfolioData) => void;
}

export default function ProjectsForm({ data, onChange }: Props) {
  return (
    <section className="space-y-4">
      <h2 className="font-semibold mb-3">Projects</h2>

      {data.projects.map((p, i) => (
        <div key={i} className="border-[3px] border-border bg-surface text-text p-3 rounded-brutal mb-2 space-y-2">
          <Field label="Project Title" htmlFor={`project-title-${i}`}>
            <Input
              id={`project-title-${i}`}
              placeholder="Title"
              value={p.title}
              onChange={(e) => {
                const projects = [...data.projects];
                projects[i].title = e.target.value;
                onChange({ ...data, projects });
              }}
            />
          </Field>
          <Field label="Project Description" htmlFor={`project-desc-${i}`}>
            <Textarea
              id={`project-desc-${i}`}
              placeholder="Description"
              value={p.description}
              onChange={(e) => {
                const projects = [...data.projects];
                projects[i].description = e.target.value;
                onChange({ ...data, projects });
              }}
            />
          </Field>
        </div>
      ))}

      <Button
        variant="secondary"
        onClick={() =>
          onChange({
            ...data,
            projects: [...data.projects, { id: Date.now().toString(), title: "", description: "" }],
          })
        }
      >
        Add Project
      </Button>
    </section>
  );
}
