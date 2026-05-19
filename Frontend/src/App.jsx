import { useState } from 'react';
import RoomsPage from './components/RoomsPage';
import BookingPage from './components/BookingPage';

function App() {
  const [page, setPage] = useState('rooms');

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '20px' }}>
      <h1>Room Booking System</h1>

      <div>
        <button onClick={() => setPage('rooms')} style={{ backgroundColor: '#0d6efd', color: 'white', padding: '8px 16px', border: 'none', cursor: 'pointer' }}>Rooms Page</button>
        <button onClick={() => setPage('booking')} style={{ marginLeft: '10px', backgroundColor: '#0d6efd', color: 'white', padding: '8px 16px', border: 'none', cursor: 'pointer' }}>Booking Page</button>
      </div>

      <hr />

      {page === 'rooms' && <RoomsPage />}
      {page === 'booking' && <BookingPage />}
    </div>
  );
}

export default App;
