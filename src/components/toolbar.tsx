import type { TTools } from '../types';
import { Button } from './button';

interface IToolbar {
  activeTool: TTools;
  onToolChange: (tool: TTools) => void;
}

export function Toolbar({ activeTool, onToolChange }: IToolbar) {
  return (
    <div className='toolbar'>
      <Button
        tool={'brush'}
        onToolChange={onToolChange}
        isactive={activeTool === 'brush'}
      />
      <Button
        tool={'eraser'}
        onToolChange={onToolChange}
        isactive={activeTool === 'eraser'}
      />
      <Button
        tool={'clean'}
        onToolChange={onToolChange}
      />
    </div>
  );
}
