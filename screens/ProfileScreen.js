import React, { useContext, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity
} from 'react-native';

import COLORS from '../themes/colors';
import { AuthContext } from '../context/AuthContext';

export default function ProfileScreen() {
  const {
    reservations,
    setReservations,
    userToken
  } = useContext(AuthContext);

  useEffect(() => {
    fetch('http://192.168.1.51:5000/user/reservations', {
      headers: {
        Authorization: `Bearer ${userToken}`
      }
    })
      .then(res => res.json())
      .then(data => {
        setReservations(data);
      })
      .catch(err => console.error(err));
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        My Reservations
      </Text>

      <FlatList
        data={reservations}
        keyExtractor={(item) =>
          item.reservation_id.toString()
        }
        renderItem={({ item }) => {
          const seats = JSON.parse(item.seats);

          return (
            <View style={styles.card}>
              <Text style={styles.show}>
                {item.title}
              </Text>

              <Text style={styles.info}>
                {item.theatre}
              </Text>

              <Text style={styles.info}>
                Time: {item.time}
              </Text>

              <Text style={styles.info}>
                Seats: {seats.join(', ')}
              </Text>

              <TouchableOpacity
                style={styles.cancelButton}
                onPress={async () => {
                  try {
                    await fetch(
                      `http://192.168.1.51:5000/reservations/${item.reservation_id}`,
                      {
                        method: 'DELETE',
                        headers: {
                          Authorization: `Bearer ${userToken}`
                        }
                      }
                    );

                    setReservations(
                      reservations.filter(
                        r =>
                          r.reservation_id !==
                          item.reservation_id
                      )
                    );

                  } catch (err) {
                    console.error(err);
                  }
                }}
              >
                <Text style={styles.cancelText}>
                  Cancel Reservation
                </Text>
              </TouchableOpacity>
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 20
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 20
  },

  card: {
    backgroundColor: COLORS.card,
    borderRadius: 18,
    padding: 18,
    marginBottom: 18,

    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 6
  },

  show: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.text
  },

  info: {
    color: COLORS.muted,
    marginTop: 8,
    fontSize: 15
  },

  cancelButton: {
    marginTop: 20,
    backgroundColor: COLORS.danger,
    padding: 14,
    borderRadius: 12,
    alignItems: 'center'
  },

  cancelText: {
    color: '#fff',
    fontWeight: 'bold'
  }
});