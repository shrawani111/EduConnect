
import { useEffect, useState } from "react";

const API = "http://localhost:5000/api/students";

function App() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const emptyForm = {
    name: "", email: "", phone: "", rollNumber: "",
    course: "", year: 1, address: ""
  };

  const [form, setForm] = useState(emptyForm);

  async function loadStudents() {
    try {
      setLoading(true);
      const response = await fetch(API);
      if (!response.ok) throw new Error("Could not load students");
      setStudents(await response.json());
      setError("");
    } catch {
      setError("Unable to connect to backend. Please check your server.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadStudents();
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const response = await fetch(
        editingId ? `${API}/${editingId}` : API,
        {
          method: editingId ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...form, year: Number(form.year) })
        }
      );

      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Operation failed");

      setShowForm(false);
      setEditingId(null);
      setForm(emptyForm);
      loadStudents();
    } catch (err) {
      alert(err.message);
    }
  }

  function editStudent(student) {
    setForm({
      name: student.name,
      email: student.email,
      phone: student.phone,
      rollNumber: student.rollNumber,
      course: student.course,
      year: student.year,
      address: student.address || ""
    });
    setEditingId(student._id);
    setShowForm(true);
  }

  async function deleteStudent(id) {
    if (!window.confirm("Are you sure you want to delete this student?")) return;

    try {
      const response = await fetch(`${API}/${id}`, { method: "DELETE" });
      if (!response.ok) throw new Error("Could not delete student");
      loadStudents();
    } catch (err) {
      alert(err.message);
    }
  }

  const filteredStudents = students.filter(student =>
    `${student.name} ${student.rollNumber} ${student.course}`
      .toLowerCase().includes(search.toLowerCase())
  );

  const stats = [
    { label: "Total Students", value: students.length, icon: "👨‍🎓", color: "bg-blue-100 text-blue-700" },
    { label: "Courses", value: new Set(students.map(s => s.course)).size, icon: "📚", color: "bg-purple-100 text-purple-700" },
    { label: "Academic Years", value: new Set(students.map(s => s.year)).size, icon: "🎓", color: "bg-green-100 text-green-700" },
    { label: "Active Records", value: students.length, icon: "📋", color: "bg-orange-100 text-orange-700" }
  ];

  return (
    <div className="min-h-screen bg-slate-50 md:flex">

      <aside className="bg-slate-900 text-white w-full md:w-64 md:min-h-screen p-6">
        <h1 className="text-2xl font-bold mb-2">🎓 EduConnect</h1>
        <p className="text-slate-400 text-sm mb-10">Student Management System</p>

        <p className="text-xs uppercase text-slate-500 font-semibold mb-3">Main Menu</p>
        <div className="bg-blue-600 rounded-lg p-3 font-medium">
          ▦ &nbsp; Dashboard
        </div>
        <div className="p-3 mt-2 text-slate-300">👨‍🎓 &nbsp; Students</div>
        <div className="p-3 text-slate-300">📚 &nbsp; Courses</div>
        <div className="p-3 text-slate-300">📅 &nbsp; Attendance</div>
        <div className="p-3 text-slate-300">📊 &nbsp; Performance</div>

        <div className="mt-12 border-t border-slate-700 pt-5 text-sm text-slate-400">
          EduConnect © 2026
        </div>
      </aside>

      <main className="flex-1 p-5 md:p-8">
        <header className="flex flex-wrap justify-between items-center gap-4 mb-8">
          <div>
            <p className="text-sm text-slate-500">Welcome, Admin 👋</p>
            <h2 className="text-3xl font-bold text-slate-800">Dashboard</h2>
            <p className="text-slate-500 mt-1">Manage your institution efficiently.</p>
          </div>
          <button
            onClick={() => {
              setForm(emptyForm);
              setEditingId(null);
              setShowForm(true);
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg font-semibold"
          >
            + Add Student
          </button>
        </header>

        {error && (
          <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-5">{error}</div>
        )}

        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-slate-500 text-sm">{stat.label}</p>
                  <h3 className="text-3xl font-bold text-slate-800 mt-2">{stat.value}</h3>
                </div>
                <div className={`text-2xl p-4 rounded-xl ${stat.color}`}>{stat.icon}</div>
              </div>
            </div>
          ))}
        </section>

        <section className="bg-white rounded-xl shadow-sm border border-slate-100 p-5">
          <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
            <div>
              <h3 className="text-xl font-bold text-slate-800">Student Management</h3>
              <p className="text-sm text-slate-500 mt-1">View and manage student records</p>
            </div>
            <input
              type="text"
              placeholder="Search students..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="border border-slate-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-sm">
                  <th className="p-4">Student</th>
                  <th className="p-4">Roll Number</th>
                  <th className="p-4">Course</th>
                  <th className="p-4">Year</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan="5" className="text-center p-8">Loading students...</td></tr>
                ) : filteredStudents.length === 0 ? (
                  <tr><td colSpan="5" className="text-center p-8 text-slate-500">No students found. Add your first student!</td></tr>
                ) : (
                  filteredStudents.map(student => (
                    <tr key={student._id} className="border-t border-slate-100 hover:bg-slate-50">
                      <td className="p-4">
                        <p className="font-semibold text-slate-800">{student.name}</p>
                        <p className="text-sm text-slate-500">{student.email}</p>
                      </td>
                      <td className="p-4 text-slate-600">{student.rollNumber}</td>
                      <td className="p-4 text-slate-600">{student.course}</td>
                      <td className="p-4 text-slate-600">{student.year}</td>
                      <td className="p-4">
                        <button onClick={() => editStudent(student)} className="text-blue-600 font-medium mr-3">Edit</button>
                        <button onClick={() => deleteStudent(student._id)} className="text-red-600 font-medium">Delete</button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

        {showForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
              <h3 className="text-xl font-bold mb-5">
                {editingId ? "Edit Student" : "Add New Student"}
              </h3>

              <form onSubmit={handleSubmit} className="space-y-3">
                {[
                  ["name", "Full Name", "text"],
                  ["email", "Email Address", "email"],
                  ["phone", "Phone Number", "tel"],
                  ["rollNumber", "Roll Number", "text"],
                  ["course", "Course", "text"],
                  ["year", "Academic Year", "number"],
                  ["address", "Address", "text"]
                ].map(([name, label, type]) => (
                  <div key={name}>
                    <label className="block text-sm font-medium text-slate-600 mb-1">{label}</label>
                    <input
                      required={name !== "address"}
                      type={type}
                      name={name}
                      min={type === "number" ? "1" : undefined}
                      value={form[name]}
                      onChange={handleChange}
                      className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-400"
                    />
                  </div>
                ))}

                <div className="flex justify-end gap-3 pt-4">
                  <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 border rounded-lg">Cancel</button>
                  <button type="submit" className="px-5 py-2 bg-blue-600 text-white rounded-lg">
                    {editingId ? "Update Student" : "Save Student"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
