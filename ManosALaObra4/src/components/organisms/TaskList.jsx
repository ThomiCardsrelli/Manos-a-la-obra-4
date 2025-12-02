// 1. IMPORTAMOS el componente con el nombre NUEVO
import TaskCard from '../molecules/TaskCard';

// 2. BORRAMOS el 'useState' de 'reverse'
// import { useState } from 'react';

export default function TaskList({ tasks, onToggle, onDelete }) {
  
  // 3. BORRAMOS la lógica de 'reverse' y 'displayTasks'
  
  return (
    <div className="task-list-wrapper">
      
      {/* 4. BORRAMOS el 'task-list-header' y el botón 'Ver en orden inverso' */}

      {tasks.length === 0 ? (
        <div className="empty-tasks-msg">
          ¡No hay tareas en la lista!
        </div>
      ) : (
        <ul className="task-list">
          {/* 5. Simplificamos el .map() para que use 'task.id' y llame a 'TaskCard' */}
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              text={task.text}
              completed={task.completed}
              onToggle={() => onToggle(task.id)}
              onDelete={() => onDelete(task.id)}
            />
          ))}
        </ul>
      )}
    </div>
  );
}