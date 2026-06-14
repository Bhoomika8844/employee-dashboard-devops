import { useState } from "react";

function Dashboard() {
  const [employees, setEmployees] = useState([
    {
      id: 1,
      name: "Rahul Sharma",
      email: "rahul@gmail.com",
      department: "IT",
      salary: 50000,
    },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");
  const [salary, setSalary] = useState("");

  const addEmployee = () => {
    if (!name || !email || !department || !salary) {
      alert("Please fill all fields");
      return;
    }

    if (isEditing) {
      setEmployees(
        employees.map((emp) =>
          emp.id === editId
            ? {
                ...emp,
                name,
                email,
                department,
                salary,
              }
            : emp
        )
      );

      setIsEditing(false);
      setEditId(null);
    } else {
      const newEmployee = {
  id: employees.length + 1,
  name,
  email,
  department,
  salary,
};

      setEmployees([...employees, newEmployee]);
    }

    setName("");
    setEmail("");
    setDepartment("");
    setSalary("");

    setShowForm(false);
  };

  const deleteEmployee = (id) => {
    setEmployees(employees.filter((emp) => emp.id !== id));
  };

  const handleEdit = (employee) => {
    setName(employee.name);
    setEmail(employee.email);
    setDepartment(employee.department);
    setSalary(employee.salary);

    setEditId(employee.id);
    setIsEditing(true);
    setShowForm(true);
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-slate-900 text-white p-5">
        <h1 className="text-3xl font-bold mb-10">
          AutoDeploy
        </h1>

        <div className="space-y-4">
          <div className="bg-blue-600 p-3 rounded-lg">
            Dashboard
          </div>

          <div className="p-3 cursor-pointer">
            Employees
          </div>

          <div
            className="p-3 cursor-pointer"
            onClick={() => {
              setShowForm(true);
              setIsEditing(false);
              setName("");
              setEmail("");
              setDepartment("");
              setSalary("");
            }}
          >
            Add Employee
          </div>

          <div className="p-3 cursor-pointer">
            Reports
          </div>

          <div className="p-3 cursor-pointer">
            Settings
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">
        <h1 className="text-4xl font-bold mb-8">
          Employee Dashboard
        </h1>

        {/* Total Employees */}
        <div className="bg-white rounded-xl shadow-md p-6 w-72 mb-8">
          <h3 className="text-gray-500">
            Total Employees
          </h3>

          <p className="text-4xl font-bold">
            {employees.length}
          </p>
        </div>

        {/* Employee Table */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex justify-end mb-5">
            <button
              onClick={() => {
                setShowForm(true);
                setIsEditing(false);
                setName("");
                setEmail("");
                setDepartment("");
                setSalary("");
              }}
              className="bg-blue-600 text-white px-5 py-2 rounded-lg"
            >
              Add Employee
            </button>
          </div>

          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3">ID</th>
                <th className="text-left py-3">Name</th>
                <th className="text-left py-3">Email</th>
                <th className="text-left py-3">Department</th>
                <th className="text-left py-3">Salary</th>
                <th className="text-left py-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {employees.map((emp) => (
                <tr
                  key={emp.id}
                  className="border-b"
                >
                  <td className="py-3">{emp.id}</td>
                  <td>{emp.name}</td>
                  <td>{emp.email}</td>
                  <td>{emp.department}</td>
                  <td>₹{emp.salary}</td>

                  <td>
                    <button
                      onClick={() => handleEdit(emp)}
                      className="bg-green-500 text-white px-3 py-1 rounded mr-2"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() =>
                        deleteEmployee(emp.id)
                      }
                      className="bg-red-500 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Popup Form */}
        {showForm && (
          <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
            <div className="bg-white p-6 rounded-lg w-[400px]">
              <h2 className="text-2xl font-bold mb-4">
                {isEditing
                  ? "Edit Employee"
                  : "Add Employee"}
              </h2>

              <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) =>
                  setName(e.target.value)
                }
                className="border p-2 w-full mb-3 rounded"
              />

              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                className="border p-2 w-full mb-3 rounded"
              />

              <select
  value={department}
  onChange={(e) => setDepartment(e.target.value)}
  className="border p-2 w-full mb-3 rounded"
>
  <option value="">Select Department</option>
  <option value="IT">IT</option>
  <option value="HR">HR</option>
  <option value="Finance">Finance</option>
  <option value="Marketing">Marketing</option>
  <option value="Sales">Sales</option>
  <option value="Operations">Operations</option>
</select>

              <input
                type="number"
                placeholder="Salary"
                value={salary}
                onChange={(e) =>
                  setSalary(e.target.value)
                }
                className="border p-2 w-full mb-4 rounded"
              />

              <div className="flex gap-3">
                <button
                  onClick={addEmployee}
                  className="bg-green-600 text-white px-4 py-2 rounded"
                >
                  {isEditing
                    ? "Update"
                    : "Save"}
                </button>

                <button
                  onClick={() => {
                    setShowForm(false);
                    setIsEditing(false);
                  }}
                  className="bg-red-600 text-white px-4 py-2 rounded"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;