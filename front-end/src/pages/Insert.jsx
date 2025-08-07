import React from 'react'
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import BackendUrl from '../utils/BackendUrl';
import { useState } from 'react';
import axios from "axios";


const Insert = () => {
  const [input,setInput] = useState({});

  const handleInput=(e)=>{
    let name=e.target.name;
    let value=e.target.value;
    setInput(values=>({...values,[name]:value}));
  }
  
  const handleSubmit=async(e)=>{
    e.preventDefault();
 let api = `${BackendUrl}/students/save`;
   const response= await axios.post(api, input);
    console.log(response.data)
    alert("data save!!!");
  }
  return (
   <>
    <Form>
      <Form.Group className="mb-7" >
        <Form.Label>Roll No</Form.Label>
        <Form.Control type="text" placeholder="Enter RollNo" name='rollno' onChange={handleInput}/>
      </Form.Group>

      <Form.Group className="mb-3" >
        <Form.Label>Enter Name</Form.Label>
        <Form.Control type="text" placeholder="Enter Name"  name='name' onChange={handleInput} />
      </Form.Group>

       <Form.Group className="mb-3" >
        <Form.Label>Enter City</Form.Label>
        <Form.Control type="text" placeholder="Enter City"  name='city' onChange={handleInput}/>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Fees</Form.Label>
        <Form.Control type="password" placeholder="enter Fees"  name='fees' onChange={handleInput} />
      </Form.Group>

      <Button variant="primary" type="submit" onClick={handleSubmit}>
        Submit
      </Button>
    </Form>
   
   </>
  )
}

export default Insert