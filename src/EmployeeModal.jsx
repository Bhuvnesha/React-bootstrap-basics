import React, { useState } from "react";

const EmployeeModal = ({ selectedEmployee, onClose }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(selectedEmployee?.name || "");
  const [salary, setSalary] = useState(selectedEmployee?.salary || "");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name === "name") {
      setName(value);
    } else if (name === "salary") {
      setSalary(value);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Perform the update logic here
    console.log("Updating employee:", { id: selectedEmployee.id, name, salary });
    onClose();
  };

  return (
    <div className="modal">
      <div className="modal-content">
        <h2>{isEditing ? "Edit" : "View"} Employee Details</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Name:</label>
            <input
              type="text"
              id="name"
              name="name"
              value={selectedEmployee.name}
              onChange={handleInputChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="salary">Salary:</label>
            <input
              type="number"
              id="salary"
              name="salary"
              value={selectedEmployee.salary}
              onChange={handleInputChange}
            />
          </div>
          <button type="submit">{isEditing ? "Save" : "Close"}</button>
        </form>
      </div>
    </div>
  );
};

export default EmployeeModal;