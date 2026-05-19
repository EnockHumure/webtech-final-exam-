package auca._4.Backend.Controller;

import auca._4.Backend.Entity.Booking;
import auca._4.Backend.Service.BookingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:5173"})
public class BookingController {

    @Autowired
    private BookingService bookingService;

    @GetMapping
    public ResponseEntity<List<Booking>> getAllBookings() {
        return ResponseEntity.ok(bookingService.getAllBookings());
    }

    @PostMapping
    public ResponseEntity<String> createBooking(@RequestBody Booking booking) {
        Booking savedBooking = bookingService.createBooking(booking);
        if (savedBooking != null) {
            return ResponseEntity.status(HttpStatus.CREATED).body("Booking created successfully");
        }
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Room is not available");
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBooking(@PathVariable UUID id) {
        boolean deleted = bookingService.deleteBooking(id);
        if (deleted) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/release/{id}")
    public ResponseEntity<Void> cancelBooking(@PathVariable UUID id) {
        return deleteBooking(id);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Booking> releaseBooking(@PathVariable UUID id) {
        Booking booking = bookingService.releaseBooking(id);
        if (booking != null) {
            return ResponseEntity.ok(booking);
        }
        return ResponseEntity.notFound().build();
    }

    @PutMapping("/release/{id}")
    public ResponseEntity<Booking> releaseBookingFromButton(@PathVariable UUID id) {
        return releaseBooking(id);
    }
}
