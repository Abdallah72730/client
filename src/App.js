import React, {useState} from 'react';
import './App.css';
import PieChartPage from './components/PieChartPage';
import BarChartPage from './components/BarChartPage';

function App() {
const [page, setPage] = useState('main');

  return (
    <div className="app-container">
      {page === 'main' && (
        <div>
          <h1>
            Chart Builder
          </h1>
          <button onClick={() => setPage('pie')}>Pie Chart</button>
          <button onClick={()=> setPage('bar')}>Bar Chart</button>
        </div>
      )}
      {page === 'pie' && <PieChartPage onBack={()=> setPage('main')}/>}
      {page === 'bar' && <BarChartPage onBack={()=> setPage('main')}/>}
    </div>
  );
}

export default App;
