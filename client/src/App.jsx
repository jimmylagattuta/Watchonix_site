export default function App() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900 p-8">
      <h1 className="text-4xl font-bold">Watchonix — Security That Thinks</h1>
      <p className="mt-3 text-lg">AI-powered detection, live view, and alerts.</p>
      <div className="mt-6 flex gap-3">
        <a href="/pricing" className="rounded px-4 py-2 bg-black text-white">Pricing</a>
        <a href="/contact" className="rounded px-4 py-2 border">Contact</a>
      </div>
    </main>
  );
}