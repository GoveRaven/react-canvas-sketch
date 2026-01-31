import type { TTools } from '../types';

interface IButton {
  tool: TTools;
  onToolChange: (tool: TTools) => void;
  isactive?: boolean;
}

export function Button({ tool, onToolChange, isactive }: IButton) {
  const handleClick = () => onToolChange(tool);

  return (
    <>
      <button
        className={`paint-btn ${isactive ? 'active-btn' : ''}`}
        onClick={handleClick}
      >
        {tool === 'brush' ? 'Кисть' : 'Ластик'}
      </button>
    </>
  );
}
