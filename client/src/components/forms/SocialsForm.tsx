import type { PortfolioData } from "../../types/portfolio";

interface Props {
  data: PortfolioData;
  onChange: (data: PortfolioData) => void;
}

export default function SocialsForm({ data, onChange }: Props) {
  return (
    <section>
      <h2 className="font-semibold mb-3">Socials</h2>

      <button
        className="btn"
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
