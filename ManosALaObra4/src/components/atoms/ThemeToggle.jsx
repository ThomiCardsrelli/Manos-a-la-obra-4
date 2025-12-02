import Button from './Button';

// 1. Ahora recibimos "onToggle" y "currentTheme"
export default function ThemeToggle({ onToggle, currentTheme }) {
  
  // 2. Decidimos qué ícono mostrar
  const icon = currentTheme === 'light' ? '🌙' : '☀️';
  
  return (
    <div className="theme-toggle-container">
      
      {/* 3. Cambiamos la clase a "btn--icon-only" */}
      <Button onClick={onToggle} className="btn btn--icon-only">
        
        {/* 4. Mostramos el ícono que decidimos */}
        {icon}
        
      </Button>
    </div>
  );
}