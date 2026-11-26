import type { PortfolioData } from "../../types/portfolio";

interface Props {
  data: PortfolioData;
  onChange: (data: PortfolioData) => void;
}

export default function BioForm({ data, onChange }: Props) {
  const bio = data.bio;

  return (
    <section className="space-y-4">
      <h2 className="font-semibold mb-3">Bio</h2>

      <div>
        <label htmlFor="bio-name" className="block text-sm text-gray-400 mb-1">Name</label>
        <input
          id="bio-name"
          className="input w-full bg-zinc-900 border border-gray-800 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Name"
          value={bio.name}
          onChange={(e) =>
            onChange({ ...data, bio: { ...bio, name: e.target.value } })
          }
        />
      </div>

      <div>
        <label htmlFor="bio-title" className="block text-sm text-gray-400 mb-1">Title / Role</label>
        <input
          id="bio-title"
          className="input w-full bg-zinc-900 border border-gray-800 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Title"
          value={bio.role}
          onChange={(e) =>
            onChange({ ...data, bio: { ...bio, role: e.target.value } })
          }
        />
      </div>

      <div>
        <label htmlFor="bio-about" className="block text-sm text-gray-400 mb-1">About</label>
        <textarea
          id="bio-about"
          className="input w-full bg-zinc-900 border border-gray-800 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="About"
          value={bio.about}
          onChange={(e) =>
            onChange({ ...data, bio: { ...bio, about: e.target.value } })
          }
        />
      </div>
    </section>
  );
}
