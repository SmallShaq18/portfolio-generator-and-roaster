import type { PortfolioData } from "../../types/portfolio";

interface Props {
  data: PortfolioData;
  onChange: (data: PortfolioData) => void;
}

export default function ProjectsForm({ data, onChange }: Props) {
  return (
    <section className="space-y-4">
      <h2 className="font-semibold mb-3">Projects</h2>

      {data.projects.map((p, i) => (
        <div key={i} className="border border-gray-800 p-3 rounded mb-2 space-y-2">
          <div>
            <label htmlFor={`project-title-${i}`} className="block text-xs text-gray-400 mb-1">Project Title</label>
            <input
              id={`project-title-${i}`}
              className="input w-full bg-zinc-900 border border-gray-800 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Title"
              value={p.title}
              onChange={(e) => {
                const projects = [...data.projects];
                projects[i].title = e.target.value;
                onChange({ ...data, projects });
              }}
            />
          </div>
          <div>
            <label htmlFor={`project-desc-${i}`} className="block text-xs text-gray-400 mb-1">Project Description</label>
            <textarea
              id={`project-desc-${i}`}
              className="input w-full bg-zinc-900 border border-gray-800 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Description"
              value={p.description}
              onChange={(e) => {
                const projects = [...data.projects];
                projects[i].description = e.target.value;
                onChange({ ...data, projects });
              }}
            />
          </div>
        </div>
      ))}

      <button
        className="btn px-4 py-2 bg-zinc-800 hover:bg-zinc-700 rounded text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-blue-500"
        onClick={() =>
          onChange({
            ...data,
            projects: [...data.projects, { id: Date.now().toString(), title: "", description: "" }],
          })
        }
      >
        Add Project
      </button>
    </section>
  );
}
