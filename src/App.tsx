import Sidebar from './components/Sidebar';
import TopNav from './components/TopNav';
import Canvas from './components/Canvas';

function App() {
  return (
    <div className="flex h-screen w-full bg-slate-50 overflow-hidden min-w-[320px]">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 min-h-0">
        <TopNav />
        <Canvas />
      </div>
    </div>
  );
}

export default App;