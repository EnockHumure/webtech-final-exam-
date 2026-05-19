package auca._4.Backend.Service;

import auca._4.Backend.Entity.Room;
import auca._4.Backend.Repository.RoomRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class RoomService {

    @Autowired
    private RoomRepository roomRepository;

    public List<Room> getAllRooms() {
        return roomRepository.findAll();
    }

    public Room getRoomById(UUID id) {
        if (roomRepository.existsById(id)) {
            return roomRepository.findById(id).get();
        }
        return null;
    }

    public Room createRoom(Room room) {
        if (room.getAvailable() == null) {
            room.setAvailable(true);
        }
        return roomRepository.save(room);
    }

    public Room updateRoom(UUID id, Room roomDetails) {
        if (roomRepository.existsById(id)) {
            Room room = roomRepository.findById(id).get();
            room.setName(roomDetails.getName());
            room.setCapacity(roomDetails.getCapacity());
            room.setLocation(roomDetails.getLocation());
            room.setAvailable(roomDetails.getAvailable());
            return roomRepository.save(room);
        }
        return null;
    }
}
