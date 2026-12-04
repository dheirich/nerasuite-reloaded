export default function Home() {
  return (
    <div className="bg-background text-foreground w-full">
      <div className="w-full flex flex-col justify-center items-center">
        <h1 className="text-display">NeraSuite System</h1>
        <div className="w-1/2">
          <h2 className="w-full rounded-2xl bg-surface flex items-center justify-center px-4 py-6 text-heading-2">
            Surface Test
          </h2>
          <button id="testButton" className="bg-accent text-accent-foreground w-full rounded-2xl px-4 py-6 font-mono text-label">
            Accent Test
          </button>
        </div>
      </div>
    </div>
  );
}
