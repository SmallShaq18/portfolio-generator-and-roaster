import type { PortfolioData } from "../../types/portfolio";
import BioForm from "./BioForm";
import SkillsForm from "./SkillsForm";
import ProjectsForm from "./ProjectsForm";
import SocialsForm from "./SocialsForm";

interface Props {
  data: PortfolioData;
  onChange: (data: PortfolioData) => void;
}

export default function PortfolioForm({ data, onChange }: Props) {
  return (
    <div className="p-6 space-y-8 overflow-y-auto border-r-[3px] border-border bg-bg text-text">
      <BioForm data={data} onChange={onChange} />
      <SkillsForm data={data} onChange={onChange} />
      <ProjectsForm data={data} onChange={onChange} />
      <SocialsForm data={data} onChange={onChange} />
    </div>
  );
}
