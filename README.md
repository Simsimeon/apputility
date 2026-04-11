Project Overview
App-utility is a modern, high-performance mobile application built with React Native and Expo. It serves as a "swiss-army-knife" platform, providing users with essential daily tools including a comprehensive unit converter, a productivity-focused note-taking system, and a precise stopwatch.

Core Features
1. Multi-Tool Dashboard
The home screen serves as a central hub. It features a premium, grid-based layout where each tool is represented by high-contrast cards with unique accent colors and haptic-ready interactions.

2. Conversion Suite
The app includes dedicated conversion modules for:

Length: (mm, cm, m, km, in, ft, mi)
Temperature: (Celsius, Fahrenheit, Kelvin)
Currency: (International exchange rates)
Weight: (kg, lb, g, oz, stone) These tools are built using modular components located in component/convertionutility/, ensuring consistent logic and UI across different unit types.
3. Productivity Tools
Notes Tool: A full-featured note-taking interface that allows users to capture ideas on the go. It utilizes AsyncStorage for local data persistence.
Precision Stopwatch: A timing utility supporting lap times and visual progress tracking, optimized with react-native-reanimated for smooth performance.
Technical Stack
Framework: Expo SDK 54 (React Native 0.81) using the New Architecture.
Routing: expo-router for file-based navigation, implementing a nested structure with bottom tabs.
Styling: A custom, modular CSS-in-JS system found in the /styles directory. It uses a sleek dark-theme palette (Deep Slate/Navy) with "Glassmorphism" design elements.
UX Enhancements:
expo-haptics: Provides physical feedback for button presses.
react-native-reanimated: Powers fluid UI transitions and timer animations.
@expo/vector-icons: Integrated iconography from Ionicons and Material systems








