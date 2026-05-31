import React, { useState, useContext } from 'react';
import {
  View,
 Text,
  TextInput,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

import COLORS from '../themes/colors';
import { AuthContext } from '../context/AuthContext';

export default function RegisterScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const { register } = useContext(AuthContext);

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>
        🎭 Create Account
      </Text>

      <Text style={styles.subtitle}>
        Join the theatre experience
      </Text>

      <View style={styles.card}>
        <TextInput
          placeholder="Email"
          placeholderTextColor="#888"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
        />

        <TextInput
          placeholder="Password"
          placeholderTextColor="#888"
          secureTextEntry
          style={styles.input}
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={() => register(email, password)}
        >
          <Text style={styles.buttonText}>
            Register
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() =>
            navigation.navigate('Login')
          }
        >
          <Text style={styles.link}>
            Already have an account? Login
          </Text>
        </TouchableOpacity>
      </View>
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

  logo: {
    color: COLORS.text,
    fontSize: 34,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10
  },

  subtitle: {
    color: COLORS.muted,
    textAlign: 'center',
    marginBottom: 40,
    fontSize: 16
  },

  card: {
    backgroundColor: COLORS.card,
    padding: 25,
    borderRadius: 20
  },

  input: {
    backgroundColor: '#2A2A2A',
    color: '#fff',
    padding: 16,
    borderRadius: 14,
    marginBottom: 16,
    fontSize: 16
  },

  button: {
    backgroundColor: COLORS.primary,
    padding: 18,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 10
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16
  },

  link: {
    color: COLORS.primary,
    textAlign: 'center',
    marginTop: 20,
    fontSize: 15
  }
});