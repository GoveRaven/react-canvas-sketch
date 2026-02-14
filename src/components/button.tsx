import type { TTools } from '../types';

interface IButton {
  tool: TTools;
  onToolChange: (tool: TTools) => void;
  isactive?: boolean;
}

export function Button({ tool, onToolChange, isactive: isActive }: IButton) {
  const handleClick = () => onToolChange(tool);
  let buttonName = '';

  if (tool === 'brush') {
    buttonName = 'Кисть';
  } else if (tool === 'eraser') {
    buttonName = 'Ластик';
  } else {
    buttonName = 'Стереть';
  }

  return (
    <>
      <button
        className={`paint-btn ${isActive ? 'active-btn' : ''}`}
        onClick={handleClick}
      >
        {buttonName}
      </button>
    </>
  );
}
