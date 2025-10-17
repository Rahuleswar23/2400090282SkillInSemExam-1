import React, { useState } from "react";

function StudentForm() {
  const [student, setStudent] = useState({
    name: "",
    age: "",
    className: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setStudent({ ...student, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Name: ${student.name}\nAge: ${student.age}\nClass: ${student.className}`);
    setStudent({ name: "", age: "", className: "" }); // Reset form after submit
  };

  return (
    <div style={styles.container}>
      <h2>Student Form</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          name="name"
          placeholder="Enter name"
          value={student.name}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="age"
          placeholder="Enter age"
          value={student.age}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="className"
          placeholder="Enter class"
          value={student.className}
          onChange={handleChange}
          required
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

const styles = {
  container: { textAlign: "center", marginTop: "50px" },
  form: {
    display: "flex",
    flexDirection: "column",
    width: "250px",
    margin: "auto",
    gap: "10px"
  }
};

export default StudentForm;
