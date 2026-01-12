function CanvasItem({ item, onResizeStart, onMoveStart, onItemSelect }) {
  const handleClick = (e) => {
    // Only select if not clicking on resize handle
    if (!e.target.classList.contains('resize-handle')) {
      onItemSelect?.(item)
    }
  }

  return (
    <div
      className="absolute border-2 border-blue-500 bg-blue-500 bg-opacity-10 cursor-move select-none hover:border-blue-400 hover:bg-blue-500 hover:bg-opacity-20"
      style={{
        left: `${item.x}px`,
        top: `${item.y}px`,
        width: `${item.width}px`,
        height: `${item.height}px`,
      }}
      onMouseDown={(e) => onMoveStart(e, item)}
      onClick={handleClick}
    >
      <img
        src={item.src}
        alt={item.name}
        className="w-full h-full object-contain pointer-events-none"
      />
      <div
        className="resize-handle absolute bottom-0 right-0 w-5 h-5 bg-blue-500 cursor-nwse-resize rounded-tl-lg hover:bg-blue-400"
        onMouseDown={(e) => onResizeStart(e, item)}
      />
    </div>
  )
}

export default CanvasItem
