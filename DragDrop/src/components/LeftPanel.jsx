import MediaItem from './MediaItem'

function LeftPanel({ mediaItems, onDragStart }) {
  return (
    <div className="w-64 bg-gray-800 p-5 border-r-2 border-gray-700 overflow-y-auto">
      <h2 className="mt-0 text-white text-xl mb-5 font-semibold">Media Items</h2>
      <div className="flex flex-col gap-4">
        {mediaItems.map((item) => (
          <MediaItem
            key={item.id}
            item={item}
            onDragStart={onDragStart}
          />
        ))}
      </div>
    </div>
  )
}

export default LeftPanel
