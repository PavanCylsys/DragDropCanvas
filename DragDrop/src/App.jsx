import imageOne from './assets/images/imageone.jpg'
import imageTwo from './assets/images/imagetwo.jpg'
import DragDropContainer from './components/DragDropContainer'

function App() {
  const mediaItems = [
    { id: '1', src: imageOne, name: 'Image One' },
    { id: '2', src: imageTwo, name: 'Image Two' },
  ]

  return <DragDropContainer mediaItems={mediaItems} />
}

export default App
