package auca._4.Backend.Service;

import auca._4.Backend.Entity.Booking;
import auca._4.Backend.Entity.Room;
import auca._4.Backend.Repository.BookingRepository;
import auca._4.Backend.Repository.RoomRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class BookingService {

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private RoomRepository roomRepository;

    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    public Booking createBooking(Booking booking) {
        if (booking.getRoomId() == null) {
            return null;
        }

        if (roomRepository.existsById(booking.getRoomId())) {
            Room room = roomRepository.findById(booking.getRoomId()).get();
            if (room.getAvailable() != null && room.getAvailable()) {
                room.setAvailable(false);
                roomRepository.save(room);
                booking.setReleased(false);
                return bookingRepository.save(booking);
            }
        }

        return null;
    }

    public boolean deleteBooking(UUID id) {
        if (bookingRepository.existsById(id)) {
            Booking booking = bookingRepository.findById(id).get();
            if (booking.getRoomId() != null && roomRepository.existsById(booking.getRoomId())) {
                Room room = roomRepository.findById(booking.getRoomId()).get();
                room.setAvailable(true);
                roomRepository.save(room);
            }
            bookingRepository.deleteById(id);
            return true;
        }
        return false;
    }

    public Booking releaseBooking(UUID id) {
        if (bookingRepository.existsById(id)) {
            Booking booking = bookingRepository.findById(id).get();
            booking.setReleased(true);

            if (booking.getRoomId() != null && roomRepository.existsById(booking.getRoomId())) {
                Room room = roomRepository.findById(booking.getRoomId()).get();
                room.setAvailable(true);
                roomRepository.save(room);
            }

            return bookingRepository.save(booking);
        }
        return null;
    }
}
