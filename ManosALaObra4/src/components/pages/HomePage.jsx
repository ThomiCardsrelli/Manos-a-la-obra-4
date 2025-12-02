import { useState } from 'react';
import TaskForm from '../organisms/TaskForm';
import TaskList from '../organisms/TaskList';

// Función para generar IDs únicos
let nextId = 0;

export default function HomePage() {
  const [tasks, setTasks] = useState([
    // 1. AÑADIMOS IDs a tus tareas iniciales
    { id: nextId++, text: 'TASK N', completed: false },
    { id: nextId++, text: 'TASK N-1', completed: false },
    { id: nextId++, text: 'Completed Task N-2', completed: true }
  ]);
  const [input, setInput] = useState('');

  const handleAdd = () => {
    if (input.trim() !== '') {
      // 2. AÑADIMOS ID a las tareas nuevas
      setTasks([...tasks, { id: nextId++, text: input, completed: false }]);
      setInput('');
    }
  };

  const handleToggle = (idToToggle) => {
    setTasks(tasks =>
      tasks.map(task =>
        task.id === idToToggle ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // 3. CAMBIAMOS handleDelete para que filtre por ID (no por índice)
  const handleDelete = (idToDelete) => {
    setTasks(tasks => tasks.filter(task => task.id !== idToDelete));
  };

  return (
    <>
      <h1 className="app-title">LISTA DE TAREAS DE VANDEN</h1>
      <TaskForm value={input} onChange={e => setInput(e.target.value)} onAdd={handleAdd} />
      <hr className="divider" />
      <TaskList tasks={tasks} onToggle={handleToggle} onDelete={handleDelete} />
    </>
  );
}