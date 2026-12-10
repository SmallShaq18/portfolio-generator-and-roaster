import { Link } from 'react-router';
import { Mascot } from '../components/ui/Mascot';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-bg text-text flex flex-col items-center justify-center px-6 py-20 font-body">
      <div className="max-w-2xl w-full text-center">
        <div className="flex justify-center mb-6">
          <Mascot variant="ash" className="w-16 h-16" decorative={true} />
        </div>

        <h1 className="text-4xl md:text-5xl font-black mb-4">404 — Not Found</h1>

        <p className="text-xl text-text-muted mb-4">
          This page got roasted so hard it disappeared.
        </p>

        <p className="text-text-muted mb-10">
          The path you're looking for doesn't exist. Let's get you back to something useful.
        </p>

        <div className="flex flex-wrap gap-4 justify-center mb-12">
          <Link
            to="/"
            className="px-6 py-3 bg-text text-bg rounded hover:bg-ember-soft transition focus:outline-none focus:ring-2 focus:ring-ember"
          >
            Go Home
          </Link>
          <Link
            to="/generator"
            className="px-6 py-3 border-2 border-border rounded hover:bg-ember-soft hover:text-on-ember-soft transition focus:outline-none focus:ring-2 focus:ring-ember"
          >
            Generate Portfolio
          </Link>
          <Link
            to="/roast"
            className="px-6 py-3 border-2 border-border rounded hover:bg-ember-soft hover:text-on-ember-soft transition focus:outline-none focus:ring-2 focus:ring-ember"
          >
            Roast My Code
          </Link>
        </div>

        <p className="text-sm text-text-muted">
          Or try one of the main routes above. Still stuck? Check the{' '}
          <Link
            to="/privacy"
            className="text-text underline hover:text-ember focus:outline-none focus:ring-2 focus:ring-ember rounded"
          >
            Privacy Notice
          </Link>{' '}
          for how to clear saved data if something's gone sideways.
        </p>
      </div>
    </div>
  );
}