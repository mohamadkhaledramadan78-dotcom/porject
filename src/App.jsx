import { useState } from 'react';

const App = () => {
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [age, setAge] = useState("");

  const [students, setStudents] = useState([]);
  const [showStudents, setShowStudents] = useState(false);

  // Read Excel
  const getData = () => {
    fetch('https://api-69ct.onrender.com/students')
      .then(response => response.json())
      .then(data => {
        const serverData = data.map(student => ({
          id: student.ID,
          name: student.Name,
          age: student.Age
        }));

        setStudents(serverData);
        setShowStudents(true);
      })
      .catch(error => console.log(error));
  };

  // Clear displayed data
  const clearData = () => {
    setStudents([]);
    setShowStudents(false);
  };

  // Create Student
  const CreateStudents = () => {
    fetch('https://api-69ct.onrender.com/CreateStudents', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ID: id,
        Name: name,
        Age: age
      })
    })
      .then(res => res.text())
      .then(data => {
        console.log(data);

        setId("");
        setName("");
        setAge("");

        if (showStudents) {
          getData();
        }
      })
      .catch(error => console.log(error));
  };

  return (
    <div className="container py-5">

      {/* Header */}
      <div className="bg-primary text-white rounded-4 p-4 mb-4 shadow">
        <h1 className="fw-bold mb-2">Students Dashboard</h1>
        <p className="mb-0">
          Student Management System
        </p>
      </div>

      {/* Statistics */}
      <div className="row g-3 mb-4">

        <div className="col-md-6">
          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body p-4">
              <h6 className="text-secondary">Total Students</h6>
              <h2 className="fw-bold text-primary">
                {students.length}
              </h2>
              <p className="text-secondary mb-0">
                Registered students
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body p-4">
              <h6 className="text-secondary">Database</h6>
              <h2 className="fw-bold text-success">Excel</h2>
              <p className="text-secondary mb-0">
                Connected API
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Create Student */}
      <div className="card border-0 shadow-sm rounded-4 mb-4">
        <div className="card-body p-4">

          <h3 className="fw-bold mb-4">
            Add New Student
          </h3>

          <div className="row g-3">

            <div className="col-md-4">
              <label className="form-label fw-semibold">
                Student ID
              </label>
              <input
                type="text"
                className="form-control form-control-lg"
                placeholder="Enter student ID"
                value={id}
                onChange={(e) => setId(e.target.value)}
              />
            </div>

            <div className="col-md-4">
              <label className="form-label fw-semibold">
                Student Name
              </label>
              <input
                type="text"
                className="form-control form-control-lg"
                placeholder="Enter student name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="col-md-4">
              <label className="form-label fw-semibold">
                Age
              </label>
              <input
                type="number"
                className="form-control form-control-lg"
                placeholder="Enter age"
                value={age}
                onChange={(e) => setAge(e.target.value)}
              />
            </div>

            <div className="col-12">
              <button
                className="btn btn-primary btn-lg w-100"
                onClick={CreateStudents}
                disabled={id === "" || name === "" || age === ""}
              >
                + Create Student
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* Student List */}
      <div className="card border-0 shadow-sm rounded-4">
        <div className="card-body p-4">

          <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4">
            <div>
              <h3 className="fw-bold mb-1">Student List</h3>
              <p className="text-secondary mb-0">
                Manage your student records
              </p>
            </div>

            <span className="badge bg-primary fs-6">
              {students.length} Students
            </span>
          </div>

          <div className="d-flex gap-2 flex-wrap mb-4">

            <button
              className="btn btn-success"
              onClick={getData}
            >
              Read Excel
            </button>

            <button
              className="btn btn-danger"
              onClick={clearData}
            >
              Clear Data
            </button>

          </div>

          {showStudents && (
            <div className="table-responsive">
              <table className="table table-hover table-bordered align-middle">

                <thead className="table-primary">
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Age</th>
                  </tr>
                </thead>

                <tbody>
                  {students.map((student) => (
                    <tr key={student.id}>
                      <td>{student.id}</td>
                      <td>{student.name}</td>
                      <td>{student.age}</td>
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          )}

          {!showStudents && (
            <div className="text-center text-secondary py-4">
              Click Read Excel to display students.
            </div>
          )}

        </div>
      </div>

    </div>
  );
};

export default App;