
import { BrowserRouter, Routes, Route } from "react-router-dom";
import './app.css';
import AIRacing from './pages/airacing';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AIRacing />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;