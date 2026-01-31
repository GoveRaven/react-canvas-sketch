import { useState } from 'react';
import './App.css';
import { Canvas } from './components/canvas';
import { Toolbar } from './components/toolbar';
import type { TTools } from './types';

function App() {
  const [activeTool, setActiveTool] = useState<TTools>('brush');

  const handleToolChange = (newTool: TTools) => {
    setActiveTool(newTool);
  };

  return (
    <>
      <Canvas tool={activeTool} />
      <Toolbar currentTool={activeTool} onToolChange={handleToolChange} />
    </>
  );
}

export default App;
