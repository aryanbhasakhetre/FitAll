/*
 * FitAll — Backend Server
 * REST API for fitness tracking, food logging, and wearable data
 * Author: Aryan Bhasakhetre
 */

const express = require('express');
const cors    = require('cors');
const app     = express();

app.use(cors());
app.use(express.json());

// ─── In-memory store (replace with Firebase in production) ──────────
let users       = [];
let foodLogs    = [];
let workoutLogs = [];
let nextId      = 1;

// ─── USERS & PROFILES ────────────────────────────────────────────────

app.post('/api/users', (req, res) => {
  const { name, age, weightKg, heightCm, goal, activityLevel } = req.body;
  if (!name || !age || !weightKg || !heightCm || !goal) {
    return res.status(400).json({ error: 'name, age, weightKg, heightCm, goal are required' });
  }

  // Calculate BMR using Mifflin-St Jeor equation
  const bmr = (10 * weightKg) + (6.25 * heightCm) - (5 * age) + 5; // male formula
  const activityMultipliers = {
    sedentary: 1.2, light: 1.375, moderate: 1.55, active: 1.725, very_active: 1.9
  };
  const tdee = Math.round(bmr * (activityMultipliers[activityLevel] || 1.55));

  // Set calorie target based on goal
  const calorieTargets = {
    weight_loss: tdee - 500,
    muscle_gain: tdee + 300,
    maintenance: tdee,
    endurance:   tdee + 200
  };

  const user = {
    id: nextId++,
    name, age, weightKg, heightCm, goal,
    activityLevel: activityLevel || 'moderate',
    bmr: Math.round(bmr),
    tdee,
    dailyCalorieTarget: calorieTargets[goal] || tdee,
    createdAt: new Date()
  };
  users.push(user);
  res.status(201).json({ message: 'Profile created', user });
});

app.get('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json(user);
});

// ─── FOOD LOG ─────────────────────────────────────────────────────────

app.post('/api/foodlog', (req, res) => {
  const { userId, date, meal, foodName, calories, proteinG, carbsG, fatG } = req.body;
  if (!userId || !date || !meal || !foodName || !calories) {
    return res.status(400).json({ error: 'userId, date, meal, foodName, calories are required' });
  }

  const entry = {
    id: nextId++,
    userId: parseInt(userId),
    date,
    meal,           // breakfast | lunch | dinner | snack
    foodName,
    calories: parseInt(calories),
    proteinG: proteinG || 0,
    carbsG:   carbsG   || 0,
    fatG:     fatG     || 0,
    loggedAt: new Date()
  };
  foodLogs.push(entry);
  res.status(201).json({ message: 'Food logged', entry });
});

app.get('/api/foodlog/:userId/:date', (req, res) => {
  const { userId, date } = req.params;
  const entries = foodLogs.filter(
    f => f.userId === parseInt(userId) && f.date === date
  );

  const totals = entries.reduce((acc, e) => ({
    calories: acc.calories + e.calories,
    proteinG: acc.proteinG + e.proteinG,
    carbsG:   acc.carbsG   + e.carbsG,
    fatG:     acc.fatG     + e.fatG
  }), { calories: 0, proteinG: 0, carbsG: 0, fatG: 0 });

  res.json({ date, entries, totals });
});

// ─── WORKOUT LOG ──────────────────────────────────────────────────────

app.post('/api/workoutlog', (req, res) => {
  const { userId, date, exercise, sets, reps, weightKg, notes } = req.body;
  if (!userId || !date || !exercise || !sets || !reps) {
    return res.status(400).json({ error: 'userId, date, exercise, sets, reps are required' });
  }

  const entry = {
    id: nextId++,
    userId: parseInt(userId),
    date,
    exercise,
    sets:     parseInt(sets),
    reps:     parseInt(reps),
    weightKg: weightKg || 0,
    volume:   parseInt(sets) * parseInt(reps) * (weightKg || 0), // sets × reps × weight
    notes:    notes || '',
    loggedAt: new Date()
  };
  workoutLogs.push(entry);
  res.status(201).json({ message: 'Workout logged', entry });
});

app.get('/api/workoutlog/:userId/:date', (req, res) => {
  const { userId, date } = req.params;
  const entries = workoutLogs.filter(
    w => w.userId === parseInt(userId) && w.date === date
  );
  res.json({ date, entries, totalExercises: entries.length });
});

// ─── READINESS SCORE (Wearable Data) ─────────────────────────────────

app.post('/api/readiness', (req, res) => {
  const { userId, hrv, restingHR, sleepHours, sleepScore } = req.body;
  if (!userId) return res.status(400).json({ error: 'userId is required' });

  // Simple readiness algorithm (0-100)
  let score = 50; // baseline

  if (sleepHours >= 7)    score += 20;
  else if (sleepHours >= 6) score += 10;
  else score -= 10;

  if (sleepScore >= 80)   score += 15;
  else if (sleepScore >= 60) score += 5;
  else score -= 10;

  if (hrv >= 60)          score += 15;
  else if (hrv >= 40)     score += 5;
  else score -= 10;

  if (restingHR <= 60)    score += 10;
  else if (restingHR <= 70) score += 5;
  else score -= 5;

  score = Math.min(100, Math.max(0, score));

  const recommendation = score >= 70
    ? { action: 'TRAIN',  message: 'You are well recovered. Hit your workout today!' }
    : score >= 45
    ? { action: 'LIGHT',  message: 'Moderate recovery. Consider a light session or mobility work.' }
    : { action: 'REST',   message: 'Your body needs rest today. Prioritise sleep and nutrition.' };

  res.json({ userId, score, ...recommendation, inputs: { hrv, restingHR, sleepHours, sleepScore } });
});

// ─── HEALTH CHECK ─────────────────────────────────────────────────────
app.get('/', (req, res) => res.json({ status: 'FitAll API running 💪' }));

const PORT = process.env.PORT || 3002;
app.listen(PORT, () => console.log(`FitAll server running on port ${PORT}`));
