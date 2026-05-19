import { useState, useEffect } from 'react';
import axios from 'axios';

function BookingPage() {
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [name, setName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [roomId, setRoomId] = useState('');
  const [bookingDate, setBookingDate] = useState('');
  const [message, setMessage] = useState('');

  const ROOMS_API = 'http://localhost:8080/api/rooms';
  const BOOKINGS_API = 'http://localhost:8080/api/bookings';

  useEffect(() => {
    fetchRooms();
    fetchBookings();
  }, []);

  function fetchRooms() {
    axios.get(ROOMS_API).then(res => setRooms(res.data)).catch(err => console.log(err));
  }

  function fetchBookings() {
    axios.get(BOOKINGS_API).then(res => setBookings(res.data)).catch(err => console.log(err));
  }

  function handleBooking(e) {
    e.preventDefault();
    axios.post(BOOKINGS_API, { name, studentId, roomId, bookingDate, released: false })
      .then(() => {
        setMessage('Booking created successfully');
        setName(''); setStudentId(''); setRoomId(''); setBookingDate('');
        fetchRooms();
        fetchBookings();
      })
      .catch(() => setMessage('Error: room is not available'));
  }

  function handleCancel(id) {
    axios.delete(BOOKINGS_API + '/' + id)
      .then(() => { setMessage('Booking cancelled'); fetchRooms(); fetchBookings(); })
      .catch(() => setMessage('Error cancelling booking'));
  }

  function handleRelease(id) {
    axios.put(BOOKINGS_API + '/release/' + id)
      .then(() => { setMessage('Booking released'); fetchRooms(); fetchBookings(); })
      .catch(() => setMessage('Error releasing booking'));
  }

  function getRoomName(id) {
    const room = rooms.find(r => r.id === id);
    return room ? room.name : id;
  }

  return (
    <div>
      <h2>Booking Page</h2>

      <h3>Create Booking</h3>
      <form onSubmit={handleBooking}>
        <div>
          <label>Student Name</label><br />
          <input type="text" value={name} onChange={e => setName(e.target.value)} required />
        </div>
        <div>
          <label>Student ID</label><br />
          <input type="text" value={studentId} onChange={e => setStudentId(e.target.value)} required />
        </div>
        <div>
          <label>Room</label><br />
          <select value={roomId} onChange={e => setRoomId(e.target.value)} required>
            <option value="">Select a room</option>
            {rooms.filter(r => r.available).map(room => (
              <option key={room.id} value={room.id}>{room.name} - {room.location}</option>
            ))}
          </select>
        </div>
        <div>
          <label>Booking Date</label><br />
          <input type="date" value={bookingDate} onChange={e => setBookingDate(e.target.value)} required />
        </div>
        <br />
        <button type="submit" style={{ backgroundColor: '#0d6efd', color: 'white', padding: '8px 16px', border: 'none', cursor: 'pointer' }}>Book Room</button>
      </form>

      {message && <p style={{ color: message.includes('Error') ? 'red' : '#0d6efd', fontWeight: 'bold' }}>{message}</p>}

      <h3>Booking List</h3>
      <table border="1" cellPadding="8">
        <thead>
          <tr style={{ backgroundColor: '#0d6efd', color: 'white' }}>
            <th>Student Name</th>
            <th>Student ID</th>
            <th>Room</th>
            <th>Date</th>
            <th>Released</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map(booking => (
            <tr key={booking.id}>
              <td>{booking.name}</td>
              <td>{booking.studentId}</td>
              <td>{getRoomName(booking.roomId)}</td>
              <td>{booking.bookingDate}</td>
              <td>{booking.released ? 'Yes' : 'No'}</td>
              <td>
                <button onClick={() => handleCancel(booking.id)} style={{ backgroundColor: '#dc3545', color: 'white', padding: '5px 10px', border: 'none', cursor: 'pointer', marginRight: '5px' }}>Cancel</button>
                <button onClick={() => handleRelease(booking.id)} disabled={booking.released} style={{ backgroundColor: booking.released ? '#aaa' : '#198754', color: 'white', padding: '5px 10px', border: 'none', cursor: 'pointer' }}>Release</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {bookings.length === 0 && <p>No bookings found</p>}
    </div>
  );
}

export default BookingPage;
