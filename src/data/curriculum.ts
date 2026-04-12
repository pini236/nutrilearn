// src/data/curriculum.ts

import type { Lesson } from '../types'

export const CURRICULUM: Lesson[] = [
  {
    id: 'calories-intro',
    stop: 1,
    title: 'What Are Calories?',
    category: 'Calories',
    icon: 'flame',
    xpReward: 20,
    cards: [
      {
        type: 'info',
        heading: 'Calories = Energy',
        body: 'A calorie is a unit of energy. Your body uses calories to power every function — breathing, thinking, moving.',
        insight: 'Even sleeping burns calories!',
      },
      {
        type: 'quiz',
        question: 'What does a calorie measure?',
        options: ['Weight', 'Energy', 'Protein', 'Fat'],
        correctIndex: 1,
        explanation: 'A calorie measures energy. Your body converts food calories into usable energy.',
      },
    ],
  },
  {
    id: 'calories-balance',
    stop: 2,
    title: 'Calorie Balance',
    category: 'Calories',
    icon: 'scale',
    xpReward: 20,
    cards: [
      {
        type: 'info',
        heading: 'Energy In vs. Energy Out',
        body: 'Weight management comes down to calorie balance. Consume more than you burn → gain weight. Burn more than you consume → lose weight.',
        insight: 'A 500-calorie daily deficit leads to roughly 0.5 kg loss per week.',
      },
      {
        type: 'quiz',
        question: 'What happens when you consistently eat fewer calories than you burn?',
        options: ['You gain muscle', 'You lose weight', 'Your metabolism stops', 'Nothing changes'],
        correctIndex: 1,
        explanation: 'A calorie deficit means your body draws on stored energy (fat), leading to weight loss over time.',
      },
    ],
  },
  {
    id: 'macros-intro',
    stop: 3,
    title: 'The Big Three Macros',
    category: 'Macronutrients',
    icon: 'molecule',
    xpReward: 25,
    cards: [
      {
        type: 'info',
        heading: 'Protein, Carbs & Fat',
        body: 'Macronutrients (macros) are the three main energy-providing nutrients: protein (4 kcal/g), carbohydrates (4 kcal/g), and fat (9 kcal/g).',
      },
      {
        type: 'quiz',
        question: 'Which macronutrient has the most calories per gram?',
        options: ['Protein', 'Carbohydrates', 'Fat', 'Fiber'],
        correctIndex: 2,
        explanation: 'Fat provides 9 kcal per gram — more than double protein or carbs (both 4 kcal/g).',
      },
    ],
  },
  {
    id: 'protein-deep',
    stop: 4,
    title: 'Protein Deep Dive',
    category: 'Macronutrients',
    icon: 'dumbbell',
    xpReward: 25,
    cards: [
      {
        type: 'info',
        heading: 'Building Blocks of Life',
        body: 'Protein is made of amino acids. Your body uses them to build and repair muscle, produce hormones, and support immune function.',
        insight: 'Aim for 0.8–2.2 g of protein per kg of body weight depending on activity level.',
      },
      {
        type: 'quiz',
        question: 'What are proteins made of?',
        options: ['Fatty acids', 'Glucose molecules', 'Amino acids', 'Minerals'],
        correctIndex: 2,
        explanation: 'Proteins are chains of amino acids. There are 20 amino acids, 9 of which are essential (must come from food).',
      },
    ],
  },
  {
    id: 'carbs-deep',
    stop: 5,
    title: 'Carbohydrates Deep Dive',
    category: 'Macronutrients',
    icon: 'plate',
    xpReward: 25,
    cards: [
      {
        type: 'info',
        heading: "Your Brain's Favourite Fuel",
        body: "Carbohydrates are your body's primary energy source. They break down into glucose, which powers your brain and muscles.",
        insight: 'Prefer complex carbs (oats, sweet potato) over simple sugars for sustained energy.',
      },
      {
        type: 'quiz',
        question: 'What do carbohydrates break down into?',
        options: ['Fatty acids', 'Amino acids', 'Glucose', 'Glycerol'],
        correctIndex: 2,
        explanation: 'Carbohydrates are broken down into glucose, the primary fuel for brain and muscle cells.',
      },
    ],
  },
  {
    id: 'fat-deep',
    stop: 6,
    title: 'Dietary Fats Deep Dive',
    category: 'Macronutrients',
    icon: 'avocado',
    xpReward: 25,
    cards: [
      {
        type: 'info',
        heading: 'Fat Is Not the Enemy',
        body: 'Healthy fats (unsaturated) support hormone production, brain health, and vitamin absorption. Limit trans fats; include omega-3s.',
        insight: 'Avocado, nuts, olive oil, and fatty fish are excellent fat sources.',
      },
      {
        type: 'quiz',
        question: 'Which type of fat is generally considered most harmful?',
        options: ['Monounsaturated fat', 'Polyunsaturated fat', 'Saturated fat', 'Trans fat'],
        correctIndex: 3,
        explanation: 'Trans fats (partially hydrogenated oils) raise LDL and lower HDL cholesterol, increasing cardiovascular risk.',
      },
    ],
  },
  {
    id: 'diet-building',
    stop: 7,
    title: 'Building Your Diet',
    category: 'Application',
    icon: 'drop',
    xpReward: 30,
    cards: [
      {
        type: 'info',
        heading: 'Putting It All Together',
        body: 'A balanced diet combines appropriate calories with the right macro ratios for your goals — whether fat loss, muscle gain, or maintenance.',
        insight: 'A common starting point: 40% carbs, 30% protein, 30% fat.',
      },
      {
        type: 'quiz',
        question: 'What is the first step in building a personalized diet plan?',
        options: [
          'Eliminating all carbs',
          'Calculating your calorie needs',
          'Taking supplements',
          'Fasting for a week',
        ],
        correctIndex: 1,
        explanation: 'Knowing your calorie target (based on TDEE and goals) is the foundation of any diet plan.',
      },
    ],
  },
]
