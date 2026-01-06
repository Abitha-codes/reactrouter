import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const DataInsert = () => {
  const navigate=useNavigate()
  const[rno,setRno]=useState("")
  const[sname,setSname]=useState("")
  const[mark,setMark]=useState("")
  const[rank,setRank]=useState("")
  const [finres,setFinres]=useState([])

  const dis=(event)=>{
    if(event.target.id==="rno")
      setRno(event.target.value)
    if(event.target.id==="sname")
      setSname(event.target.value)
    if(event.target.id==="mark")
      setMark(event.target.value)
    if(event.target.id==="rank")
      setRank(event.target.value)
  }
  const result=()=>{
    const resjson={
      rno:rno,
      sname:sname,
      mark:mark,
      rank:rank
    }
    console.log("My json :",resjson)
    setFinres([resjson,...finres])
  }
  return (
    <div>
      <h1>This is Data Insert</h1>
      <br></br>
      <input type='text' id='rno' onChange={(ev)=>dis(ev)} value={rno} placeholder='Enter Roll Number'></input><br/>
      <input type='text' id='sname' onChange={(ev)=>dis(ev)} value={sname} placeholder='Enter Student Name'></input><br/>
      <input type='text' id='mark' onChange={(ev)=>dis(ev)} value={mark} placeholder='Enter Mark'></input><br/>
      <input type='text' id='rank' onChange={(ev)=>dis(ev)} value={rank} placeholder='Enter Rank'></input><br/>
      {/* <input type='button' onClick={()=>navigate("/View")} value={"View"}></input><br/> */}
      {/* <button onClick={result}>Result</button> */}
      {/* <button onClick={()=>navigate("/View")}>View</button> */}
      <button onClick={result}>Array</button>
      <hr size="2" color='black' ></hr>
      <h2>Student Result</h2>
      <hr size="2" color='black'></hr>
      {finres.map((item)=>
        <>
        <br/>
          Roll Number : {item.rno}
          <br/>
          Student Name : {item.sname}
          <br/>
          Student Mark : {item.mark}
          <br/>
          Student Rank : {item.rank}
          <hr size="2" color='black' align='left' width='25%'></hr>
        </>
      )}
    </div>
  )
}

export default DataInsert
