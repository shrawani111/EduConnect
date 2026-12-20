
import { useEffect, useState } from "react";

const API = "http://localhost:5000/api/students";
const COURSES_API = "http://localhost:5000/api/courses";
const ATTENDANCE_API = "http://localhost:5000/api/attendance";
const PERFORMANCE_API = "http://localhost:5000/api/performance";

function App() {
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [performance, setPerformance] = useState([]);

  const [activePage, setActivePage] = useState("Dashboard");
  const [search, setSearch] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showCourseForm, setShowCourseForm] = useState(false);
  const [editingCourseId, setEditingCourseId] = useState(null);
  const [courseError, setCourseError] = useState("");

  const [showAttendanceForm, setShowAttendanceForm] = useState(false);
  const [editingAttendanceId, setEditingAttendanceId] = useState(null);
  const [attendanceError, setAttendanceError] = useState("");

  const [showPerformanceForm, setShowPerformanceForm] = useState(false);
  const [editingPerformanceId, setEditingPerformanceId] = useState(null);
  const [performanceError, setPerformanceError] = useState("");

  const emptyForm = {
    name: "", email: "", phone: "", rollNumber: "",
    course: "", year: 1, address: ""
  };

  const emptyCourseForm = {
    courseName: "", courseCode: "", description: "",
    duration: "", instructor: ""
  };

  const emptyAttendanceForm = {
    student: "",
    date: new Date().toISOString().slice(0, 10),
    status: "Present",
    remarks: ""
  };

  const emptyPerformanceForm = {
    student: "",
    subject: "",
    totalMarks: "",
    obtainedMarks: ""
  };

  const [form, setForm] = useState(emptyForm);
  const [courseForm, setCourseForm] = useState(emptyCourseForm);
  const [attendanceForm, setAttendanceForm] = useState(emptyAttendanceForm);
  const [performanceForm, setPerformanceForm] = useState(emptyPerformanceForm);

  // Load students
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

  // Load courses
  async function loadCourses() {
    try {
      const response = await fetch(COURSES_API);
      if (!response.ok) throw new Error("Could not load courses");
      setCourses(await response.json());
      setCourseError("");
    } catch {
      setCourseError("Unable to load courses. Please check your backend.");
    }
  }

  // Load attendance
  async function loadAttendance() {
    try {
      const response = await fetch(ATTENDANCE_API);
      if (!response.ok) throw new Error("Could not load attendance");
      setAttendance(await response.json());
      setAttendanceError("");
    } catch {
      setAttendanceError("Unable to load attendance. Please check your backend.");
    }
  }

  // Load performance
  async function loadPerformance() {
    try {
      const response = await fetch(PERFORMANCE_API);
      if (!response.ok) throw new Error("Could not load performance records");
      setPerformance(await response.json());
      setPerformanceError("");
    } catch {
      setPerformanceError("Unable to load performance records. Please check your backend.");
    }
  }

  useEffect(() => {
    loadStudents();
    loadCourses();
    loadAttendance();
    loadPerformance();
  }, []);

  // Student form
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
      await loadStudents();
      await loadAttendance();
      await loadPerformance();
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
      await loadStudents();
      await loadAttendance();
      await loadPerformance();
    } catch (err) {
      alert(err.message);
    }
  }

  // Course form
  function handleCourseChange(e) {
    setCourseForm({ ...courseForm, [e.target.name]: e.target.value });
  }

  async function handleCourseSubmit(e) {
    e.preventDefault();

    try {
      const response = await fetch(
        editingCourseId ? `${COURSES_API}/${editingCourseId}` : COURSES_API,
        {
          method: editingCourseId ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(courseForm)
        }
      );

      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Course operation failed");

      setShowCourseForm(false);
      setEditingCourseId(null);
      setCourseForm(emptyCourseForm);
      await loadCourses();
    } catch (err) {
      alert(err.message);
    }
  }

  function editCourse(course) {
    setCourseForm({
      courseName: course.courseName,
      courseCode: course.courseCode,
      description: course.description || "",
      duration: course.duration,
      instructor: course.instructor
    });
    setEditingCourseId(course._id);
    setShowCourseForm(true);
  }

  async function deleteCourse(id) {
    if (!window.confirm("Are you sure you want to delete this course?")) return;

    try {
      const response = await fetch(`${COURSES_API}/${id}`, { method: "DELETE" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Could not delete course");
      await loadCourses();
    } catch (err) {
      alert(err.message);
    }
  }

  // Attendance form
  function handleAttendanceChange(e) {
    setAttendanceForm({
      ...attendanceForm,
      [e.target.name]: e.target.value
    });
  }

  async function handleAttendanceSubmit(e) {
    e.preventDefault();

    try {
      const response = await fetch(
        editingAttendanceId
          ? `${ATTENDANCE_API}/${editingAttendanceId}`
          : ATTENDANCE_API,
        {
          method: editingAttendanceId ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(attendanceForm)
        }
      );

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Attendance operation failed");
      }

      setShowAttendanceForm(false);
      setEditingAttendanceId(null);
      setAttendanceForm(emptyAttendanceForm);
      await loadAttendance();
    } catch (err) {
      alert(err.message);
    }
  }

  function editAttendance(record) {
    setAttendanceForm({
      student: record.student?._id || "",
      date: record.date ? new Date(record.date).toISOString().slice(0, 10) : "",
      status: record.status,
      remarks: record.remarks || ""
    });

    setEditingAttendanceId(record._id);
    setShowAttendanceForm(true);
  }

  async function deleteAttendance(id) {
    if (!window.confirm("Are you sure you want to delete this attendance record?")) return;

    try {
      const response = await fetch(`${ATTENDANCE_API}/${id}`, {
        method: "DELETE"
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Could not delete attendance");
      }

      await loadAttendance();
    } catch (err) {
      alert(err.message);
    }
  }

  // Performance form
  function handlePerformanceChange(e) {
    setPerformanceForm({
      ...performanceForm,
      [e.target.name]: e.target.value
    });
  }

  async function handlePerformanceSubmit(e) {
    e.preventDefault();

    const totalMarks = Number(performanceForm.totalMarks);
    const obtainedMarks = Number(performanceForm.obtainedMarks);

    if (
      !Number.isFinite(totalMarks) ||
      !Number.isFinite(obtainedMarks) ||
      totalMarks <= 0 ||
      obtainedMarks < 0 ||
      obtainedMarks > totalMarks
    ) {
      alert("Please enter valid marks. Obtained marks cannot exceed total marks.");
      return;
    }

    try {
      const response = await fetch(
        editingPerformanceId
          ? `${PERFORMANCE_API}/${editingPerformanceId}`
          : PERFORMANCE_API,
        {
          method: editingPerformanceId ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            student: performanceForm.student,
            subject: performanceForm.subject,
            totalMarks,
            obtainedMarks
          })
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Performance operation failed");
      }

      setShowPerformanceForm(false);
      setEditingPerformanceId(null);
      setPerformanceForm(emptyPerformanceForm);
      await loadPerformance();
    } catch (err) {
      alert(err.message);
    }
  }

  function editPerformance(record) {
    setPerformanceForm({
      student: record.student?._id || "",
      subject: record.subject,
      totalMarks: record.totalMarks,
      obtainedMarks: record.obtainedMarks
    });

    setEditingPerformanceId(record._id);
    setShowPerformanceForm(true);
  }

  async function deletePerformance(id) {
    if (!window.confirm("Are you sure you want to delete this performance record?")) return;

    try {
      const response = await fetch(`${PERFORMANCE_API}/${id}`, {
        method: "DELETE"
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Could not delete performance record");
      }

      await loadPerformance();
    } catch (err) {
      alert(err.message);
    }
  }

  function openPerformanceForm() {
    if (students.length === 0) {
      alert("Please add a student before adding performance records.");
      return;
    }

    setPerformanceForm({
      ...emptyPerformanceForm,
      student: students[0]._id
    });

    setEditingPerformanceId(null);
    setShowPerformanceForm(true);
  }

  // Search
  const filteredStudents = students.filter(student =>
    `${student.name} ${student.rollNumber} ${student.course}`
      .toLowerCase().includes(search.toLowerCase())
  );

  const filteredCourses = courses.filter(course =>
    `${course.courseName} ${course.courseCode} ${course.instructor}`
      .toLowerCase().includes(search.toLowerCase())
  );

  const filteredAttendance = attendance.filter(record =>
    `${record.student?.name || ""} ${record.student?.rollNumber || ""} ${record.status}`
      .toLowerCase().includes(search.toLowerCase())
  );

  const filteredPerformance = performance.filter(record =>
    `${record.student?.name || ""} ${record.student?.rollNumber || ""} ${record.subject} ${record.grade}`
      .toLowerCase().includes(search.toLowerCase())
  );

  const stats = [
    {
      label: "Total Students",
      value: students.length,
      icon: "👨‍🎓",
      color: "bg-blue-100 text-blue-700"
    },
    {
      label: "Total Courses",
      value: courses.length,
      icon: "📚",
      color: "bg-purple-100 text-purple-700"
    },
    {
      label: "Academic Years",
      value: new Set(students.map(s => s.year)).size,
      icon: "🎓",
      color: "bg-green-100 text-green-700"
    },
    {
      label: "Attendance Records",
      value: attendance.length,
      icon: "📅",
      color: "bg-orange-100 text-orange-700"
    }
  ];

  function openStudentForm() {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(true);
  }

  function openCourseForm() {
    setCourseForm(emptyCourseForm);
    setEditingCourseId(null);
    setShowCourseForm(true);
  }

  function openAttendanceForm() {
    if (students.length === 0) {
      alert("Please add a student before marking attendance.");
      return;
    }

    setAttendanceForm({
      ...emptyAttendanceForm,
      student: students[0]._id
    });
    setEditingAttendanceId(null);
    setShowAttendanceForm(true);
  }

  return (
    <div className="min-h-screen bg-slate-50 md:flex">

      {/* Sidebar */}
      <aside className="bg-slate-900 text-white w-full md:w-64 md:min-h-screen p-6">
        <h1 className="text-2xl font-bold mb-2">🎓 EduConnect</h1>
        <p className="text-slate-400 text-sm mb-10">Student Management System</p>

        <p className="text-xs uppercase text-slate-500 font-semibold mb-3">
          Main Menu
        </p>

        {[
          { name: "Dashboard", icon: "▦" },
          { name: "Students", icon: "👨‍🎓" },
          { name: "Courses", icon: "📚" },
          { name: "Attendance", icon: "📅" },
          { name: "Performance", icon: "📊" }
        ].map(item => (
          <button
            key={item.name}
            onClick={() => {
              setActivePage(item.name);
              setSearch("");
            }}
            className={`w-full text-left p-3 rounded-lg mb-2 transition ${
              activePage === item.name
                ? "bg-blue-600 text-white"
                : "text-slate-300 hover:bg-slate-800"
            }`}
          >
            {item.icon} &nbsp; {item.name}
          </button>
        ))}

        <div className="mt-12 border-t border-slate-700 pt-5 text-sm text-slate-400">
          EduConnect © 2026
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-5 md:p-8">

        {/* Header */}
        <header className="flex flex-wrap justify-between items-center gap-4 mb-8">
          <div>
            <p className="text-sm text-slate-500">Welcome, Admin 👋</p>
            <h2 className="text-3xl font-bold text-slate-800">{activePage}</h2>
            <p className="text-slate-500 mt-1">
              Manage your institution efficiently.
            </p>
          </div>

          {(activePage === "Dashboard" || activePage === "Students") && (
            <button
              onClick={openStudentForm}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg font-semibold"
            >
              + Add Student
            </button>
          )}

          {activePage === "Courses" && (
            <button
              onClick={openCourseForm}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg font-semibold"
            >
              + Add Course
            </button>
          )}

          {activePage === "Attendance" && (
            <button
              onClick={openAttendanceForm}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg font-semibold"
            >
              + Mark Attendance
            </button>
          )}

          {activePage === "Performance" && (
            <button
              onClick={openPerformanceForm}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg font-semibold"
            >
              + Add Performance
            </button>
          )}
        </header>

        {/* Dashboard */}
        {activePage === "Dashboard" && (
          <>
            {error && (
              <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-5">
                {error}
              </div>
            )}

            <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-white p-6 rounded-xl shadow-sm border border-slate-100"
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-slate-500 text-sm">{stat.label}</p>
                      <h3 className="text-3xl font-bold text-slate-800 mt-2">
                        {stat.value}
                      </h3>
                    </div>
                    <div className={`text-2xl p-4 rounded-xl ${stat.color}`}>
                      {stat.icon}
                    </div>
                  </div>
                </div>
              ))}
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                <h3 className="text-lg font-bold text-slate-800">Student Management</h3>
                <p className="text-slate-500 text-sm mt-2">
                  Total registered students: {students.length}
                </p>
                <button
                  onClick={() => setActivePage("Students")}
                  className="mt-5 text-blue-600 font-semibold"
                >
                  Manage Students →
                </button>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                <h3 className="text-lg font-bold text-slate-800">Course Management</h3>
                <p className="text-slate-500 text-sm mt-2">
                  Total available courses: {courses.length}
                </p>
                <button
                  onClick={() => setActivePage("Courses")}
                  className="mt-5 text-blue-600 font-semibold"
                >
                  Manage Courses →
                </button>
              </div>
            </div>
          </>
        )}

        {/* Students Page */}
        {activePage === "Students" && (
          <section className="bg-white rounded-xl shadow-sm border border-slate-100 p-5">
            {error && (
              <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-5">
                {error}
              </div>
            )}

            <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
              <div>
                <h3 className="text-xl font-bold text-slate-800">Student Management</h3>
                <p className="text-sm text-slate-500 mt-1">
                  View and manage student records
                </p>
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
                        <td className="p-4 whitespace-nowrap">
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
        )}

        {/* Courses Page */}
        {activePage === "Courses" && (
          <section className="bg-white rounded-xl shadow-sm border border-slate-100 p-5">
            {courseError && (
              <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-5">{courseError}</div>
            )}

            <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
              <div>
                <h3 className="text-xl font-bold text-slate-800">Course Management</h3>
                <p className="text-sm text-slate-500 mt-1">View and manage available courses</p>
              </div>
              <input
                type="text"
                placeholder="Search courses..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="border border-slate-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 text-sm">
                    <th className="p-4">Course Name</th>
                    <th className="p-4">Course Code</th>
                    <th className="p-4">Duration</th>
                    <th className="p-4">Instructor</th>
                    <th className="p-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCourses.length === 0 ? (
                    <tr><td colSpan="5" className="text-center p-8 text-slate-500">No courses found. Add your first course!</td></tr>
                  ) : (
                    filteredCourses.map(course => (
                      <tr key={course._id} className="border-t border-slate-100 hover:bg-slate-50">
                        <td className="p-4">
                          <p className="font-semibold text-slate-800">{course.courseName}</p>
                          <p className="text-sm text-slate-500">{course.description}</p>
                        </td>
                        <td className="p-4 text-slate-600">{course.courseCode}</td>
                        <td className="p-4 text-slate-600">{course.duration}</td>
                        <td className="p-4 text-slate-600">{course.instructor}</td>
                        <td className="p-4 whitespace-nowrap">
                          <button onClick={() => editCourse(course)} className="text-blue-600 font-medium mr-3">Edit</button>
                          <button onClick={() => deleteCourse(course._id)} className="text-red-600 font-medium">Delete</button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Attendance Page */}
        {activePage === "Attendance" && (
          <section className="bg-white rounded-xl shadow-sm border border-slate-100 p-5">
            {attendanceError && (
              <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-5">
                {attendanceError}
              </div>
            )}

            <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
              <div>
                <h3 className="text-xl font-bold text-slate-800">Attendance Management</h3>
                <p className="text-sm text-slate-500 mt-1">
                  Mark and manage student attendance
                </p>
              </div>

              <input
                type="text"
                placeholder="Search student or status..."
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
                    <th className="p-4">Date</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Remarks</th>
                    <th className="p-4">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredAttendance.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="text-center p-8 text-slate-500">
                        No attendance records found. Mark attendance to get started!
                      </td>
                    </tr>
                  ) : (
                    filteredAttendance.map(record => (
                      <tr key={record._id} className="border-t border-slate-100 hover:bg-slate-50">
                        <td className="p-4 font-semibold text-slate-800">
                          {record.student?.name || "Student unavailable"}
                        </td>
                        <td className="p-4 text-slate-600">
                          {record.student?.rollNumber || "-"}
                        </td>
                        <td className="p-4 text-slate-600">
                          {record.date ? new Date(record.date).toLocaleDateString() : "-"}
                        </td>
                        <td className="p-4">
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                            record.status === "Present"
                              ? "bg-green-100 text-green-700"
                              : record.status === "Absent"
                              ? "bg-red-100 text-red-700"
                              : "bg-yellow-100 text-yellow-700"
                          }`}>
                            {record.status}
                          </span>
                        </td>
                        <td className="p-4 text-slate-600">{record.remarks || "-"}</td>
                        <td className="p-4 whitespace-nowrap">
                          <button onClick={() => editAttendance(record)} className="text-blue-600 font-medium mr-3">Edit</button>
                          <button onClick={() => deleteAttendance(record._id)} className="text-red-600 font-medium">Delete</button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Performance Page */}
        {activePage === "Performance" && (
          <section className="bg-white rounded-xl shadow-sm border border-slate-100 p-5">
            {performanceError && (
              <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-5">
                {performanceError}
              </div>
            )}

            <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
              <div>
                <h3 className="text-xl font-bold text-slate-800">Academic Performance</h3>
                <p className="text-sm text-slate-500 mt-1">
                  View and manage student marks, percentages and grades
                </p>
              </div>

              <input
                type="text"
                placeholder="Search student or subject..."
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
                    <th className="p-4">Subject</th>
                    <th className="p-4">Total Marks</th>
                    <th className="p-4">Obtained Marks</th>
                    <th className="p-4">Percentage</th>
                    <th className="p-4">Grade</th>
                    <th className="p-4">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredPerformance.length === 0 ? (
                    <tr>
                      <td colSpan="8" className="text-center p-8 text-slate-500">
                        No performance records found. Add a performance record to get started!
                      </td>
                    </tr>
                  ) : (
                    filteredPerformance.map(record => (
                      <tr key={record._id} className="border-t border-slate-100 hover:bg-slate-50">
                        <td className="p-4 font-semibold text-slate-800">
                          {record.student?.name || "Student unavailable"}
                        </td>
                        <td className="p-4 text-slate-600">
                          {record.student?.rollNumber || "-"}
                        </td>
                        <td className="p-4 text-slate-600">{record.subject}</td>
                        <td className="p-4 text-slate-600">{record.totalMarks}</td>
                        <td className="p-4 text-slate-600">{record.obtainedMarks}</td>
                        <td className="p-4 text-slate-600">{record.percentage}%</td>
                        <td className="p-4">
                          <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                            record.grade === "F"
                              ? "bg-red-100 text-red-700"
                              : "bg-green-100 text-green-700"
                          }`}>
                            {record.grade}
                          </span>
                        </td>
                        <td className="p-4 whitespace-nowrap">
                          <button
                            onClick={() => editPerformance(record)}
                            className="text-blue-600 font-medium mr-3"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => deletePerformance(record._id)}
                            className="text-red-600 font-medium"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </main>

      {/* Student Form Modal */}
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

      {/* Course Form Modal */}
      {showCourseForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-bold mb-5">
              {editingCourseId ? "Edit Course" : "Add New Course"}
            </h3>

            <form onSubmit={handleCourseSubmit} className="space-y-3">
              {[
                ["courseName", "Course Name"],
                ["courseCode", "Course Code"],
                ["duration", "Duration"],
                ["instructor", "Instructor Name"]
              ].map(([name, label]) => (
                <div key={name}>
                  <label className="block text-sm font-medium text-slate-600 mb-1">{label}</label>
                  <input
                    required
                    type="text"
                    name={name}
                    value={courseForm[name]}
                    onChange={handleCourseChange}
                    className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </div>
              ))}

              <div>
                <label className="block text-sm font-medium text-slate-600 mb-1">Description</label>
                <textarea
                  name="description"
                  value={courseForm.description}
                  onChange={handleCourseChange}
                  rows="3"
                  className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button type="button" onClick={() => setShowCourseForm(false)} className="px-4 py-2 border rounded-lg">Cancel</button>
                <button type="submit" className="px-5 py-2 bg-blue-600 text-white rounded-lg">
                  {editingCourseId ? "Update Course" : "Save Course"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Attendance Form Modal */}
      {showAttendanceForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-bold mb-5">
              {editingAttendanceId ? "Edit Attendance" : "Mark Attendance"}
            </h3>

            <form onSubmit={handleAttendanceSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-600 mb-1">Select Student</label>
                <select
                  name="student"
                  value={attendanceForm.student}
                  onChange={handleAttendanceChange}
                  required
                  className="w-full border border-slate-300 rounded-lg p-2.5"
                >
                  <option value="">Choose a student</option>
                  {students.map(student => (
                    <option key={student._id} value={student._id}>
                      {student.name} ({student.rollNumber})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-600 mb-1">Attendance Date</label>
                <input
                  type="date"
                  name="date"
                  value={attendanceForm.date}
                  onChange={handleAttendanceChange}
                  required
                  className="w-full border border-slate-300 rounded-lg p-2.5"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-600 mb-1">Attendance Status</label>
                <select
                  name="status"
                  value={attendanceForm.status}
                  onChange={handleAttendanceChange}
                  required
                  className="w-full border border-slate-300 rounded-lg p-2.5"
                >
                  <option value="Present">Present</option>
                  <option value="Absent">Absent</option>
                  <option value="Late">Late</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-600 mb-1">Remarks (Optional)</label>
                <textarea
                  name="remarks"
                  value={attendanceForm.remarks}
                  onChange={handleAttendanceChange}
                  rows="3"
                  className="w-full border border-slate-300 rounded-lg p-2.5"
                  placeholder="Enter remarks..."
                />
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAttendanceForm(false)}
                  className="px-4 py-2 border rounded-lg"
                >
                  Cancel
                </button>
                <button type="submit" className="px-5 py-2 bg-blue-600 text-white rounded-lg">
                  {editingAttendanceId ? "Update Attendance" : "Save Attendance"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Performance Form Modal */}
      {showPerformanceForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-bold mb-5">
              {editingPerformanceId ? "Edit Performance" : "Add Academic Performance"}
            </h3>

            <form onSubmit={handlePerformanceSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-600 mb-1">
                  Select Student
                </label>
                <select
                  name="student"
                  value={performanceForm.student}
                  onChange={handlePerformanceChange}
                  required
                  className="w-full border border-slate-300 rounded-lg p-2.5"
                >
                  <option value="">Choose a student</option>
                  {students.map(student => (
                    <option key={student._id} value={student._id}>
                      {student.name} ({student.rollNumber})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-600 mb-1">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={performanceForm.subject}
                  onChange={handlePerformanceChange}
                  placeholder="e.g. Database Management System"
                  required
                  className="w-full border border-slate-300 rounded-lg p-2.5"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-600 mb-1">
                  Total Marks
                </label>
                <input
                  type="number"
                  name="totalMarks"
                  value={performanceForm.totalMarks}
                  onChange={handlePerformanceChange}
                  min="1"
                  required
                  className="w-full border border-slate-300 rounded-lg p-2.5"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-600 mb-1">
                  Obtained Marks
                </label>
                <input
                  type="number"
                  name="obtainedMarks"
                  value={performanceForm.obtainedMarks}
                  onChange={handlePerformanceChange}
                  min="0"
                  required
                  className="w-full border border-slate-300 rounded-lg p-2.5"
                />
              </div>

              <p className="text-xs text-slate-500">
                Percentage and grade will be calculated automatically after saving.
              </p>

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowPerformanceForm(false)}
                  className="px-4 py-2 border rounded-lg"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 text-white rounded-lg"
                >
                  {editingPerformanceId ? "Update Performance" : "Save Performance"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
