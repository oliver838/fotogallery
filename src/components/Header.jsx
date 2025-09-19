import React from 'react'


export const Header = ({szam,index}) => {
  return (
    <div style={{textAlign:"center"}}>
      <h1>Fotógalléria</h1>
      <p>Kép {index} / {szam}</p>
      <p>Lapozz a gombok között a gombokkal</p>
    </div>
  )
}