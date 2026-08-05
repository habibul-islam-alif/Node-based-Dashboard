import Sidebar from './components/Sidebar';
import TopNav from './components/TopNav';
import Canvas from './components/Canvas';

function App() {
  return (
    <div className="flex h-screen w-full bg-slate-50 overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <TopNav />
        <Canvas />
      </div>
    </div>
  );
}

export default App;