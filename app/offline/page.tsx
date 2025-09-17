// app/offline/page.tsx
export default function OfflinePage() {
  return (
    <main className="grid min-h-[60vh] place-items-center p-8 text-center text-slate-300">
      <div>
        <h1 className="text-2xl font-semibold text-white">You’re offline</h1>
        <p className="mt-2">We’ll sync alerts once you’re back online.</p>
      </div>
    </main>
  );
}
