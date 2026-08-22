import React, { useEffect, useState } from "react";
import { deleteEmployee, getEmployees } from "../service/empService";
import "./empList.css";
import { useNavigate } from "react-router-dom";

const EmpList = () => {
  const [employees, setEmployees] = useState([]);

  // Search state
  const [search, setSearch] = useState("");

  let navigate = useNavigate();

  const getData = async () => {
    try {
      const res = await getEmployees();

      console.log(res);

      setEmployees(res);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const handleDelete = async (id) => {
    try {
      await deleteEmployee(id);

      console.log("employee deleted successfully");

      getData();
    } catch (err) {
      console.log(err);
    }
  };

  let handleClick = () => {
    navigate("/add");
  };

  // Search operation
  const filteredEmployees = employees.filter((emp) =>
    emp.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="empListPage">

      {/* Header */}
      <div className="empListHeader">
        <div>
          <h1>Employee Details</h1>

          <p>Manage and view all employees in your organization</p>
        </div>
      </div>

      {/* Search + Actions */}
      <div className="empListTools">

        <div className="searchBox">
          <input
            type="text"
            placeholder="Search employee..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <button
          className="addEmployeeBtn"
          onClick={handleClick}
        >
          + Add Employee
        </button>

      </div>

      {/* Table */}
      <div className="tableContainer">
        <table className="empTable">

          <thead>
            <tr>
              <th>EID</th>
              <th>Employee Name</th>
              <th>Email</th>
              <th>Salary</th>
              <th>Department</th>
              <th>Edit</th>
              <th>Delete</th>
            </tr>
          </thead>

          <tbody>

            {filteredEmployees.length > 0 ? (

              filteredEmployees.map((emp) => (

                <tr key={emp.id}>

                  <td>#{emp.id}</td>

                  <td>{emp.name}</td>

                  <td>{emp.email}</td>

                  <td>₹{emp.salary}</td>

                  <td>{emp.dept}</td>

                  <td>
                    <button
                      onClick={() => navigate(`/edit/${emp.id}`)}
                    >
                      Edit
                    </button>
                  </td>

                  <td>
                    <button
                      onClick={() => handleDelete(emp.id)}
                    >
                      Delete
                    </button>
                  </td>

                </tr>

              ))

            ) : (

              <tr>
                <td colSpan="7" className="emptyState">
                  No employees found
                </td>
              </tr>

            )}

          </tbody>

        </table>
      </div>

    </div>
  );
};

export default EmpList;