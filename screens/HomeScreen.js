import React, { useContext } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

import { AuthContext } from '../context/AuthContext';
import COLORS from '../themes/colors';

export default function HomeScreen({ navigation }) {
  const { logout } = useContext(AuthContext);

  return (
    <View style={styles.container}>
      {/* 🎭 APP TITLE */}
      <Text style={styles.title}>
        Theatre Booking App
      </Text>

      <Text style={styles.subtitle}>
        Book your favourite theatre shows easily
      </Text>

      {/* 🎟️ GO TO SHOWS */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Shows')}
      >
        <Text style={styles.buttonText}>
          Browse Shows
        </Text>
      </TouchableOpacity>

      {/* 👤 PROFILE */}
      <TouchableOpacity
        style={styles.secondaryButton}
        onPress={() => navigation.navigate('Profile')}
      >
        <Text style={styles.buttonText}>
          My Reservations
        </Text>
      </TouchableOpacity>

      {/* 🚪 LOGOUT */}
      <TouchableOpacity
        style={styles.logoutButton}
        onPress={logout}
      >
        <Text style={styles.buttonText}>
          Logout
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    padding: 25
  },

  title: {
    fontSize: 34,
    fontWeight: 'bold',
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: 10
  },

  subtitle: {
    color: COLORS.muted,
    textAlign: 'center',
    fontSize: 16,
    marginBottom: 50
  },

  button: {
    backgroundColor: COLORS.primary,
    padding: 18,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 20
  },

  secondaryButton: {
    backgroundColor: COLORS.card,
    padding: 18,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 20,

    borderWidth: 1,
    borderColor: '#333'
  },

  logoutButton: {
    backgroundColor: COLORS.danger,
    padding: 18,
    borderRadius: 16,
    alignItems: 'center'
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16
  }
});