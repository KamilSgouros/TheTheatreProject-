



# 📂 Project Structure


theatre-booking-app/
│
├── screens/
│   ├── LoginScreen.js
│   ├── RegisterScreen.js
│   ├── HomeScreen.js
│   ├── ShowsScreen.js
│   ├── ShowDetails.js
│   ├── BookingScreen.js
│   └── ProfileScreen.js
│
├── navigation/
│   └── AppNavigator.js
│
├── context/
│   └── AuthContext.js
│
├── App.js
└── package.json
    themes/
    colors.js

    assets
    image1.png
    image2.png
    image3.png

```

---

#  FRONTEND INSTALLATION

## 1️Install dependencies

```bash
npm install
```

---

## 2️Install Expo packages


npx expo install expo-secure-store
npx expo install @react-navigation/native
npx expo install react-native-screens
npx expo install react-native-safe-area-context
npx expo install react-native-gesture-handler
npx expo install react-native-reanimated
npx expo install @expo/vector-icons
```

---

##  Start Expo


npx expo start
```






\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\







BACK END STRUCTURE

theatre-backend/
│
├── db.js
│   
│   
│   
├── package-lock.json
│   
│
├── server.js
│   
│
├── App.js
└── package.json










BACKEND INSTALLATION

Create a separate folder:

```bash
theatre-backend
```

---

## 1️⃣ Install backend packages

```bash
npm init -y
```

```bash
npm install express cors mariadb bcrypt jsonwebtoken
```

---

## 2️⃣ Start backend server

```bash
node server.js
```

---

# 🗄️ DATABASE SETUP (MariaDB)

## 1️⃣ Create database

Open MariaDB terminal and run:

```sql
CREATE DATABASE theatre_app;
```

---

## 2️⃣ Use database

```sql
USE theatre_app;
```

---

# 📋 Create Tables

## 👤 Users Table

```sql
CREATE TABLE users (
  user_id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL
);
```

---

## 🎭 Shows Table

```sql
CREATE TABLE shows (
  show_id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255),
  theatre VARCHAR(255),
  description TEXT
);
```

---

## ⏰ Showtimes Table

```sql
CREATE TABLE showtimes (
  showtime_id INT AUTO_INCREMENT PRIMARY KEY,
  show_id INT,
  time VARCHAR(50),

  FOREIGN KEY (show_id)
  REFERENCES shows(show_id)
);
```

---

## 🎟️ Reservations Table

```sql
CREATE TABLE reservations (
  reservation_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  showtime_id INT,
  seats TEXT,

  FOREIGN KEY (user_id)
  REFERENCES users(user_id),

  FOREIGN KEY (showtime_id)
  REFERENCES showtimes(showtime_id)
);
```

---

# 🌱 Sample Data

## Insert Shows

```sql
INSERT INTO shows (title, theatre, description)
VALUES
('Hamlet', 'National Theatre', 'Classic Shakespeare drama'),
('Phantom of the Opera', 'Royal Theatre', 'Famous musical production');
```

---

## Insert Showtimes

```sql
INSERT INTO showtimes (show_id, time)
VALUES
(1, '18:00'),
(1, '21:00'),
(2, '19:00');
```

---


---

NOTE MAKE SURE WHEN TESTING IN PHONE FOR THE IP TO MATCH YOUR LOCAL COMPUTER IPV4 

example 
 /* TouchableOpacity
                style={styles.cancelButton}
                onPress=async () => 
                  try 
                    await fetch
                      `http://192.168.1.51:5000/reservations/$ item.reservation_id,
                  
                        method: 'DELETE',
                        headers: 
                          Authorization: `Bearer ${userToken}`
                        


                        MAKE SURE YOU REPLACE EVERY CODE THAT MENTION THE HTTP WITH THE PROPER IP




                        ANOTHER NOTE FOR THE PROGRAM TO WORK PROPERLY YOU NEED TO RUN BOTH NPM EXPO START TERMINAL FOLDER THEATRE-BOOKING-APP AND NODE SERVER.JS ON THE TERMINAL FILE THEATRE-BACKEND