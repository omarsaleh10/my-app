export default function Loading() {
  return (
    <div className="min-h-screen bg-zinc-50 font-sans dark:bg-black flex items-center justify-center">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-solid border-blue-500 border-r-transparent mb-4"></div>
        <p className="text-xl text-zinc-600 dark:text-zinc-400">Loading countries...</p>
      </div>
    </div>
  );
}

