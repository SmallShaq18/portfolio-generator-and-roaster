import { Link } from 'react-router-dom';

export default function PrivacyNotice() {
  return (
    <div className="min-h-screen bg-black text-white px-6 py-12 max-w-4xl mx-auto">
      <Link to="/" className="text-sm text-gray-500 hover:text-white mb-6 inline-block focus:outline-none focus:ring-2 focus:ring-blue-500 rounded">
        ← Back to Home
      </Link>
      <h1 className="text-4xl font-black mb-6">Privacy Notice</h1>
      <div className="space-y-6 text-gray-300 leading-relaxed">
        <p>
          This application respects your privacy and ensures compliance with privacy regulations (GDPR/CCPA). Here is how data is processed:
        </p>
        <ul className="list-disc pl-6 space-y-3">
          <li>
            <strong>AI Code Roasting & Tone Processing:</strong> Code text and selected review tones you submit are transmitted to <strong>Groq</strong> (third-party AI processor) to generate structured code reviews, burns, and fixes.
          </li>
          <li>
            <strong>Security Verification (Turnstile):</strong> Cloudflare Turnstile is used to protect against automated spam and abuse without tracking personal data beyond security verification.
          </li>
          <li>
            <strong>Client-Side Roast Card Generation:</strong> Shareable PNG roast cards are generated entirely within your browser using HTML5 Canvas. No card images or rendered code data are stored on our servers.
          </li>
          <li>
            <strong>Local Browser Storage:</strong> Your portfolio state and roast history are stored locally in your browser (<code>localStorage</code>) until cleared via the "Clear saved data" control.
          </li>
          <li>
            <strong>No Tracking:</strong> We do not use third-party tracking pixels, analytics scripts, or advertising cookies on initial page load.
          </li>
          <li>
            <strong>Security Warning:</strong> Never submit API keys, passwords, secrets, or sensitive personal data to the AI code roaster.
          </li>
        </ul>
        <div className="border-t border-gray-800 pt-6 mt-8 space-y-2 text-sm text-gray-400">
          <p>Operator Name: [Operator name]</p>
          <p>Contact Email: [Contact email]</p>
        </div>
      </div>
    </div>
  );
}
