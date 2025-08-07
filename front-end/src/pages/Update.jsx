import Table from 'react-bootstrap/Table';
import { useState,useEffect } from 'react';
import axios from 'axios';
import BackendUrl from '../utils/BackendUrl';
import Button from 'react-bootstrap/Button';

const Update = () => {
  const [data,setData]=useState([]);

  const fetchData=async()=>{
    const response = await axios.get(`${BackendUrl}/students/display`)
    setData(response.data)
console.log(response.data)

  }
  useEffect(()=>{
    fetchData();
  },[]);

  const handleDelete=async(id)=>{
    await axios.delete((`${BackendUrl}/students/delete/${id}`))
    fetchData();

  }

  const ans= data.map((key)=>{
    return(
      <>
      <tr>
        <td>{key.rollno}</td>
        <td>{key.name}</td>
        <td>{key.city}</td>
        <td>{key.fees}</td>
        <td>
          <Button variant="primary">Edit</Button>
        </td>
        <td>
           <Button variant="danger" onClick={() => handleDelete(key._id)}>Delete</Button>
        </td>
      </tr>
      </>
    )
  })
   return(
  <>
  <h1>Update</h1>
   <Table striped bordered hover>
      <thead>
        <tr>
          <th>Roll no</th>
          <th>Name</th>
          <th>city</th>
          <th>fees</th>
          <th>Edit</th>
          <th>Delete</th>
        </tr>
      </thead>
      {ans}
     </Table>
  </>
  )
}

export default Update;