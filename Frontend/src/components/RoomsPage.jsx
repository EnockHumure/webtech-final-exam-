import { useState, useEffect } from 'react';
import axios from 'axios';

function RoomsPage() {
  const [rooms, setRooms] = useState([]);
  const [name, setName] = useState('');
  const [capacity, setCapacity] = useState('');
  const [location, setLocation] = useState('');
  const [message, setMessage] = useState('');

  const API = 'http://localhost:8080/api/rooms';

  useEffect(() => {
    fetchRooms();
  }, []);

  function fetchRooms() {
    axios.get(API).then(res => setRooms(res.data)).catch(err => console.log(err));
  }

  function handleAddRoom(e) {
    e.preventDefault();
    axios.post(API, { name, capacity, location, available: true })
      .then(() => {
        setMessage('Room added successfully');
        setName(''); setCapacity(''); setLocation('');
        fetchRooms();
      })
      .catch(() => setMessage('Error adding room'));
  }

  return (
    <div>
      <h2>Rooms Page</h2>

      <h3>Add New Room</h3>
      <form onSubmit={handleAddRoom}>
        <div>
          <label>Room Name</label><br />
          <input type="text" value={name} onChange={e => setName(e.target.value)} required />
        </div>
        <div>
          <label>Capacity</label><br />
          <input type="number" value={capacity} onChange={e => setCapacity(e.target.value)} required />
        </div>
        <div>
          <label>Location</label><br />
          <input type="text" value={location} onChange={e => setLocation(e.target.value)} required />
        </div>
        <br />
        <button type="submit" style={{ backgroundColor: '#0d6efd', color: 'white', padding: '8px 16px', border: 'none', cursor: 'pointer' }}>Add Room</button>
      </form>

      {message && <p style={{ color: message.includes('Error') ? 'red' : '#0d6efd', fontWeight: 'bold' }}>{message}</p>}

      <h3>All Rooms</h3>
      <table border="1" cellPadding="8">
        <thead>
          <tr style={{ backgroundColor: '#0d6efd', color: 'white' }}>
            <th>Name</th>
            <th>Capacity</th>
            <th>Location</th>
            <th>Availability</th>
          </tr>
        </thead>
        <tbody>
          {rooms.map(room => (
            <tr key={room.id}>
              <td>{room.name}</td>
              <td>{room.capacity}</td>
              <td>{room.location}</td>
              <td>{room.available ? 'Available' : 'Not Available'}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {rooms.length === 0 && <p>No rooms found</p>}
    </div>
  );
}

export default RoomsPage;
