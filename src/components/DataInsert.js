import React from 'react'
import { useNavigate } from 'react-router-dom'

const DataInsert = () => {
  const navigate=useNavigate()
  return (
    <div>
      <h1>This is Data Insert</h1>
      <br></br>
      <input type='button' onClick={()=>navigate(-1)} value={"Back"}></input>
      <input type='button' onClick={()=>navigate("/View")} value={"View"}></input>
    </div>
  )
}

export default DataInsert
