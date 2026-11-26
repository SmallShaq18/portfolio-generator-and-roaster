import type { PortfolioData } from "../../types/portfolio";

interface Props {
  data: PortfolioData;
  onChange: (data: PortfolioData) => void;
}

export default function SocialsForm({ data, onChange }: Props) {
  return (
    <section className="space-y-4">
      <h2 className="font-semibold mb-3">Socials</h2>

      {data.socials.map((s, i) => (
        <div key={i} className="border border-gray-800 p-3 rounded mb-2 space-y-2">
          <div>
            <label htmlFor={`social-platform-${i}`} className="block text-xs text-gray-400 mb-1">Platform</label>
            <input
              id={`social-platform-${i}`}
              className="input w-full bg-zinc-900 border border-gray-800 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g. GitHub"
              value={s.platform}
              onChange={(e) => {
                const socials = [...data.socials];
                socials[i].platform = e.target.value;
                onChange({ ...data, socials });
              }}
            />
          </div>
          <div>
            <label htmlFor={`social-url-${i}`} className="block text-xs text-gray-400 mb-1">URL</label>
            <input
              id={`social-url-${i}`}
              className="input w-full bg-zinc-900 border border-gray-800 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="https://..."
              value={s.url}
              onChange={(e) => {
                const socials = [...data.socials];
                socials[i].url = e.target.value;
                onChange({ ...data, socials });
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
            socials: [...data.socials, { platform: "", url: "" }],
          })
        }
      >
        Add Social
      </button>
    </section>
  );
}
