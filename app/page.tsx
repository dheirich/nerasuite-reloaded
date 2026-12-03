export default function Home() {
  return (
    <div className="bg-background text-foreground w-full">
      <div className="w-full flex flex-col justify-center items-center">
        <h2 className="text-2xl">NeraSuite System</h2>
        <div className="w-1/2">
          <h3 className="w-full rounded-2xl bg-surface flex items-center justify-center px-4 py-6">
            Surface Test
          </h3>
          <button className="bg-accent text-accent-foreground w-full rounded-2xl px-4 py-6">
            Accent Test
          </button>
        </div>
      </div>
    </div>
  );
}
