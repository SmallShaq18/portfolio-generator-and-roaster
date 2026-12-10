import { Link } from "react-router";

const primaryCta =
  "inline-flex min-h-11 items-center rounded bg-ember px-5 py-2.5 text-sm font-medium text-on-ember transition hover:bg-ember-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-bg";

const quietLink =
  "inline-flex min-h-11 items-center rounded px-1 text-sm font-medium text-text underline decoration-ember underline-offset-4 transition hover:text-ember focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-bg";

function LandingPage() {
  return (
    <div className="mx-auto w-full max-w-2xl px-6 py-14 sm:py-20">
      <p className="flex items-center gap-2 text-sm text-text-muted">
        <span aria-hidden="true" className="inline-block h-2 w-2 shrink-0 rounded-full bg-ember" />
        Portfolio Generator &middot; AI Code Roaster
      </p>

      <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-text sm:text-4xl">
        Build your portfolio, then roast some code.
      </h1>

      <p className="mt-4 text-base leading-relaxed text-text-muted sm:text-lg">
        A small tool that generates a downloadable portfolio site and gives an
        honest critique of code you paste in. Pick one, or try both.
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Link to="/generator" className={primaryCta}>
          Generate Portfolio
        </Link>
        <Link to="/roast" className={quietLink}>
          Roast My Code
        </Link>
      </div>

      <section aria-labelledby="tools-heading" className="mt-16">
        <h2 id="tools-heading" className="text-lg font-semibold text-text">
          Two tools
        </h2>

        <div className="mt-6 space-y-8">
          <div>
            <h3 className="text-base font-medium text-text">Portfolio Generator</h3>
            <p className="mt-1 text-sm leading-relaxed text-text-muted">
              Fill in your details, preview it live with three templates, and
              download a ZIP you can deploy anywhere.
            </p>
            <Link to="/generator" className={quietLink}>
              Start building
            </Link>
          </div>

          <div>
            <h3 className="text-base font-medium text-text">AI Code Roaster</h3>
            <p className="mt-1 text-sm leading-relaxed text-text-muted">
              Paste code in any language and get specific issues, suggested
              fixes, and an optional bit of humour.
            </p>
            <Link to="/roast" className={quietLink}>
              Get roasted
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="how-heading" className="mt-16">
        <h2 id="how-heading" className="text-lg font-semibold text-text">
          How it works
        </h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-text-muted marker:text-ember">
          <li>Pick a tool above.</li>
          <li>Fill in your info, or paste your code.</li>
          <li>Download the portfolio, or read the roast.</li>
        </ol>
        <p className="mt-8 text-sm leading-relaxed text-text-muted">
          Why this exists: most tools either generate filler or critique dryly.
          This one focuses on a clean structure, specific feedback, and humour
          only when it fits.
        </p>
      </section>
    </div>
  );
}

export default LandingPage;
