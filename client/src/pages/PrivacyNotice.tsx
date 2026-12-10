import { Link } from 'react-router';

export default function PrivacyNotice() {
  return (
    <div className="min-h-screen bg-bg text-text px-6 py-12 max-w-4xl mx-auto font-body">
      <Link
        to="/"
        className="text-sm text-text-muted hover:text-text mb-6 inline-block focus:outline-none focus:ring-2 focus:ring-ember rounded"
      >
        ← Back to Home
      </Link>
      <h1 className="text-4xl font-black mb-6">Privacy Notice</h1>
      <div className="space-y-6 text-text-muted leading-relaxed">
        <p>
          This application respects your privacy and ensures compliance with privacy regulations (GDPR/CCPA). Here is how data is processed:
        </p>
        <ul className="list-disc pl-6 space-y-3">
          <li>
            <strong className="text-text">AI Code Roasting & Tone Processing:</strong> Code text and selected review tones you submit are transmitted to <strong className="text-text">Groq</strong> (third-party AI processor) to generate structured code reviews, burns, and fixes.
          </li>
          <li>
            <strong className="text-text">Security Verification (Turnstile):</strong> Cloudflare Turnstile is used to protect against automated spam and abuse without tracking personal data beyond security verification.
          </li>
          <li>
            <strong className="text-text">Client-Side Roast Card Generation:</strong> Shareable PNG roast cards are generated entirely within your browser using HTML5 Canvas. No card images or rendered code data are stored on our servers.
          </li>
          <li>
            <strong className="text-text">Theme Preference:</strong> Your chosen light/dark theme is stored in your browser (<code>localStorage</code> key <code>roaster-theme</code>) so the site remembers it between visits. It can be changed with the theme toggle in the header and is cleared with your other saved data.
          </li>
          <li>
            <strong className="text-text">Local Browser Storage:</strong> Your portfolio state and roast history are stored locally in your browser (<code>localStorage</code>) until cleared via the "Clear saved data" control.
          </li>
          <li>
            <strong className="text-text">No Tracking:</strong> We do not use third-party tracking pixels, analytics scripts, or advertising cookies on initial page load.
          </li>
          <li>
            <strong className="text-text">Security Warning:</strong> Never submit API keys, passwords, secrets, or sensitive personal data to the AI code roaster.
          </li>
        </ul>
        <div className="border-t border-border pt-6 mt-8 space-y-2 text-sm text-text-muted">
          <p>Operator Name: [Operator name]</p>
          <p>Contact Email: [Contact email]</p>
        </div>
      </div>
    </div>
  );
}