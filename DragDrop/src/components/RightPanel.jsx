function RightPanel({ selectedItem, onRemoveItem }) {
  if (!selectedItem) {
    return (
      <div className="w-80 bg-gray-800 p-5 border-l-2 border-gray-700 overflow-y-auto">
        <h2 className="mt-0 text-white text-xl mb-5 font-semibold">Image Properties</h2>
        <div className="text-gray-400 text-sm">
          Select an image to view its properties
        </div>
      </div>
    )
  }

  const handleRemove = () => {
    if (window.confirm(`Remove "${selectedItem.name}" from canvas?`)) {
      onRemoveItem?.(selectedItem)
    }
  }

  return (
    <div className="w-80 bg-gray-800 p-5 border-l-2 border-gray-700 overflow-y-auto">
      <h2 className="mt-0 text-white text-xl mb-5 font-semibold">Image Properties</h2>
      
      <div className="space-y-4">
        <div>
          <h3 className="text-white font-medium mb-2">Image Name</h3>
          <div className="bg-gray-700 p-3 rounded text-white text-sm">
            {selectedItem.name || selectedItem.id}
          </div>
        </div>

        <div>
          <h3 className="text-white font-medium mb-2">Position</h3>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-gray-400 text-xs block mb-1">X Position</label>
              <div className="bg-gray-700 p-3 rounded text-white text-sm font-mono">
                {Math.round(selectedItem.x)}px
              </div>
            </div>
            <div>
              <label className="text-gray-400 text-xs block mb-1">Y Position</label>
              <div className="bg-gray-700 p-3 rounded text-white text-sm font-mono">
                {Math.round(selectedItem.y)}px
              </div>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-white font-medium mb-2">Dimensions</h3>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-gray-400 text-xs block mb-1">Width</label>
              <div className="bg-gray-700 p-3 rounded text-white text-sm font-mono">
                {Math.round(selectedItem.width)}px
              </div>
            </div>
            <div>
              <label className="text-gray-400 text-xs block mb-1">Height</label>
              <div className="bg-gray-700 p-3 rounded text-white text-sm font-mono">
                {Math.round(selectedItem.height)}px
              </div>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-gray-700">
          <h3 className="text-white font-medium mb-2">Summary</h3>
          <div className="bg-gray-700 p-3 rounded text-white text-xs font-mono space-y-1">
            <div>Position: ({Math.round(selectedItem.x)}, {Math.round(selectedItem.y)})</div>
            <div>Size: {Math.round(selectedItem.width)} × {Math.round(selectedItem.height)}</div>
          </div>
        </div>

        <div className="pt-4 border-t border-gray-700">
          <button
            onClick={handleRemove}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded transition-colors"
          >
            Remove from Canvas
          </button>
        </div>
      </div>
    </div>
  )
}

export default RightPanel
