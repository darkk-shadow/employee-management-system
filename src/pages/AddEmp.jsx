import React, { useState } from "react";
import axios from "axios";
import "./AddEmp.css";
const AddEmp = () => {

  let [employee, setEmployee] = useState({
    name: "",
    email: "",
    dept: "",
    salary: ""
  });

  let { name, email, dept, salary } = employee;

  let handleChange = (e) => {
    let { name, value } = e.target;

    setEmployee({
      ...employee,
      [name]: value
    });
  };

  let handleSubmit = async (e) => {
    e.preventDefault();

    console.log(employee);
    console.log("form is submitted");

    try {
      let response = await axios.post(
        "http://localhost:3000/employee",
        employee
      );

      console.log(response.data);

      setEmployee({
        name: "",
        email: "",
        dept: "",
        salary: ""
      });

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="addPage">
      <div className="inner">
        <h1>Add Employee</h1>

        <form onSubmit={handleSubmit}>

          <label htmlFor="">Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter the emp name"
            value={name}
            onChange={handleChange}
          />

          <label htmlFor="">Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter the emp email"
            value={email}
            onChange={handleChange}
          />

          <label htmlFor="">Dept</label>
          <input
            type="text"
            name="dept"
            placeholder="Enter the dept name"
            value={dept}
            onChange={handleChange}
          />

          <label htmlFor="">Salary</label>
          <input
            type="number"
            name="salary"
            placeholder="Enter the emp salary"
            value={salary}
            onChange={handleChange}
          />

          <button>Add Employee</button>

        </form>
      </div>
    </div>
  );
};

export default AddEmp;