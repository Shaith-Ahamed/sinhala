# Sinhala Campus Speak - Enhanced Learning Platform

A comprehensive web application designed specifically for Tamil university students to learn spoken Sinhala for campus life. This enhanced version includes advanced learning features, progress tracking, and cultural context.

## 🌟 New Features Added

### 🎵 Enhanced Audio Experience
- **Native Audio Support**: Prioritizes native Sinhala recordings with TTS fallback
- **Speed Controls**: Slow, Normal, and Fast playback options for better comprehension
- **Pronunciation Tips**: Interactive tips for difficult Sinhala sounds with Tamil equivalents

### 📊 Learning Progress & Spaced Repetition
- **Smart Progress Tracking**: Monitors learning across all topics with detailed statistics
- **Spaced Repetition Algorithm**: SM-2 based system for optimal review timing
- **Mastery Levels**: 6-level progression system (New → Learning → Practicing → Improving → Good → Mastered)
- **Achievement System**: Unlock badges for streaks, mastery, and consistent practice
- **Review Sessions**: Dedicated review mode for phrases due for reinforcement

### 🎯 Interactive Exercises
- **Fill-in-the-Blank**: Dynamic exercises that test vocabulary comprehension
- **Matching Games**: Match Sinhala phrases with English meanings
- **Conversation Practice**: Scenario-based dialogues for real-world situations

### 🏛️ Cultural Context Guide
- **Formality Levels**: Detailed guide on when to use informal, neutral, polite, and formal language
- **Gestures & Body Language**: Essential non-verbal communication for Tamil students
- **Regional Variations**: Understanding different Sinhala accents (Colombo, Upcountry, Southern)
- **Cultural Do's & Don'ts**: Navigate Sri Lankan social customs confidently
- **University-Specific Culture**: Hostel, canteen, and lecture hall etiquette

## 🏗️ Technical Architecture

### Frontend Stack
- **React 18** with modern hooks and functional components
- **Vite** for fast development and optimized builds
- **Tailwind CSS** for responsive, modern UI design
- **React Router** for seamless navigation

### Core Libraries
- **Web Speech API** for text-to-speech and speech recognition
- **Local Storage** for persistent progress tracking
- **Custom Audio Manager** with speed control and fallback handling

### Learning Systems
- **Progress Tracker**: Comprehensive learning analytics with localStorage persistence
- **Spaced Repetition Engine**: Scientifically-backed review algorithm
- **Pronunciation Scoring**: Levenshtein distance-based accuracy measurement
- **Cultural Context Engine**: Rich cultural data integration

## 📚 Content Structure

### 4 Core Learning Topics
1. **Hostel & Friends** (27 phrases) - Casual conversations with roommates
2. **Lecture & Lab** (27 phrases) - Academic interactions and classroom vocabulary
3. **Canteen & Restaurants** (27 phrases) - Food ordering and dining experiences
4. **Admin, Library & Bus** (27 phrases) - University services and transportation

### Multi-Language Support
- **Sinhala Script**: Authentic Sri Lankan text
- **Latin Transliteration**: Pronunciation guide for beginners
- **Tamil Transliteration**: Bridge language for Tamil speakers
- **English Translation**: Clear meaning comprehension
- **Register Indicators**: Formality level guidance

## 🎮 Learning Features

### Enhanced Phrase Cards
- **Progress Indicators**: Visual mastery level and attempt statistics
- **Audio Controls**: Native audio with speed options
- **Pronunciation Tips**: Context-sensitive help for difficult sounds
- **Real-time Scoring**: Immediate pronunciation feedback
- **Next Review Dates**: Spaced repetition scheduling

### Progress Dashboard
- **Learning Statistics**: Total phrases, mastery count, average scores
- **Daily Streaks**: Motivation through consistent practice tracking
- **Topic Breakdown**: Individual progress across all categories
- **Achievement Badges**: Recognition for learning milestones

### Interactive Learning Modes
- **Practice Mode**: Standard phrase learning with enhanced features
- **Exercise Mode**: Gamified learning with multiple exercise types
- **Review Mode**: Spaced repetition focused practice sessions

## 🌍 Cultural Integration

### Formality System
- **Informal**: Friends and peers (`මචං` usage, contractions)
- **Neutral**: Academic settings, acquaintances
- **Polite**: Service staff, requests with `කරන්න`/`දෙන්න`
- **Formal**: Administrative, official interactions

### Cultural Guidance
- **Gesture Recognition**: Head nods, hand positions, eye contact norms
- **Personal Space**: Context-appropriate distance and contact
- **University Culture**: Specific norms for hostels, canteens, lectures
- **Regional Awareness**: Accent variations and vocabulary differences

## 🚀 Getting Started

### For New Users
1. Start with **Hostel & Friends** for casual, everyday phrases
2. Use **Listen** button to learn correct pronunciation
3. Practice with **Speak** button for pronunciation scoring
4. Check **Pronunciation Tips** for difficult sounds
5. Review the **Cultural Guide** for context understanding

### Study Recommendations
- **Daily Practice**: Consistent 10-15 minute sessions
- **Topic Focus**: Master one topic before moving to the next
- **Speed Variation**: Use different playback speeds for listening practice
- **Regular Reviews**: Follow spaced repetition prompts for retention

## 🎯 Learning Outcomes

After using this platform, Tamil students will be able to:
- **Communicate confidently** with Sinhala-speaking friends in hostels
- **Order food effectively** at canteens and restaurants
- **Participate actively** in academic discussions and lab work
- **Navigate university services** like library, admin, and transportation
- **Understand cultural nuances** for better social integration
- **Use appropriate formality levels** in different contexts

## 🔧 Development

### Installation
```bash
npm install
npm run dev
```

### Key Components
- `EnhancedPhraseCard`: Advanced phrase practice with progress tracking
- `ProgressDashboard`: Learning analytics and achievement display
- `InteractiveExercises`: Gamified learning activities
- `CulturalGuide`: Cultural context and formality guidance
- `ProgressTracker`: Spaced repetition and learning analytics engine

### Data Structure
- **Phrase Objects**: ID, Sinhala text, transliterations, English, register, audio path
- **Progress Data**: Attempts, scores, mastery levels, review intervals
- **Cultural Data**: Formality rules, gestures, regional variations, university culture

## 📱 Responsive Design

The application is fully responsive and works seamlessly across:
- **Desktop**: Full-featured experience with all components
- **Tablet**: Optimized layout for touch interactions
- **Mobile**: Compact design suitable for on-the-go learning

## 🎨 UI/UX Features

- **Modern Design**: Clean, intuitive interface with Tailwind CSS
- **Visual Progress**: Color-coded mastery levels and progress bars
- **Interactive Elements**: Hover effects, smooth transitions, loading states
- **Accessibility**: Screen reader friendly, keyboard navigation support
- **Performance**: Optimized loading and smooth audio playback

## 🌟 Future Enhancements

- **Native Mobile App**: React Native version for better mobile experience
- **Community Features**: Connect with other learners and native speakers
- **Advanced Analytics**: Detailed learning insights and recommendations
- **Offline Mode**: Download content for learning without internet
- **Voice Chat Practice**: Real-time conversation practice with AI

---

**Built with ❤️ for Tamil students learning Sinhala in Sri Lankan universities.**

*This platform bridges cultures and languages, making university life more inclusive and connected.* 