import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing/Landing';
import Dashboard from './pages/Dashboard/Dashboard';
import DayChallenge from './pages/DayChallenge/DayChallenge';

/**
 * App — root component with client-side routing.
 *
 * Routes:
 *   /              → Landing (intro page for new students)
 *   /dashboard     → Dashboard (student's challenge overview)
 *   /day/:dayNumber → DayChallenge (single day details + proof submission)
 */
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/day/:dayNumber" element={<DayChallenge />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
