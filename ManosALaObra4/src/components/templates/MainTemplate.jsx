// 1. Importamos los hooks de React
import { useState, useEffect } from 'react';

// 2. AQUÍ ESTÁ LA RUTA CORREGIDA:
//    (De 'templates/' sube 1 nivel a 'components/' y baja a 'atoms/')
import ThemeToggle from '../atoms/ThemeToggle.jsx'; 

export default function MainTemplate({ children }) {
  
  const [theme, setTheme] = useState('light'); // Inicia en 'light'

  const handleThemeToggle = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  useEffect(() => {
    if (theme === 'dark') {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
  }, [theme]);

  return (
    <div className="app-wrapper">
      <div className="content-container">
        
        {/* 3. Pasamos el 'theme' actual al componente de íconos */}
        <ThemeToggle onToggle={handleThemeToggle} currentTheme={theme} />
        
        {children}
      </div>
    </div>
  );
}