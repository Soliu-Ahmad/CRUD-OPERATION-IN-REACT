import React, { useState, useEffect } from "react";

function App() {
  // ===== STATE MANAGEMENT =====
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: "", course: "" });
  const [editIndex, setEditIndex] = useState(null);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  // ===== LOAD FROM LOCAL STORAGE ON PAGE LOAD =====
  useEffect(() => {
    const savedStudents = JSON.parse(localStorage.getItem("students"));
    if (savedStudents) setStudents(savedStudents);
  }, []);

  // ===== SAVE TO LOCAL STORAGE ON EVERY CHANGE =====
  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  // ===== CREATE OR UPDATE STUDENT =====
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.course.trim()) {
      alert("Please fill in all fields!");
      return;
    }

    if (editIndex !== null) {
      // Update student record
      const updated = students.map((student, index) =>
        index === editIndex ? { name: form.name, course: form.course } : student
      );
      setStudents(updated);
      setMessage("✅ Student record updated successfully!");
      setEditIndex(null);
    } else {
      // Create new student record
      setStudents([...students, form]);
      setMessage("🎉 Student added successfully!");
    }

    // Reset form
    setForm({ name: "", course: "" });

    // Clear confirmation message after 3 seconds
    setTimeout(() => setMessage(""), 3000);
  };

  // ===== DELETE STUDENT =====
  const handleDelete = (index) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      const filtered = students.filter((_, i) => i !== index);
      setStudents(filtered);
      setMessage("🗑️ Student record deleted!");
      setTimeout(() => setMessage(""), 3000);
    }
  };

  // ===== EDIT STUDENT =====
  const handleEdit = (index) => {
    setForm(students[index]);
    setEditIndex(index);
  };

  // ===== SEARCH FILTER =====
  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10">
      {/* ===== HEADER ===== */}
      <h1 className="text-3xl font-extrabold text-blue-700 mb-4 tracking-wide">
        🎓 Student Manager
      </h1>

      {/* ===== CONFIRMATION MESSAGE ===== */}
      {message && (
        <div className="mb-4 bg-green-100 border border-green-400 text-green-700 px-4 py-2 rounded-lg shadow-sm transition-all duration-500">
          {message}
        </div>
      )}

      {/* ===== SEARCH BAR ===== */}
      <div className="w-11/12 md:w-1/2 mb-6">
        <input
          type="text"
          placeholder="🔍 Search student by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-gray-300 rounded-lg p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {/* ===== FORM SECTION ===== */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-2xl shadow-md w-11/12 md:w-1/2 mb-10 transition-all duration-300 hover:shadow-lg"
      >
        <h2 className="text-2xl font-semibold text-gray-700 mb-4 text-center">
          {editIndex !== null ? "✏️ Edit Student" : "➕ Add New Student"}
        </h2>

        {/* Name Field */}
        <input
          type="text"
          placeholder="Enter student name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="border border-gray-300 rounded-lg p-2 w-full mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        {/* Course Field */}
        <input
          type="text"
          placeholder="Enter course name"
          value={form.course}
          onChange={(e) => setForm({ ...form, course: e.target.value })}
          className="border border-gray-300 rounded-lg p-2 w-full mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        {/* Submit Button */}
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg w-full hover:bg-blue-700 transition-all duration-200"
        >
          {editIndex !== null ? "Update Student" : "Add Student"}
        </button>
      </form>

      {/* ===== STUDENT LIST SECTION ===== */}
      <div className="w-11/12 md:w-2/3 bg-white rounded-2xl shadow-md p-6 transition-all duration-300 hover:shadow-lg">
        <h2 className="text-xl font-semibold text-gray-700 mb-5 border-b pb-2">
          Student Records
        </h2>

        {filteredStudents.length > 0 ? (
          <div className="space-y-4">
            {filteredStudents.map((student, index) => (
              <div
                key={index}
                className="flex justify-between items-center bg-gray-50 p-3 rounded-lg shadow-sm"
              >
                <div>
                  <p className="text-lg font-semibold text-gray-800">
                    {student.name}
                  </p>
                  <p className="text-sm text-gray-500">{student.course}</p>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => handleEdit(index)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded-lg hover:bg-yellow-600 transition-all"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(index)}
                    className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 transition-all"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center italic">
            No matching student found.
          </p>
        )}
      </div>
    </div>
  );
}

export default App;
