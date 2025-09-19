import React from 'react'
import { kepek } from '../data'

export  const Photo = ({index,images}) => {
  return (
    <div className='kepesdivecske' style={{display:"flex",justifyContent:"center",alignItems:"center",margin:"20px"}}>
        {images.map(obj=> obj.id == index && <img key={obj.id} className='img-fluid' src={obj.url} alt="" />)}
        
    </div>
  ) 
}
