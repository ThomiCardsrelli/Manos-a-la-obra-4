import Checkbox from '../atoms/Checkbox';
import Button from '../atoms/Button';

export default function TaskCard({ text, completed, onToggle, onDelete }) {
  
  const itemClasses = `
    task-item
    ${completed ? 'task-item--completed' : ''}
  `;

  const checkboxClasses = `
    checkbox
    ${completed ? 'checkbox--checked' : ''}
  `;

  return (
    <li className={itemClasses.trim()}>
      
      <Checkbox 
        onChange={onToggle} 
        className={checkboxClasses.trim()} 
      />
      
      <span className="task-item__text">
        {text}
      </span>
      
      <div className="task-item__buttons">
        <Button className="btn btn--icon-only">📋</Button>
        <Button className="btn btn--icon-only">🔗</Button>
        <Button onClick={onDelete} className="btn btn--icon-only">🗑️</Button>
      </div>
      
    </li>
  );
}