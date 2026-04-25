# 💪 FitAll — All-in-One Fitness & Wellness App

A comprehensive fitness application that combines diet planning, workout tracking, food logging, and wearable integration — all in one place. FitAll builds a personalised health profile for each user and gives smart daily recommendations based on real body data.

---

## 💡 Problem Statement

Most fitness apps do one thing well — track workouts OR log food OR count steps. Users end up juggling 4–5 different apps. FitAll unifies the entire fitness journey into a single, data-driven platform.

---

## ✨ Features

### Personalisation
- 📋 Register body specs: age, weight, height, body type, fitness goal
- 🎯 Goal setting: weight loss / muscle gain / maintenance / endurance

### Nutrition
- 🥗 AI-generated personalised diet plan based on your profile
- 🔍 Search from a large food database (calories, macros)
- 📝 Daily food log with macro tracker (protein, carbs, fat)

### Workouts
- 🏋️ Browse exercise library with instructions and muscle groups
- 📅 Personalised weekly workout plan
- 📊 Log sets, reps, and weights per exercise
- 📈 Track progressive overload over time

### Wearable Integration
- ⌚ Connect via Bluetooth to fitness bands
- ❤️ Read heart rate and sleep data
- 🟢 Smart readiness score: tells you to **Train** or **Rest** today based on recovery data

### Multi-User
- 👥 Multiple user profiles on one device (family/friends)
- Individual goals, plans, and logs per profile

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React Native (AI-assisted) |
| Backend | Node.js + Express |
| Database | Firebase Firestore |
| Auth | Firebase Authentication |
| Bluetooth | React Native BLE PLX library |
| Food Data | Open Food Facts API |
| AI Tools Used | ChatGPT, Claude, Gemini (code gen + UI design) |

---

## 📂 Project Structure

```
fitall-app/
├── frontend/
│   ├── screens/
│   │   ├── Dashboard.js          # Daily overview + readiness score
│   │   ├── FoodLog.js            # Log meals + search food database
│   │   ├── WorkoutLog.js         # Log exercises, sets, reps
│   │   ├── ExerciseLibrary.js    # Browse all exercises
│   │   ├── DietPlan.js           # View AI-generated diet plan
│   │   ├── WorkoutPlan.js        # View weekly workout schedule
│   │   └── Profile.js            # User profile + goals
│   └── App.js
├── backend/
│   ├── routes/
│   │   ├── users.js
│   │   ├── foodlog.js
│   │   ├── workoutlog.js
│   │   └── wearable.js
│   └── server.js
├── screenshots/                  ← Add app screenshots here
└── README.md
```

---

## 🚀 Getting Started

```bash
git clone https://github.com/aryanbhasakhetre/fitall-app.git
cd fitall-app

cd backend && npm install
node server.js

cd ../frontend && npm install
npx react-native run-android   # or run-ios
```

---

## 📌 Key Highlights
- Smart readiness score from wearable data — not just step count
- Personalised plans that update as user progresses
- Full offline food log (no internet required for basic logging)
- Clean, gym-friendly dark mode UI

---

## 🔮 Future Improvements
- AI meal photo recognition (log food by taking a picture)
- Integration with Google Fit / Apple Health
- Coach mode: trainer can manage multiple client profiles
- Menstrual cycle tracking for women's fitness adjustments

---

## 👤 Author

**Aryan Bhasakhetre**
B.E. EXTC — Atharva College of Engineering, Mumbai
[LinkedIn](https://linkedin.com/in/aryanbhasakhetre) | [GitHub](https://github.com/aryanbhasakhetre)

---

## 📄 License
MIT License
