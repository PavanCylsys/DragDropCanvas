import LeftPanel from './LeftPanel'
import Canvas from './Canvas'
import RightPanel from './RightPanel'
import { useCanvas } from '../hooks/useCanvas'

function DragDropContainer({ mediaItems: initialMediaItems }) {
  const {
    canvasItems,
    mediaItems,
    selectedItem,
    canvasRef,
    handleDragStart,
    handleDragOver,
    handleDrop,
    handleResizeStart,
    handleMoveStart,
    handleItemSelect,
    handleMouseMove,
    handleMouseUp,
    handleRemoveItem,
  } = useCanvas(initialMediaItems)

  return (
    <div 
      className="flex h-screen w-screen m-0 p-0 overflow-hidden bg-gray-900" 
      onMouseMove={handleMouseMove} 
      onMouseUp={handleMouseUp}
    >
      <LeftPanel mediaItems={mediaItems} onDragStart={handleDragStart} />
      <Canvas
        ref={canvasRef}
        canvasItems={canvasItems}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onResizeStart={handleResizeStart}
        onMoveStart={handleMoveStart}
        onItemSelect={handleItemSelect}
      />
      <RightPanel selectedItem={selectedItem} onRemoveItem={handleRemoveItem} />
    </div>
  )
}

export default DragDropContainer
