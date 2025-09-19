import { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'
import { Header } from './components/Header'
import { Photo } from './components/Photo'
import { Controls } from './components/Controls'
import { kepek } from './data'

function App() {
  const [images] = useState(kepek)
  const [index, setIndex] = useState(1)

  return (
    <div className="container-fluid">

      <Header index={index} szam={images.length}/>
      <Photo index={index} images={images}/>
      <Controls setIndex={setIndex} images={images} />
    
    
    </div>
  )
}

export default App
