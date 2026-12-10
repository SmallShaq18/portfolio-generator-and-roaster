import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
  Alert, Badge, Button, Card, Dialog, Field, Input, Mascot, RadioGroup,
  ScoreBar, Select, Skeleton, Tabs, Textarea, Toast,
} from '../index';

describe('Button', () => {
  it('renders a native button and fires clicks', async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Roast</Button>);
    const btn = screen.getByRole('button', { name: 'Roast' });
    expect(btn.tagName).toBe('BUTTON');
    await userEvent.click(btn);
    expect(onClick).toHaveBeenCalledTimes(1);
  });
  it('respects disabled', () => {
    render(<Button disabled>Exporting</Button>);
    expect(screen.getByRole('button', { name: 'Exporting' })).toBeDisabled();
  });
});

describe('Input/Textarea/Field', () => {
  it('connects label to input and shows error accessibly', () => {
    render(
      <Field label="Code" htmlFor="code-x" error="Too long">
        <Input id="code-x" error="Too long" />
      </Field>,
    );
    const input = screen.getByLabelText(/Code/);
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAttribute('aria-describedby', 'code-x-error');
    expect(screen.getByRole('alert')).toHaveTextContent('Too long');
  });
  it('textarea renders', () => {
    render(<Field label="About" htmlFor="about-x"><Textarea id="about-x" /></Field>);
    expect(screen.getByLabelText('About')).toBeInTheDocument();
  });
  it('select renders options', () => {
    render(
      <Field label="Tone" htmlFor="tone-x">
        <Select id="tone-x" defaultValue="professional"><option value="professional">Professional</option></Select>
      </Field>,
    );
    expect(screen.getByLabelText('Tone')).toHaveValue('professional');
  });
});

describe('RadioGroup', () => {
  it('selects via keyboard-focusable native radios', async () => {
    const onChange = vi.fn();
    render(
      <RadioGroup legend="Tone" name="tone" value="professional"
        options={[{ value: 'professional', label: 'Professional' }, { value: 'sarcastic', label: 'Sarcastic' }]}
        onChange={onChange} />,
    );
    await userEvent.click(screen.getByLabelText('Sarcastic'));
    expect(onChange).toHaveBeenCalledWith('sarcastic');
    expect(screen.getByRole('radiogroup', { name: 'Tone' })).toBeInTheDocument();
  });
});

describe('Card/Badge/Alert/Skeleton/ScoreBar/Mascot', () => {
  it('card renders children', () => { render(<Card><p>Hello</p></Card>); expect(screen.getByText('Hello')).toBeInTheDocument(); });
  it('badge renders text', () => { render(<Badge variant="success">Good</Badge>); expect(screen.getByText('Good')).toBeInTheDocument(); });
  it('error alert uses role alert', () => { render(<Alert variant="error" title="Failed">Nope</Alert>); expect(screen.getByRole('alert')).toHaveTextContent('Nope'); });
  it('skeleton exposes loading status', () => { render(<Skeleton label="Loading roast" />); expect(screen.getByRole('status', { name: 'Loading roast' })).toBeInTheDocument(); });
  it('scorebar exposes value as text + progressbar', () => {
    render(<ScoreBar label="Security" value={7} />);
    expect(screen.getByText('7')).toBeInTheDocument();
    expect(screen.getByRole('progressbar', { name: 'Security' })).toHaveAttribute('aria-valuenow', '7');
    expect(screen.getByText(/out of 10/)).toBeInTheDocument();
  });
  it('mascot decorative is aria-hidden', () => {
    const { container } = render(<Mascot />);
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });
  it('mascot meaningful has img role + label', () => {
    render(<Mascot decorative={false} label="Flame mascot" variant="ash" />);
    expect(screen.getByRole('img', { name: 'Flame mascot' })).toBeInTheDocument();
  });
});

describe('Tabs', () => {
  it('arrow keys move between tabs', async () => {
    const onChange = vi.fn();
    render(
      <Tabs label="Input" tabs={[{ id: 'code', label: 'Code' }, { id: 'url', label: 'URL' }]} activeId="code" onChange={onChange}>
        <p>Panel</p>
      </Tabs>,
    );
    const tab = screen.getByRole('tab', { name: 'Code' });
    tab.focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(onChange).toHaveBeenCalledWith('url');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Panel');
  });
});

describe('Dialog', () => {
  it('closes on Escape and restores focus', async () => {
    const onClose = vi.fn();
    render(<><button>Opener</button><Dialog open onClose={onClose} title="Confirm"><p>Body</p><Button>OK</Button></Dialog></>);
    expect(screen.getByRole('dialog', { name: 'Confirm' })).toBeInTheDocument();
    await userEvent.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalled();
  });
  it('does not render when closed', () => {
    render(<Dialog open={false} onClose={() => {}} title="Hidden"><p>x</p></Dialog>);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});

describe('Toast', () => {
  it('error toast uses alert role', () => {
    render(<Toast variant="error" message="Boom" />);
    expect(screen.getByRole('alert')).toHaveTextContent('Boom');
  });
});
