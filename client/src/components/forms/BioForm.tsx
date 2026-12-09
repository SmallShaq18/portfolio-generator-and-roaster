import type { PortfolioData } from "../../types/portfolio";
import { Field, Input, Textarea } from "../ui";

interface Props {
  data: PortfolioData;
  onChange: (data: PortfolioData) => void;
}

export default function BioForm({ data, onChange }: Props) {
  const bio = data.bio;

  return (
    <section className="space-y-4">
      <h2 className="font-semibold mb-3">Bio</h2>

      <Field label="Name" htmlFor="bio-name">
        <Input
          id="bio-name"
          placeholder="Name"
          value={bio.name}
          onChange={(e) =>
            onChange({ ...data, bio: { ...bio, name: e.target.value } })
          }
        />
      </Field>

      <Field label="Title / Role" htmlFor="bio-title">
        <Input
          id="bio-title"
          placeholder="Title"
          value={bio.role}
          onChange={(e) =>
            onChange({ ...data, bio: { ...bio, role: e.target.value } })
          }
        />
      </Field>

      <Field label="About" htmlFor="bio-about">
        <Textarea
          id="bio-about"
          placeholder="About"
          value={bio.about}
          onChange={(e) =>
            onChange({ ...data, bio: { ...bio, about: e.target.value } })
          }
        />
      </Field>
    </section>
  );
}
