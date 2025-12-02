// Componente Organism: TaskForm
import Input from '../atoms/Input';
import Button from '../atoms/Button';

export default function TaskForm({ value, onChange, onAdd }) {
  return (
    // 1. Esta clase .add-task-form aplica display:flex
    <div className="add-task-form">
      
      {/* 2. Esta clase .text-input le da el estilo al input */}
      <Input 
        type='text' 
        placeholder='Escribe una nueva tarea' 
        value={value} 
        onChange={onChange}
        className="text-input"
      />
      
      {/* 3. Estas clases .btn le dan estilo al botón */}
      <Button 
        onClick={onAdd}
        className="btn btn--icon-only"
      >
        {/* 4. Cambiamos "ADD" por el "✓" del mockup */}
        ✓
      </Button>
    </div>
  );
}