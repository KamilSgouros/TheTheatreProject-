import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  ActivityIndicator
} from 'react-native';

import COLORS from '../themes/colors';

// 🎭 LOCAL SHOW IMAGES
const showImages = {
  1: require('../assets/image1.png'),
  2: require('../assets/image2.png'),
  3: require('../assets/image3.png')
};

export default function ShowDetails({ route, navigation }) {
  const { show } = route.params;

  const [showtimes, setShowtimes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`http://192.168.1.51:5000/showtimes/${show.show_id}`)
      .then((res) => res.json())
      .then((data) => {
        setShowtimes(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator
          size="large"
          color={COLORS.primary}
        />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* 🎬 Poster */}
      <Image
        source={showImages[show.show_id]}
        style={styles.poster}
      />

      <View style={styles.content}>
        <Text style={styles.title}>
          {show.title}
        </Text>

        <Text style={styles.theatre}>
          {show.theatre}
        </Text>

        <Text style={styles.description}>
          {show.description}
        </Text>

        <Text style={styles.sectionTitle}>
          Available Showtimes
        </Text>

        {showtimes.map((item) => (
          <TouchableOpacity
            key={item.showtime_id}
            style={styles.timeButton}
            onPress={() =>
              navigation.navigate('Booking', {
                show,
                time: item.time,
                showtime_id: item.showtime_id
              })
            }
          >
            <Text style={styles.timeText}>
              {item.time}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  loaderContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center'
  },

  container: {
    flex: 1,
    backgroundColor: COLORS.background
  },

  poster: {
    width: '100%',
    height: 320,
    resizeMode: 'cover'
  },

  content: {
    padding: 24
  },

  title: {
    color: COLORS.text,
    fontSize: 32,
    fontWeight: 'bold'
  },

  theatre: {
    color: COLORS.primary,
    fontSize: 18,
    marginTop: 8,
    fontWeight: '600'
  },

  description: {
    color: COLORS.muted,
    fontSize: 16,
    lineHeight: 26,
    marginTop: 20
  },

  sectionTitle: {
    color: COLORS.text,
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 35,
    marginBottom: 20
  },

  timeButton: {
    backgroundColor: COLORS.card,
    padding: 18,
    borderRadius: 16,
    marginBottom: 15,
    alignItems: 'center',

    borderWidth: 1,
    borderColor: '#333'
  },

  timeText: {
    color: COLORS.primary,
    fontSize: 18,
    fontWeight: 'bold'
  }
});