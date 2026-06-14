export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-white mb-4">koda74</h1>
        <p className="text-gray-400 text-lg">Family dev sandbox. Managed by Koda.</p>
        <div className="mt-8 flex gap-4 justify-center">
          <div className="bg-gray-800 rounded-lg p-4 text-left">
            <p className="text-green-400 font-mono text-sm">status: online</p>
            <p className="text-gray-500 font-mono text-sm">projects: 0</p>
          </div>
        </div>
      </div>
    </div>
  );
}
