import React, { useState, useContext, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView
} from 'react-native';

import COLORS from '../themes/colors';
import { AuthContext } from '../context/AuthContext';

export default function BookingScreen({ route }) {
  const { show, time } = route.params;

  const { userToken } = useContext(AuthContext);

  const [selectedSeats, setSelectedSeats] = useState([]);
  const [bookedSeats, setBookedSeats] = useState([]);

  const rows = ['A', 'B', 'C', 'D', 'E'];

  const seats = rows.flatMap((row) =>
    Array.from({ length: 5 }, (_, i) => `${row}${i + 1}`)
  );

  // 🔄 FETCH BOOKED SEATS
  useEffect(() => {
    fetch(
      `http://192.168.1.51:5000/reservations/${route.params.showtime_id}`
    )
      .then((res) => res.json())
      .then((data) => {
        console.log("RESERVATION DATA:", data);

        const allSeats = data.flatMap((r) =>
          JSON.parse(r.seats)
        );

        console.log("BOOKED SEATS:", allSeats);

        setBookedSeats(allSeats);
      })
      .catch((err) => console.error(err));
  }, []);

  // 🎟️ SELECT / UNSELECT SEAT
  const toggleSeat = (seat) => {
    if (selectedSeats.includes(seat)) {
      setSelectedSeats(
        selectedSeats.filter((s) => s !== seat)
      );
    } else {
      setSelectedSeats([...selectedSeats, seat]);
    }
  };

  // ✅ BOOKING
  const handleBooking = async () => {
    try {
      const res = await fetch(
        'http://192.168.1.51:5000/reservations',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${userToken}`
          },
          body: JSON.stringify({
            showtime_id: route.params.showtime_id,
            seats: selectedSeats
          })
        }
      );

      const data = await res.json();

      if (!res.ok) {
        alert(data.error);
        return;
      }

      alert(
        `Booked seats: ${selectedSeats.join(', ')}`
      );

      // 🔄 UPDATE BOOKED SEATS INSTANTLY
      setBookedSeats([
        ...bookedSeats,
        ...selectedSeats
      ]);

      setSelectedSeats([]);

    } catch (err) {
      console.error(err);
      alert('Booking failed');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>
        {show.title}
      </Text>

      <Text style={styles.subtitle}>
        {show.theatre}
      </Text>

      <Text style={styles.time}>
        {time}
      </Text>

      {/* 🎬 SCREEN */}
      <View style={styles.screen}>
        <Text style={styles.screenText}>
          SCREEN
        </Text>
      </View>

      {/* 🪑 SEATS */}
      {rows.map((row) => (
        <View key={row} style={styles.row}>
          {seats
            .filter((seat) =>
              seat.startsWith(row)
            )
            .map((seat) => {
              const isSelected =
                selectedSeats.includes(seat);

              const isBooked =
                bookedSeats.includes(seat);

              return (
                <TouchableOpacity
                  key={seat}
                  style={[
                    styles.seat,

                    isSelected &&
                      styles.selectedSeat,

                    isBooked &&
                      styles.bookedSeat
                  ]}
                  onPress={() => {
                    console.log("CLICKED:", seat);

                    if (!isBooked) {
                      toggleSeat(seat);
                    }
                  }}
                  activeOpacity={0.7}
                  disabled={isBooked}
                >
                  <Text style={styles.seatText}>
                    {seat}
                  </Text>
                </TouchableOpacity>
              );
            })}
        </View>
      ))}

      {/* 🎨 LEGEND */}
      <View style={styles.legend}>
        <Text style={styles.legendText}>
          🟪 Selected
        </Text>

        <Text style={styles.legendText}>
          ⬛ Booked
        </Text>

        <Text style={styles.legendText}>
          ⬜ Available
        </Text>
      </View>

      {/* ✅ BOOK BUTTON */}
      <TouchableOpacity
        style={[
          styles.button,
          selectedSeats.length === 0 &&
            styles.disabledButton
        ]}
        onPress={handleBooking}
        disabled={selectedSeats.length === 0}
      >
        <Text style={styles.buttonText}>
          Confirm Booking
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 20
  },

  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.text
  },

  subtitle: {
    color: COLORS.muted,
    marginTop: 5,
    fontSize: 16
  },

  time: {
    color: COLORS.primary,
    marginTop: 10,
    fontSize: 18,
    fontWeight: '600'
  },

  screen: {
    height: 45,
    backgroundColor: '#2A2A2A',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 30
  },

  screenText: {
    color: '#fff',
    letterSpacing: 4,
    fontWeight: 'bold'
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'center'
  },

  seat: {
    width: 52,
    height: 52,
    margin: 6,
    backgroundColor: '#2A2A2A',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#444'
  },

  selectedSeat: {
    backgroundColor: '#BB86FC'
  },

  bookedSeat: {
    backgroundColor: '#CF6679'
  },

  seatText: {
    color: '#fff',
    fontWeight: 'bold'
  },

  legend: {
    marginTop: 30
  },

  legendText: {
    color: COLORS.text,
    marginBottom: 5
  },

  button: {
    backgroundColor: COLORS.primary,
    padding: 18,
    borderRadius: 16,
    alignItems: 'center',
    marginTop: 30,
    marginBottom: 50
  },

  disabledButton: {
    opacity: 0.5
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16
  }
});