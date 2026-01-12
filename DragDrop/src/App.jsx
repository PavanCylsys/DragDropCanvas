import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import DragDropContainer from './components/DragDropContainer'

function App() {
  // Sample media items for the left panel
  const mediaItems = [
    { id: '1', src: reactLogo, name: 'React Logo' },
    { id: '2', src: viteLogo, name: 'Vite Logo' },
  ]

  return <DragDropContainer mediaItems={mediaItems} />
}

export default App
