import { useState, useRef } from 'react'

export function useCanvas(initialMediaItems = []) {
  const [canvasItems, setCanvasItems] = useState([])
  const [mediaItems, setMediaItems] = useState(initialMediaItems)
  const [selectedItem, setSelectedItem] = useState(null)
  const [draggedItem, setDraggedItem] = useState(null)
  const [resizingItem, setResizingItem] = useState(null)
  const [movingItem, setMovingItem] = useState(null)
  const [resizeStart, setResizeStart] = useState({ x: 0, y: 0, width: 0, height: 0 })
  const [moveStart, setMoveStart] = useState({ x: 0, y: 0 })
  const canvasRef = useRef(null)
  const lastLogTime = useRef({ resize: 0, move: 0 })
  const LOG_THROTTLE_MS = 100 // Log at most every 100ms during continuous interactions

  // Log item properties to console
  const logItemProperties = (item, action = 'UPDATE') => {
    console.log(`[${action}] Image: ${item.name || item.id}`)
    console.log(`  Position: X=${Math.round(item.x)}px, Y=${Math.round(item.y)}px`)
    console.log(`  Dimensions: Width=${Math.round(item.width)}px, Height=${Math.round(item.height)}px`)
    console.log('---')
  }

  // Handle drag start from left panel
  const handleDragStart = (e, item) => {
    setDraggedItem(item)
    e.dataTransfer.effectAllowed = 'copy'
  }

  // Handle drag over canvas
  const handleDragOver = (e) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'copy'
  }

  // Handle drop on canvas
  const handleDrop = (e, canvasRef) => {
    e.preventDefault()
    if (!draggedItem) return

    const canvas = canvasRef.current
    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const newItem = {
      id: `${draggedItem.id}-${Date.now()}`,
      src: draggedItem.src,
      name: draggedItem.name,
      x: x - 50, // Center the image on drop point
      y: y - 50,
      width: 100,
      height: 100,
    }

    setCanvasItems([...canvasItems, newItem])
    // Remove from media items when dropped on canvas
    setMediaItems(mediaItems.filter(item => item.id !== draggedItem.id))
    setDraggedItem(null)
    setSelectedItem(newItem) // Select the newly dropped item
    logItemProperties(newItem, 'DROP')
  }

  // Handle mouse down on resize handle
  const handleResizeStart = (e, item) => {
    e.stopPropagation()
    setResizingItem(item.id)
    setResizeStart({
      x: e.clientX,
      y: e.clientY,
      width: item.width,
      height: item.height,
      startX: item.x,
      startY: item.y,
    })
  }

  // Handle mouse down on item for moving
  const handleMoveStart = (e, item) => {
    if (e.target.classList.contains('resize-handle')) return
    setSelectedItem(item) // Select the item when starting to move
    setMovingItem(item.id)
    const rect = canvasRef.current?.getBoundingClientRect()
    if (rect) {
      setMoveStart({
        x: e.clientX - rect.left - item.x,
        y: e.clientY - rect.top - item.y,
      })
    }
  }

  // Handle item click/selection
  const handleItemSelect = (item) => {
    setSelectedItem(item)
  }

  // Handle mouse move for resizing and moving
  const handleMouseMove = (e) => {
    const now = Date.now()
    
    if (resizingItem) {
      const item = canvasItems.find(i => i.id === resizingItem)
      if (!item) return

      const deltaX = e.clientX - resizeStart.x
      const deltaY = e.clientY - resizeStart.y
      
      const newWidth = Math.max(50, resizeStart.width + deltaX)
      const newHeight = Math.max(50, resizeStart.height + deltaY)

      const updatedItems = canvasItems.map(i =>
        i.id === resizingItem
          ? { ...i, width: newWidth, height: newHeight }
          : i
      )
      setCanvasItems(updatedItems)
      
      // Update selected item during resize
      const updatedItem = updatedItems.find(i => i.id === resizingItem)
      if (updatedItem && selectedItem?.id === resizingItem) {
        setSelectedItem(updatedItem)
      }
      
      // Throttle logging during resize
      if (now - lastLogTime.current.resize >= LOG_THROTTLE_MS) {
        logItemProperties(updatedItem, 'RESIZE')
        lastLogTime.current.resize = now
      }
    } else if (movingItem) {
      const item = canvasItems.find(i => i.id === movingItem)
      if (!item) return

      const rect = canvasRef.current?.getBoundingClientRect()
      if (!rect) return

      const newX = e.clientX - rect.left - moveStart.x
      const newY = e.clientY - rect.top - moveStart.y

      // Keep item within canvas bounds
      const maxX = rect.width - item.width
      const maxY = rect.height - item.height
      const constrainedX = Math.max(0, Math.min(newX, maxX))
      const constrainedY = Math.max(0, Math.min(newY, maxY))

      const updatedItems = canvasItems.map(i =>
        i.id === movingItem
          ? { ...i, x: constrainedX, y: constrainedY }
          : i
      )
      setCanvasItems(updatedItems)
      
      // Update selected item during move
      const updatedItem = updatedItems.find(i => i.id === movingItem)
      if (updatedItem && selectedItem?.id === movingItem) {
        setSelectedItem(updatedItem)
      }
      
      // Throttle logging during move
      if (now - lastLogTime.current.move >= LOG_THROTTLE_MS) {
        logItemProperties(updatedItem, 'MOVE')
        lastLogTime.current.move = now
      }
    }
  }

  // Handle mouse up
  const handleMouseUp = () => {
    if (resizingItem) {
      const item = canvasItems.find(i => i.id === resizingItem)
      if (item) {
        console.log('[RESIZE COMPLETE]')
        logItemProperties(item, 'RESIZE')
      }
    }
    if (movingItem) {
      const item = canvasItems.find(i => i.id === movingItem)
      if (item) {
        console.log('[MOVE COMPLETE]')
        logItemProperties(item, 'MOVE')
      }
    }
    setResizingItem(null)
    setMovingItem(null)
  }

  // Handle removing item from canvas and returning it to left panel
  const handleRemoveItem = (itemToRemove) => {
    if (!itemToRemove) return

    // Remove from canvas
    setCanvasItems(canvasItems.filter(item => item.id !== itemToRemove.id))
    
    // Extract original ID (remove timestamp suffix if present)
    const originalId = itemToRemove.id.includes('-') 
      ? itemToRemove.id.split('-')[0] 
      : itemToRemove.id
    
    // Create media item with original ID
    const mediaItem = {
      id: originalId,
      src: itemToRemove.src,
      name: itemToRemove.name,
    }
    
    // Check if item already exists in mediaItems to avoid duplicates
    const exists = mediaItems.some(item => item.id === mediaItem.id && item.src === mediaItem.src)
    if (!exists) {
      setMediaItems([...mediaItems, mediaItem])
    }
    
    // Clear selection if removed item was selected
    if (selectedItem?.id === itemToRemove.id) {
      setSelectedItem(null)
    }
    
    console.log(`[REMOVE] Image "${itemToRemove.name}" removed from canvas and returned to media panel`)
  }

  return {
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
  }
}
