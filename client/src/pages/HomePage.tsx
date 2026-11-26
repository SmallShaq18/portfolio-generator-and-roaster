import { Link } from "react-router";

function LandingPage() {
  return (
    <div className="min-h-screen bg-black text-white">

      {/* Hero */}
      <section className="min-h-screen flex items-center px-6 py-20">
        <div className="max-w-6xl mx-auto w-full">
          <h1 className="text-3xl md:text-5xl font-black mb-6 leading-[1.1]">
            Build your portfolio.<br/>
            And then roast some code.
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mb-10">
            A tool that generates portfolios and isn't afraid to critique your code.
          </p>

          <div className="flex flex-wrap gap-4 mb-16">
            <Link
              to="/generator"
              className="px-6 py-3 bg-white text-black font-bold rounded hover:bg-gray-200 transition focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Generate Portfolio
            </Link>
            <Link
              to="/roast"
              className="px-6 py-3 border-2 border-white font-bold rounded hover:bg-white hover:text-black transition focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Roast My Code
            </Link>
          </div>

          {/* Split Visual */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Portfolio Preview */}
            <div className="border border-gray-800 rounded-lg p-5 bg-zinc-950">
              <div className="text-xs text-gray-600 mb-3 font-mono">portfolio.tsx</div>
              <div className="space-y-2 mb-4">
                <div className="h-4 w-28 bg-gray-800 rounded"></div>
                <div className="h-3 w-20 bg-gray-900 rounded"></div>
                <div className="h-2 w-full bg-gray-900 rounded"></div>
                <div className="h-2 w-4/5 bg-gray-900 rounded"></div>
              </div>
              <div className="flex gap-2">
                <div className="h-12 w-12 bg-gray-900 rounded"></div>
                <div className="h-12 w-12 bg-gray-900 rounded"></div>
                <div className="h-12 w-12 bg-gray-900 rounded"></div>
              </div>
              <p className="text-sm text-gray-500 mt-4">Export ready in ~10 seconds</p>
            </div>

            {/* Roast Card */}
            <div className="border border-gray-800 rounded-lg p-5 bg-zinc-950">
              <div className="text-xs text-gray-600 mb-3 font-mono">roast.json</div>
              <div className="flex justify-between items-start mb-3">
                <span className="text-sm text-gray-400">cringe_score</span>
                <span className="text-3xl font-black">8/10</span>
              </div>
              <div className="bg-gray-900 rounded p-3 mb-3 text-sm text-gray-300">
                "This function is so raw it's still asking for variable names."
              </div>
              <div className="space-y-1 text-xs text-gray-500">
                <div>× no error handling</div>
                <div>× bad variable names</div>
                <div>× missing semicolons</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6 border-t border-gray-900">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">

          {/* Portfolio Generator */}
          <div>
            <p className="text-sm text-gray-500 mb-2">Portfolio Generator</p>
            <h2 className="text-3xl font-bold mb-6">
              Code you actually own
            </h2>

            <ul className="space-y-3 text-gray-300">
              <li>→ Template-based React exports</li>
              <li>→ Live preview with theme switching</li>
              <li>→ ZIP download, ready to deploy</li>
              <li>→ Clean codebase you own</li>
            </ul>

            <Link
              to="/generator"
              className="inline-block mt-6 text-white font-semibold hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
            >
              Start building →
            </Link>
          </div>

          {/* Code Roaster */}
          <div>
            <p className="text-sm text-gray-500 mb-2">AI Code Roaster</p>
            <h2 className="text-3xl font-bold mb-6">
              Honest feedback!
            </h2>

            <ul className="space-y-3 text-gray-300">
              <li>→ Paste any code, any language</li>
              <li>→ Get specific issues + fixes</li>
              <li>→ Humor included (optional)</li>
              <li>→ Cringe score for bragging rights</li>
            </ul>

            <Link
              to="/roast"
              className="inline-block mt-6 text-white font-semibold hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
            >
              Get roasted →
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-6 border-t border-gray-900">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-12">How it works</h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="text-4xl font-black text-gray-600 mb-3">01</div>
              <h3 className="font-bold mb-2">Pick a tool</h3>
              <p className="text-gray-400 text-sm">
                Portfolio builder or code roaster
              </p>
            </div>

            <div>
              <div className="text-4xl font-black text-gray-600 mb-3">02</div>
              <h3 className="font-bold mb-2">Fill it in</h3>
              <p className="text-gray-400 text-sm">
                Your info or your code. Literally takes seconds
              </p>
            </div>

            <div>
              <div className="text-4xl font-black text-gray-600 mb-3">03</div>
              <h3 className="font-bold mb-2">Get results</h3>
              <p className="text-gray-400 text-sm">
                Download or read the roast
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="py-20 px-6 border-t border-gray-900">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">Why this exists</h2>
          <p className="text-lg text-gray-300 leading-relaxed">
            Most tools either generate garbage or roast dryly. This one focuses on structure, feedback, and developer experience. And with humour when it fits.
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 px-6 border-t border-gray-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-black mb-10">
            Ready?
          </h2>

          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/generator"
              className="px-8 py-4 bg-white text-black font-bold rounded hover:bg-gray-200 transition focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Try Portfolio Generator
            </Link>
            <Link
              to="/roast"
              className="px-8 py-4 border-2 border-white font-bold rounded hover:bg-white hover:text-black transition focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Roast My Code
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-gray-900 flex justify-between items-center max-w-6xl mx-auto text-sm text-gray-600">
        <div>
          Built by Shaq with React + Tailwind.
        </div>
        <div>
          <Link to="/privacy" className="hover:text-white underline focus:outline-none focus:ring-2 focus:ring-blue-500 rounded px-1">
            Privacy Notice
          </Link>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;
