import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";


import Login from "./pages/Login";
import AddEmp from "./pages/AddEmp";
import EmpList from "./pages/EmpList";
import EditEmp from "./pages/EditEmp";
import SearchEmp from "./pages/SearchEmp";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/add" element={<AddEmp />} />
        <Route path="/list" element={<EmpList />} />
        <Route path="/edit/:id" element={<EditEmp />} />
        <Route path="/search" element={<SearchEmp />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;