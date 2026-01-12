function MediaItem({ item, onDragStart }) {
  return (
    <div
      className="flex flex-col items-center p-3 bg-gray-700 rounded-lg cursor-grab active:cursor-grabbing transition-colors hover:bg-gray-600"
      draggable
      onDragStart={(e) => onDragStart(e, item)}
    >
      <img 
        src={item.src} 
        alt={item.name}
        className="w-20 h-20 object-contain mb-2"
      />
      <span className="text-white text-sm">{item.name}</span>
    </div>
  )
}

export default MediaItem
