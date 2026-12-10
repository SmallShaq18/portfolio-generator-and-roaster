import { Link } from "react-router";

/**
 * SVG illustration showing a code roast in progress.
 * This is a hand-drawn style CSS/SVG graphic — no stock images, no license issues.
 */
const RoastIllustration = () => {
  return (
    <div className="relative group">
      {/* Background circuit board pattern */}
      <svg
        className="absolute -top-4 -right-4 w-48 h-48 opacity-50"
        viewBox="0 0 100 100"
        role="img"
        aria-label="Circuit board background pattern"
        aria-hidden="true"
      >
        <rect width="100" height="100" fill="currentColor" />
        <path
          d="M10 10 Q 50 10, 90 30 Q 90 50, 70 70 Q 50 90, 30 70 Q 10 50, 10 30 Q 10 10"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        />
        <circle cx="30" cy="30" r="2" fill="currentColor" />
        <circle cx="70" cy="30" r="2" fill="currentColor" />
        <circle cx="70" cy="70" r="2" fill="currentColor" />
        <circle cx="30" cy="70" r="2" fill="currentColor" />
      </svg>

      {/* Roasting robot/avatar */}
      <svg
        className="absolute inset-0 pointer-events-none"
        viewBox="0 0 24 24"
        role="img"
        aria-label="Roasting avatar - a stylized face with glasses"
        aria-hidden="true"
      >
        <path
          d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"
          fill="currentColor"
        />
        <path
          d="M12 6v6l4 2v6H8v-6L12 6zm0 3c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4z"
          fill="currentColor"
        />
        <path d="M12 4v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M8 12h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </div>
  );
};

function LandingPage() {
  return (
    <div className="min-h-screen bg-bg text-text font-body">
      {/* Hero */}
      <section className="min-h-screen flex flex-col items-center justify-center px-6 py-20">
        <div className="max-w-6xl w-full text-center">
          <h1 className="text-3xl md:text-5xl font-black mb-6 leading-[1.1]">
            Build your portfolio.<br/>And then roast some code.
          </h1>
          <p className="text-xl md:text-2xl text-text-muted max-w-2xl mb-10">
            A tool that generates portfolios and provides honest code critiques.
          </p>

          <div className="flex flex-wrap gap-4 mb-16 justify-center">
            <Link
              to="/generator"
              className="px-6 py-3 bg-text text-bg rounded hover:bg-ember-soft transition focus:outline-none focus:ring-2 focus:ring-ember rounded"
            >
              Generate Portfolio
            </Link>
            <Link
              to="/roast"
              className="px-6 py-3 border-2 border-border rounded hover:bg-white hover:text-black transition focus:outline-none focus:ring-2 focus:ring-ember rounded"
            >
              Roast My Code
            </Link>
          </div>
        </div>

        {/* Roast Illustration */}
        <div className="mt-16 hidden md:block">
          <RoastIllustration />
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6 border-t border-border">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
          {/* Portfolio Generator */}
          <div>
            <p className="text-sm text-text-muted mb-2">Portfolio Generator</p>
            <h2 className="text-3xl font-bold mb-6">Code you actually own</h2>

            <ul className="space-y-3 text-text-muted">
              <li>Template-based React exports</li>
              <li>Live preview with theme switching</li>
              <li>ZIP download, ready to deploy</li>
              <li>Clean codebase you own</li>
            </ul>

            <Link
              to="/generator"
              className="inline-block mt-6 text-text font-semibold hover:underline focus:outline-none focus:ring-2 focus:ring-ember rounded"
            >
              Start building →
            </Link>
          </div>

          {/* Code Roaster */}
          <div>
            <p className="text-sm text-text-muted mb-2">AI Code Roaster</p>
            <h2 className="text-3xl font-bold mb-6">Honest feedback!</h2>

            <ul className="space-y-3 text-text-muted">
              <li>Paste any code, any language</li>
              <li>Get specific issues + fixes</li>
              <li>Humor included (optional)</li>
              <li>Cringe score for bragging rights</li>
            </ul>

            <Link
              to="/roast"
              className="inline-block mt-6 text-text font-semibold hover:underline focus:outline-none focus:ring-2 focus:ring-ember rounded"
            >
              Get roasted →
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-6 border-t border-border">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-12">How it works</h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="text-4xl font-black text-text-muted mb-3">01</div>
              <h3 className="font-bold mb-2">Pick a tool</h3>
              <p className="text-text-muted text-sm">
                Portfolio builder or code roaster
              </p>
            </div>

            <div>
              <div className="text-4xl font-black text-text-muted mb-3">02</div>
              <h3 className="font-bold mb-2">Fill it in</h3>
              <p className="text-text-muted text-sm">
                Your info or your code. Literally takes seconds
              </p>
            </div>

            <div>
              <div className="text-4xl font-black text-text-muted mb-3">03</div>
              <h3 className="font-bold mb-2">Get results</h3>
              <p className="text-text-muted text-sm">
                Download or read the roast
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="py-20 px-6 border-t border-border">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">Why this exists</h2>
          <p className="text-lg text-text-muted leading-relaxed">
            Most tools either generate garbage or roast dryly. This one focuses on structure, feedback, and developer experience. And with humour when it fits.
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 px-6 border-t border-border">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-black mb-10">Ready?</h2>

          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/generator"
              className="px-8 py-4 bg-text text-bg rounded hover:bg-ember-soft transition focus:outline-none focus:ring-2 focus:ring-ember rounded"
            >
              Try Portfolio Generator
            </Link>
            <Link
              to="/roast"
              className="px-8 py-4 border-2 border-border rounded hover:bg-white hover:text-black transition focus:outline-none focus:ring-2 focus:ring-ember rounded"
            >
              Roast My Code
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-border flex justify-between items-center max-w-6xl mx-auto text-sm text-text-muted">
        <div>Built by Shaq with React + Tailwind.</div>
        <div>
          <Link
            to="/privacy"
            className="hover:text-text underline focus:outline-none focus:ring-2 focus:ring-ember rounded px-1"
          >
            Privacy Notice
          </Link>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;