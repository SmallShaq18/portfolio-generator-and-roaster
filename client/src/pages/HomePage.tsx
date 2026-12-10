import { Link } from "react-router";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-text focus-visible:ring-offset-2 focus-visible:ring-offset-bg";

const primaryCta = `inline-flex min-h-11 items-center bg-text px-6 py-2.5 text-sm font-medium text-bg transition hover:opacity-80 ${focusRing}`;

const secondaryCta = `inline-flex min-h-11 items-center border border-border px-6 py-2.5 text-sm font-medium text-text transition hover:bg-text hover:text-bg ${focusRing}`;

const textLink = `inline-block text-sm font-medium text-text underline underline-offset-4 transition hover:opacity-70 ${focusRing}`;

function LandingPage() {
  return (
    <div className="bg-bg font-body text-text">
      {/* Hero — spread across the page, left aligned */}
      <section className="border-b border-border px-6 py-16 sm:py-20">
        <div className="mx-auto w-full max-w-6xl">
          <p className="text-xs font-medium uppercase tracking-widest text-text-muted">
            Portfolio Generator &middot; AI Code Roaster
          </p>

          <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Build your portfolio.
            <br />
            Then roast some code.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-text-muted sm:text-lg">
            A small tool that generates a downloadable portfolio site and gives
            an honest critique of code you paste in. Pick one, or try both.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/generator" className={primaryCta}>
              Generate Portfolio
            </Link>
            <Link to="/roast" className={secondaryCta}>
              Roast My Code
            </Link>
          </div>
        </div>
      </section>

      {/* Two tools — columns spread across the width */}
      <section aria-labelledby="tools-heading" className="border-b border-border px-6 py-14">
        <div className="mx-auto w-full max-w-6xl">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="tools-heading" className="text-xl font-semibold">
              Two tools
            </h2>
            <p className="text-sm text-text-muted">No account needed for either.</p>
          </div>

          <div className="mt-10 grid gap-10 md:grid-cols-2">
            <div className="border-t border-border pt-6">
              <h3 className="text-base font-medium">Portfolio Generator</h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-text-muted">
                Fill in your details, preview it live with three templates, and
                download a ZIP you can deploy anywhere.
              </p>
              <Link to="/generator" className={`${textLink} mt-4`}>
                Start building
              </Link>
            </div>

            <div className="border-t border-border pt-6">
              <h3 className="text-base font-medium">AI Code Roaster</h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-text-muted">
                Paste code in any language and get specific issues, suggested
                fixes, and an optional bit of humour.
              </p>
              <Link to="/roast" className={`${textLink} mt-4`}>
                Get roasted
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How it works — three columns across the page */}
      <section aria-labelledby="how-heading" className="border-b border-border px-6 py-14">
        <div className="mx-auto w-full max-w-6xl">
          <h2 id="how-heading" className="text-xl font-semibold">
            How it works
          </h2>

          <div className="mt-10 grid gap-10 md:grid-cols-3">
            <div className="border-t border-border pt-5">
              <p className="text-sm text-text-muted">01</p>
              <h3 className="mt-2 text-base font-medium">Pick a tool</h3>
              <p className="mt-1 text-sm leading-relaxed text-text-muted">
                Portfolio builder or code roaster, above.
              </p>
            </div>

            <div className="border-t border-border pt-5">
              <p className="text-sm text-text-muted">02</p>
              <h3 className="mt-2 text-base font-medium">Fill it in</h3>
              <p className="mt-1 text-sm leading-relaxed text-text-muted">
                Your info or your code. Takes seconds.
              </p>
            </div>

            <div className="border-t border-border pt-5">
              <p className="text-sm text-text-muted">03</p>
              <h3 className="mt-2 text-base font-medium">Get results</h3>
              <p className="mt-1 text-sm leading-relaxed text-text-muted">
                Download the portfolio, or read the roast.
              </p>
            </div>
          </div>

          <p className="mt-12 max-w-3xl text-sm leading-relaxed text-text-muted">
            Why this exists: most tools either generate filler or critique
            dryly. This one focuses on a clean structure, specific feedback,
            and humour only when it fits.
          </p>
        </div>
      </section>

      {/* Closing call to action */}
      <section aria-labelledby="ready-heading" className="px-6 py-16">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-end justify-between gap-8">
          <div>
            <h2 id="ready-heading" className="text-2xl font-semibold tracking-tight">
              Ready when you are.
            </h2>
            <p className="mt-2 text-sm text-text-muted">
              Start with whichever tool you need.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link to="/generator" className={primaryCta}>
              Generate Portfolio
            </Link>
            <Link to="/roast" className={secondaryCta}>
              Roast My Code
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default LandingPage;
