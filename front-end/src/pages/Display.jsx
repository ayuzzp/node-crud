import Table from 'react-bootstrap/Table';
import { useState,useEffect } from 'react';
import axios from 'axios';
import BackendUrl from '../utils/BackendUrl';

const Display = () => {
  const [data,setData]=useState([]);

  const fetchData=async()=>{
    const response = await axios.get(`${BackendUrl}/students/display`)
    setData(response.data)
console.log(response.data)

  }
  useEffect(()=>{
    fetchData();
  },[]);

  const ans= data.map((key)=>{
    return(
      <>
      <tr>
        <td>{key.rollno}</td>
        <td>{key.name}</td>
        <td>{key.city}</td>
        <td>{key.fees}</td>
      </tr>
      </>
    )
  })
   return(
  <>
  <h1>Display</h1>
   <Table striped bordered hover>
      <thead>
        <tr>
          <th>Roll no</th>
          <th>Name</th>
          <th>city</th>
          <th>fees</th>
        </tr>
      </thead>
      {ans}
     </Table>
  </>
  )
}

export default Display