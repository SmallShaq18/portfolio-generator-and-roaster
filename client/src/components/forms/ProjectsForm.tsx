import type { PortfolioData } from "../../types/portfolio";

interface Props {
  data: PortfolioData;
  onChange: (data: PortfolioData) => void;
}

export default function ProjectsForm({ data, onChange }: Props) {
  return (
    <section>
      <h2 className="font-semibold mb-3">Projects</h2>

      {data.projects.map((p, i) => (
        <div key={i} className="border p-3 rounded mb-2">
          <input
            className="input"
            placeholder="Title"
            value={p.title}
            onChange={(e) => {
              const projects = [...data.projects];
              projects[i].title = e.target.value;
              onChange({ ...data, projects });
            }}
          />
        </div>
      ))}

      <button
        className="btn mt-2"
        onClick={() =>
          onChange({
            ...data,
            projects: [...data.projects, { id: "",title: "", description: "" }],
          })
        }
      >
        Add Project
      </button>
    </section>
  );
}
