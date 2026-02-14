import { useRef, useState } from 'react';
import './App.css';
import { Canvas } from './components/canvas';
import { Toolbar } from './components/toolbar';
import type { TTools } from './types';

function App() {
  const [activeTool, setActiveTool] = useState<TTools>('brush');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const handleToolChange = (newTool: TTools) => {
    if (newTool === 'clean') {
      const context = canvasRef.current?.getContext('2d');
      context?.clearRect(
        0,
        0,
        canvasRef.current?.width || 0,
        canvasRef.current?.height || 0
      );
    } else {
      setActiveTool(newTool);
    }
  };

  return (
    <>
      <Canvas tool={activeTool} ref={canvasRef} />
      <Toolbar activeTool={activeTool} onToolChange={handleToolChange} />
    </>
  );
}

export default App;
