
import { useState } from 'react';
import Header from './components/Header.jsx';
import { initialRovers } from './data/rovers.js';
import Kpi from './components/kpi.jsx';
import Fleet from './Components/Fleet.jsx';
import './App.css';

function App() {
  const [rovers] = useState(initialRovers);

  return (
    <>
      <Header />
      <main className="page">
        <Kpi rovers={rovers} />
        <Fleet rovers={rovers} />
      </main>
    </>
  );
}

export default App;
