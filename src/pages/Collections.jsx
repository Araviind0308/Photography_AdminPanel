export default function Collections() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Collections</h1>
        <button className="px-3 py-2 rounded bg-black text-white dark:bg-white dark:text-black text-sm">New Collection</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="rounded-lg border border-gray-200 dark:border-neutral-800 p-4">
            <p className="font-medium">Minimal Prints {i + 1}</p>
            <p className="text-sm text-gray-500">12 products</p>
          </div>
        ))}
      </div>
    </div>
  )
}



