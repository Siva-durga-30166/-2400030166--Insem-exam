import { useState, useEffect } from "react";
import axios from "axios";

const API = "http://localhost:5000/patients";

function App() {
  const [patients, setPatients] = useState([]);
  const [form, setForm] = useState({ name: "", age: "", mobile: "", gender: "" });
  const [searchId, setSearchId] = useState("");
  const [foundPatient, setFoundPatient] = useState(null);

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    const res = await axios.get(API);
    setPatients(res.data);
  };

  const addPatient = async () => {
    const res = await axios.post(API, form);
    setPatients([...patients, res.data]);
    setForm({ name: "", age: "", mobile: "", gender: "" });
  };

  const deletePatient = async (id) => {
    await axios.delete(`${API}/${id}`);
    setPatients(patients.filter((p) => p.id !== id));
  };

  const editPatient = async (id) => {
    const updated = { ...form };
    const res = await axios.put(`${API}/${id}`, updated);
    setPatients(patients.map((p) => (p.id === id ? res.data : p)));
    setForm({ name: "", age: "", mobile: "", gender: "" });
  };

  const searchPatient = async () => {
    try {
      const res = await axios.get(`${API}/${searchId}`);
      setFoundPatient(res.data);
    } catch {
      setFoundPatient(null);
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Patient Management</h1>

      {/* Add / Edit Form */}
      <div className="space-y-2 border p-4 rounded mb-6">
        <input placeholder="Name" className="border p-2 w-full"
          value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Age" className="border p-2 w-full"
          value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} />
        <input placeholder="Mobile" className="border p-2 w-full"
          value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} />
        <input placeholder="Gender" className="border p-2 w-full"
          value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })} />

        <button onClick={addPatient} className="bg-green-600 text-white px-4 py-2 rounded">Add Patient</button>
      </div>

      {/* Search */}
      <div className="border p-4 rounded mb-6">
        <input placeholder="Enter Patient ID" className="border p-2 w-full mb-2"
          value={searchId} onChange={(e) => setSearchId(e.target.value)} />
        <button onClick={searchPatient} className="bg-blue-600 text-white px-4 py-2 rounded">Search</button>
        {foundPatient && (
          <div className="mt-2 p-2 border rounded">
            <p><b>ID:</b> {foundPatient.id}</p>
            <p><b>Name:</b> {foundPatient.name}</p>
            <p><b>Age:</b> {foundPatient.age}</p>
            <p><b>Mobile:</b> {foundPatient.mobile}</p>
            <p><b>Gender:</b> {foundPatient.gender}</p>
          </div>
        )}
      </div>

      {/* Patient List */}
      <h2 className="text-xl font-semibold mb-2">All Patients</h2>
      <ul className="space-y-2">
        {patients.map((p) => (
          <li key={p.id} className="border p-2 rounded flex justify-between items-center">
            <span>{p.name} ({p.age}, {p.gender}) - {p.mobile}</span>
            <div className="space-x-2">
              <button onClick={() => editPatient(p.id)} className="bg-yellow-500 text-white px-2 py-1 rounded">Edit</button>
              <button onClick={() => deletePatient(p.id)} className="bg-red-600 text-white px-2 py-1 rounded">Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
