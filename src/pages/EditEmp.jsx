import React, { useEffect, useState } from "react";
import axios from "axios";
import "./AddEmp.css";
import { useNavigate, useParams } from "react-router-dom";

const EditEmp = () => {

  let [employee, setEmployee] = useState({
    name: "",
    email: "",
    dept: "",
    salary: ""
  });

  let { name, email, dept, salary } = employee;

  let { id } = useParams();
  let navigate = useNavigate();

  // Get existing employee data
  useEffect(() => {
    let getEmployee = async () => {
      try {
        let response = await axios.get(
          `http://localhost:3000/employee/${id}`
        );

        setEmployee(response.data);

      } catch (error) {
        console.log(error);
      }
    };

    getEmployee();
  }, [id]);

  // Handle input changes
  let handleChange = (e) => {
    let { name, value } = e.target;

    setEmployee({
      ...employee,
      [name]: value
    });
  };

  // Update employee
  let handleSubmit = async (e) => {
    e.preventDefault();

    try {
      let response = await axios.put(
        `http://localhost:3000/employee/${id}`,
        employee
      );

      console.log(response.data);

      alert("Employee Updated Successfully");

      navigate("/");

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="addPage">
      <div className="inner">

        <h1>Edit Employee</h1>

        <form onSubmit={handleSubmit}>

          <label>Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter the emp name"
            value={name}
            onChange={handleChange}
          />

          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter the emp email"
            value={email}
            onChange={handleChange}
          />

          <label>Dept</label>
          <input
            type="text"
            name="dept"
            placeholder="Enter the dept name"
            value={dept}
            onChange={handleChange}
          />

          <label>Salary</label>
          <input
            type="number"
            name="salary"
            placeholder="Enter the emp salary"
            value={salary}
            onChange={handleChange}
          />

          <button>Update Employee</button>

        </form>

      </div>
    </div>
  );
};

export default EditEmp;