import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { Builder } from '../Builder';
import BioForm from '../forms/BioForm';
import ProjectsForm from '../forms/ProjectsForm';
import SkillsForm from '../forms/SkillsForm';
import SocialsForm from '../forms/SocialsForm';
import type { PortfolioData } from '../../types/portfolio';

const sample: PortfolioData = {
  bio: { name: 'Ada Lovelace', role: 'Engineer', about: 'Pioneer' },
  skills: ['React'],
  projects: [{ id: 'p1', title: 'Site', description: 'Desc', link: 'https://example.com' }],
  socials: [{ platform: 'GitHub', url: 'https://github.com/ada' }],
} as PortfolioData;

function baseProps(overrides: Partial<React.ComponentProps<typeof Builder>> = {}) {
  return {
    data: sample,
    template: 'minimal' as never,
    theme: 'light' as never,
    onDataChange: vi.fn(),
    onTemplateChange: vi.fn(),
    onThemeChange: vi.fn(),
    onExport: vi.fn(),
    isExporting: false,
    ...overrides,
  };
}

describe('Builder reskin preserves labels, aria and focus', () => {
  it('bio labels are connected to inputs (htmlFor) and typing calls onDataChange', async () => {
    const user = userEvent.setup();
    const props = baseProps();
    render(<MemoryRouter><Builder {...props} /></MemoryRouter>);
    const name = screen.getByLabelText('Name');
    expect(name).toHaveValue('Ada Lovelace');
    await user.type(name, '!');
    expect(props.onDataChange).toHaveBeenCalled();
    const last = (props.onDataChange as ReturnType<typeof vi.fn>).mock.calls.at(-1)?.[0] as PortfolioData;
    expect(last.bio.name).toBe('Ada Lovelace!');
    expect(screen.getByLabelText('Role')).toBeInTheDocument();
    expect(screen.getByLabelText('About')).toBeInTheDocument();
  });

  it('accordion toggles keep sections reachable by keyboard', async () => {
    const user = userEvent.setup();
    render(<MemoryRouter><Builder {...baseProps()} /></MemoryRouter>);
    const skillsToggle = screen.getByRole('button', { name: /Skills/ });
    skillsToggle.focus();
    expect(skillsToggle).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(screen.getByPlaceholderText(/Add a skill/)).toBeInTheDocument();
    expect(screen.getByLabelText('Add a skill')).toBeInTheDocument();
  });

  it('skill remove button has an accessible name', () => {
    render(<MemoryRouter><Builder {...baseProps()} /></MemoryRouter>);
    expect(screen.getByRole('button', { name: 'Remove skill React' })).toBeInTheDocument();
  });

  it('projects and socials fields are labelled after opening sections', async () => {
    const user = userEvent.setup();
    render(<MemoryRouter><Builder {...baseProps()} /></MemoryRouter>);
    await user.click(screen.getByRole('button', { name: /Projects/ }));
    expect(screen.getByLabelText(/Project Title/)).toHaveValue('Site');
    expect(screen.getByLabelText(/Description/)).toBeInTheDocument();
    expect(screen.getByLabelText(/Project Link/)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Social Links/ }));
    expect(screen.getByLabelText('Platform')).toHaveValue('GitHub');
    expect(screen.getByLabelText('URL')).toHaveValue('https://github.com/ada');
  });

  it('export button keeps text, disabled and aria-busy states', async () => {
    const user = userEvent.setup();
    const props = baseProps();
    render(<MemoryRouter><Builder {...props} /></MemoryRouter>);
    const btn = screen.getByRole('button', { name: /Export Portfolio/ });
    expect(btn).not.toBeDisabled();
    await user.click(btn);
    expect(props.onExport).toHaveBeenCalledTimes(1);

    render(<MemoryRouter><Builder {...baseProps({ isExporting: true })} /></MemoryRouter>);
    const busy = screen.getAllByRole('button', { name: /Exporting\.\.\./ })[0];
    expect(busy).toBeDisabled();
    expect(busy).toHaveAttribute('aria-busy', 'true');
  });
});

describe('forms/* reskin preserves labels and handlers', () => {
  it('BioForm labels connect to fields', () => {
    render(<BioForm data={sample} onChange={vi.fn()} />);
    expect(screen.getByLabelText('Name')).toHaveValue('Ada Lovelace');
    expect(screen.getByLabelText('Title / Role')).toHaveValue('Engineer');
    expect(screen.getByLabelText('About')).toHaveValue('Pioneer');
  });

  it('ProjectsForm + Add Project handler unchanged', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<ProjectsForm data={sample} onChange={onChange} />);
    expect(screen.getByLabelText('Project Title')).toHaveValue('Site');
    expect(screen.getByLabelText('Project Description')).toHaveValue('Desc');
    await user.click(screen.getByRole('button', { name: 'Add Project' }));
    expect(onChange).toHaveBeenCalledTimes(1);
    const next = onChange.mock.calls[0][0] as PortfolioData;
    expect(next.projects).toHaveLength(2);
  });

  it('SkillsForm add handler + chip rendering preserved', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<SkillsForm data={sample} onChange={onChange} />);
    expect(screen.getByText('React')).toBeInTheDocument();
    await user.type(screen.getByLabelText('Add Skill'), 'TypeScript');
    await user.click(screen.getByRole('button', { name: 'Add' }));
    expect(onChange).toHaveBeenCalledWith({
      ...sample, skills: [...sample.skills, 'TypeScript'],
    });
  });

  it('SocialsForm labels + Add Social handler preserved', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<SocialsForm data={sample} onChange={onChange} />);
    expect(screen.getByLabelText('Platform')).toHaveValue('GitHub');
    expect(screen.getByLabelText('URL')).toHaveValue('https://github.com/ada');
    await user.click(screen.getByRole('button', { name: 'Add Social' }));
    const next = onChange.mock.calls[0][0] as PortfolioData;
    expect(next.socials).toHaveLength(2);
  });
});
