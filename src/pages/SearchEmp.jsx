import React, { useState } from "react";
import axios from "axios";

const SearchEmp = () => {

  let [search, setSearch] = useState("");
  let [employee, setEmployee] = useState(null);

  let handleSearch = async () => {

    try {
      let response = await axios.get(
        `http://localhost:3000/employee?name=${search}`
      );

      if (response.data.length > 0) {
        setEmployee(response.data[0]);
      } else {
        setEmployee(null);
        alert("Employee not found");
      }

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>

      <h1>Search Employee</h1>

      <input
        type="text"
        placeholder="Enter employee name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button onClick={handleSearch}>
        Search
      </button>

      {employee && (
        <div>

          <h2>Employee Details</h2>

          <p>Name: {employee.name}</p>
          <p>Email: {employee.email}</p>
          <p>Department: {employee.dept}</p>
          <p>Salary: {employee.salary}</p>

        </div>
      )}

    </div>
  );
};

export default SearchEmp;