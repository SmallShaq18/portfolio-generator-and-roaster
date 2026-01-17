import type { PortfolioData } from "../../types/portfolio";

interface Props {
  data: PortfolioData;
  onChange: (data: PortfolioData) => void;
}

export default function BioForm({ data, onChange }: Props) {
  const bio = data.bio;

  return (
    <section>
      <h2 className="font-semibold mb-3">Bio</h2>

      <input
        className="input"
        placeholder="Name"
        value={bio.name}
        onChange={(e) =>
          onChange({ ...data, bio: { ...bio, name: e.target.value } })
        }
      />

      <input
        className="input mt-2"
        placeholder="Title"
        value={bio.name}
        onChange={(e) =>
          onChange({ ...data, bio: { ...bio, name: e.target.value } })
        }
      />

      <textarea
        className="input mt-2"
        placeholder="About"
        value={bio.about}
        onChange={(e) =>
          onChange({ ...data, bio: { ...bio, about: e.target.value } })
        }
      />
    </section>
  );
}
