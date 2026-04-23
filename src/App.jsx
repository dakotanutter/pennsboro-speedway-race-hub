import { Route, Routes } from 'react-router-dom';
import EventDetails from './pages/EventDetails';
import DriverProfile from './pages/DriverProfile';
import DriversPortal from './pages/DriversPortal';
import HomePage from './pages/HomePage';
import LiveRaceNight from './pages/LiveRaceNight';

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/events/:slug" element={<EventDetails />} />
      <Route path="/drivers/:slug" element={<DriverProfile />} />
      <Route path="/drivers-portal" element={<DriversPortal />} />
      <Route path="/live-race-night" element={<LiveRaceNight />} />
    </Routes>
  );
}

export default App;
