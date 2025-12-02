// Componente Atom: Checkbox

/**
 * Este es el checkbox personalizado que SÍ podemos estilizar
 * para que se vea como el mockup (24x24px, borde, etc.).
 */
export default function Checkbox({ className, onChange }) {
  return (
    // 1. Usamos un <div> (no un <input>)
    // 2. Le pasamos el className (ej: "checkbox checkbox--checked")
    // 3. Le pasamos la función 'onChange' (onToggle) al 'onClick'
    <div className={className} onClick={onChange}>
      
      {/* 4. Este es el ícono "✓". 
         Nuestro SASS lo oculta y solo lo muestra
         cuando el <div> tiene la clase ".checkbox--checked".
      */}
      <span>✓</span>
      
    </div>
  );
}