import type { TTools } from '../types';
import { Button } from './button';

interface IToolbar {
  currentTool: TTools;
  onToolChange: (tool: TTools) => void;
}

export function Toolbar({ currentTool, onToolChange }: IToolbar) {
  return (
    <div className='toolbar'>
      <Button
        tool={'brush'}
        onToolChange={onToolChange}
        isactive={currentTool === 'brush'}
      />
      <Button
        tool={'eraser'}
        onToolChange={onToolChange}
        isactive={currentTool === 'eraser'}
      />
    </div>
  );
}
