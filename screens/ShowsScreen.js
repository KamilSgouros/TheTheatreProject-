import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Image,
  ActivityIndicator
} from 'react-native';

import COLORS from '../themes/colors';

const showImages = {
  1: require('../assets/image1.png'),
  2: require('../assets/image2.png'),
  3: require('../assets/image3.png')
};

export default function ShowsScreen({ navigation }) {
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://192.168.1.51:5000/shows')
      .then((res) => res.json())
      .then((data) => {
        setShows(data);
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
    <View style={styles.container}>
      <Text style={styles.header}>
        🎭 Now Showing
      </Text>

      <FlatList
        data={shows}
        keyExtractor={(item) =>
          item.show_id.toString()
        }
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            activeOpacity={0.9}
            style={styles.card}
            onPress={() =>
              navigation.navigate(
                'Details',
                {
                  show: item
                }
              )
            }
          >
            {/*  POSTER */}
            <Image
  source={showImages[item.show_id]}
  style={styles.poster}
/>

            {/* 🎭 INFO */}
            <View style={styles.content}>
              <Text style={styles.title}>
                {item.title}
              </Text>

              <Text style={styles.theatre}>
                {item.theatre}
              </Text>

              <Text
                style={styles.description}
                numberOfLines={3}
              >
                {item.description}
              </Text>

              <TouchableOpacity
                style={styles.button}
                onPress={() =>
                  navigation.navigate(
                    'Details',
                    {
                      show: item
                    }
                  )
                }
              >
                <Text style={styles.buttonText}>
                  View Show
                </Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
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
    backgroundColor: COLORS.background,
    padding: 20
  },

  header: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 20
  },

  card: {
    backgroundColor: COLORS.card,
    borderRadius: 22,
    overflow: 'hidden',
    marginBottom: 25,

    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6
  },

  poster: {
    width: '100%',
    height: 220
  },

  content: {
    padding: 18
  },

  title: {
    color: COLORS.text,
    fontSize: 24,
    fontWeight: 'bold'
  },

  theatre: {
    color: COLORS.primary,
    marginTop: 5,
    fontSize: 16,
    fontWeight: '600'
  },

  description: {
    color: COLORS.muted,
    marginTop: 12,
    lineHeight: 22,
    fontSize: 15
  },

  button: {
    backgroundColor: COLORS.primary,
    padding: 14,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 20
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15
  }
});