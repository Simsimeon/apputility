Project Overview
This application is a sleek and modern Utility App designed to provide users with a comprehensive set of daily productivity tools. Built using React Native and Expo, it combines functional utility with a premium, high-end aesthetic.

Core Application Modules
The app is structured around a central dashboard and specialized utility tabs:

1. Converters Dashboard (Home)
The landing page serves as a hub for various conversion tools. It features a clean, card-based layout with curated accents and intuitive emojis.

Current Tools: Length, Temperature, Currency, and Weight converters.
UX Design: Vibrant accent colors for each tool category and fluid navigation using Expo Router.
2. Task Manager (Todo)
A high-performance task tracking system that includes:

Persistence: Tasks are saved locally using Async Storage, so they remain after the app is closed.
Dynamic UI: Integrated with react-native-reanimated for smooth entry/exit animations when adding or deleting tasks.
Tactile Feedback: Uses expo-haptics to provide physical vibration feedback for actions like adding, completing, or deleting tasks.
Filtering: Quickly toggle between "All", "Active", and "Completed" views.
3. Smart Notes
A versatile note-taking tool featuring:

Color Customization: Users can assign specific colors to notes for better organization.
Search Functionality: A real-time search bar to find notes by title or content.
Visual Grid: Notes are displayed in a responsive 2-column grid layout for easy scanning.
Full Editor: Supports multi-line bodies and titles with a dedicated editor modal.
4. Stopwatch & Timer
A dedicated utility for time tracking, consistent with the app's overall minimalist and professional design language.

Technical Implementation
Framework: Expo (React Native) with file-based routing via expo-router.
Animations: React Native Reanimated for 60fps UI transitions and micro-animations.
Styling: Custom vanilla styling (Flexbox) with a focus on dark mode aesthetics and high-contrast typography (Inter/Roboto).
Storage: @react-native-async-storage/async-storage handles all local data persistence.
Interactivity: Expo Haptics for premium tactile response and Ionicons for a consistent iconography set.

Design Philosophy
The app follows a "Premium Utility" design language:

Fluidity: Layout transitions are bouncy and responsive.
Clarity: Generous whitespace and clear heading hierarchies.
Micro-interactions: Subtle hover states, haptic clicks, and checkbox animations that make the app feel alive.


Project Summary
The project is currently configured as a scalable modular application, making it easy to add more utilities (like a Calculator etc) in the future.










