import { useRef, forwardRef, useImperativeHandle } from 'react'
import CanvasItem from './CanvasItem'

const Canvas = forwardRef(({
  canvasItems,
  onDragOver,
  onDrop,
  onResizeStart,
  onMoveStart,
  onItemSelect,
}, ref) => {
  const canvasRef = useRef(null)

  useImperativeHandle(ref, () => ({
    getBoundingClientRect: () => canvasRef.current?.getBoundingClientRect(),
  }))

  return (
    <div className="flex-1 flex flex-col p-5 bg-gray-900">
      <h2 className="mt-0 text-white text-xl mb-5 font-semibold">Canvas</h2>
      <div
        ref={canvasRef}
        className="flex-1 bg-gray-800 border-2 border-dashed border-gray-600 rounded-lg relative overflow-hidden"
        onDragOver={onDragOver}
        onDrop={(e) => onDrop(e, canvasRef)}
      >
        {canvasItems.map((item) => (
          <CanvasItem
            key={item.id}
            item={item}
            onResizeStart={onResizeStart}
            onMoveStart={onMoveStart}
            onItemSelect={onItemSelect}
          />
        ))}
        {canvasItems.length === 0 && (
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-gray-500 text-lg pointer-events-none">
            Drag and drop images here
          </div>
        )}
      </div>
    </div>
  )
})

Canvas.displayName = 'Canvas'

export default Canvas
