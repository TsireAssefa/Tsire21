import React from 'react'

export default function CarDetail({name,color,brand}){
  return (<div>
    <h1>{name}</h1>
    <h2>{color}</h2>
    <h3>{brand}</h3>
  </div>);
}