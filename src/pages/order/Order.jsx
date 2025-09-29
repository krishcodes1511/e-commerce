import React from 'react'
import MyContext from '../../context/data/MyContext'
import { useContext } from 'react'

function Order() {
const context = MyContext
const {name, rollno} = useContext(MyContext)
  return (
    <div>
      <h1> Name: {name}</h1>
      <h1> roll no.:{rollno}</h1>
    </div>
  )
}

export default Order
