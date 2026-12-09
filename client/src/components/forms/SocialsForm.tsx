import type { PortfolioData } from "../../types/portfolio";
import { Button, Field, Input } from "../ui";

interface Props {
  data: PortfolioData;
  onChange: (data: PortfolioData) => void;
}

export default function SocialsForm({ data, onChange }: Props) {
  return (
    <section className="space-y-4">
      <h2 className="font-semibold mb-3">Socials</h2>

      {data.socials.map((s, i) => (
        <div key={i} className="border-[3px] border-border bg-surface text-text p-3 rounded-brutal mb-2 space-y-2">
          <Field label="Platform" htmlFor={`social-platform-${i}`}>
            <Input
              id={`social-platform-${i}`}
              placeholder="e.g. GitHub"
              value={s.platform}
              onChange={(e) => {
                const socials = [...data.socials];
                socials[i].platform = e.target.value;
                onChange({ ...data, socials });
              }}
            />
          </Field>
          <Field label="URL" htmlFor={`social-url-${i}`}>
            <Input
              id={`social-url-${i}`}
              placeholder="https://..."
              value={s.url}
              onChange={(e) => {
                const socials = [...data.socials];
                socials[i].url = e.target.value;
                onChange({ ...data, socials });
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
            socials: [...data.socials, { platform: "", url: "" }],
          })
        }
      >
        Add Social
      </Button>
    </section>
  );
}
