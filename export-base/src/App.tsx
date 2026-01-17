import { portfolio } from "./data";

export default function App() {
  return (
    <main className="p-8">
      <h1>{portfolio.bio.name}</h1>
      <p>{portfolio.bio.summary}</p>
    </main>
  );
}

