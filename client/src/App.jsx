import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import ApplicationsPage from './pages/ApplicationsPage';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <>
      <Navbar />
      <main className="page-shell">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/applications" element={<ApplicationsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
