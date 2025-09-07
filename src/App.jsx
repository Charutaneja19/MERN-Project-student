import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from 'axios';

function App() {
  const [student, setStudents] = useState([]);
  const navigate = useNavigate();
  async function getAllData() {
    const response = await axios.get('http://localhost:8000/students/all');
    setStudents(response.data);
    console.log(response.data);
    console.log(student);
  }

  async function handleAdd() {
    navigate('/form');
  }
  async function handleEdit(val) {
    navigate(`/form?name=${val.name}&email=${val.email}&class=${val.class}&password=${val.password}`);
  }
  async function handleDelete(val) {
    const response = await axios.delete(`http://localhost:8000/removeRecord/${val.name}`);
  }

  useEffect(() => {
    getAllData();
  }, []);
  return (
    <>
      <table>
        <thead>

          <tr>
            <td>Name</td>
            <td>Class</td>
            <td>Email</td>
            <td>Password</td>
            <td>Actions</td>
          </tr>
        </thead>

        <tbody>
          {
            student?.map((val, idx) => (
              <tr key={idx}>
                <td>{val.name}</td>
                <td>{val.class}</td>
                <td>{val.email}</td>
                <td>{val.password}</td>
                <td> 
                  <button onClick={() => handleEdit(val)}>Edit</button>
                  <button onClick={() => handleDelete(val)}>Delete</button>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
      <button onClick={handleAdd}>Add Student </button>
    </>
  )
}

export default App;
