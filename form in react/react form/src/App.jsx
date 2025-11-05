import "./App.css";
import React, { useState } from "react";


function App ()  {

const[values,setValues] = useState({
  firstname:'',
  lastname:'',
  email:'',
  gender:'',
  contact:'',
  subject:'',
  resume:'',
  url:'',
  about:''
})

const handleChanges = (e) => {
  setValues({...values,[e.target.name]:[e.target.value]})
}

const handleSubmit = (e) => {
  e.preventDefault()
  // axios.post('url',values)
  console.log(values)
}

const ResetFun = () => {
  setValues({firstname:'', lastname:'', email: '',contact: '',gender:'',subject:''})
}

  return (
    <div>
      <div className="container">
        <h1>Form In React</h1>
        <form onSubmit={handleSubmit}>
        <label for="name">First Name*</label>
        <input type="text" placeholder="Enter First Name" name="firstname"  
        onChange={(e)=> handleChanges(e)} required value={values.firstname} />

          <label htmlFor="firstname">Last Name*</label>
          <input type="text" placeholder="Enter Last Name" name="lastname" 
          onChange={(e)=> handleChanges(e)} required value={values.lastname} />

          <label htmlFor="email">Email*</label>
          <input type="email" placeholder="Enter Email" name="email" 
          onChange={(e)=> handleChanges(e)} required value={values.email} />

          <label htmlFor="contact">Contact*</label>
          <input type="text" placeholder="Enter Phone #" name="contact" 
          onChange={(e)=> handleChanges(e)} required value={values.contact} />

          <label htmlFor="gender">Gender
          <input type="radio" name="gender"
          onChange={(e)=> handleChanges(e)} required value={values.gender}/> Male
          <input type="radio" name="gender"
          onChange={(e)=> handleChanges(e)} required value={values.gender}/> Female
          <input type="radio" name="gender"
          onChange={(e)=> handleChanges(e)} required value={values.gender}/> Other
          </label>

          <label htmlFor="subject">Subject</label>
          <select name="subject" id="subject" onChange={(e)=> handleChanges(e)}> required value={values.subject}
            <option value="math">Math</option>
            <option value="Physic">Physic</option>
            <option value="English">English</option>
          </select>

          <label htmlFor="resume">Resume</label>
          <input type="file" placeholder="Select Resume" name="resume"  onChange={(e)=> handleChanges(e)}/>

          <label htmlFor="url">URl</label>
          <input type="text" name="url" placeholder="Enter Image URL" onChange={(e)=> handleChanges(e)} />

          <label htmlFor="about">About</label>
          <textarea name="about" id="about" cols="30" rows="10" 
           onChange={(e)=> handleChanges(e)} placeholder="Enter description"></textarea>

          <button type="button" onClick={ResetFun}>Reset</button>
          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  )
}

export default App