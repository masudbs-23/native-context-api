# AprtApp - React Native Authentication App

A complete React Native application with beautiful UI, authentication flow, and Context API integration.

## Features

### 🎨 Beautiful UI/UX
- Modern dark theme with gradient colors
- Smooth animations and transitions
- Responsive design for all screen sizes
- Beautiful splash screen with animations

### 🔐 Complete Authentication Flow
- **Splash Screen**: Animated welcome screen
- **Onboarding**: Interactive slides with animations
- **Login Screen**: Email/password authentication
- **Register Screen**: User registration with validation
- **OTP Verification**: 6-digit OTP verification with animated inputs
- **Home Screen**: Dashboard with user information

### 🛠 Technical Features
- **Context API**: Complete state management for authentication
- **React Navigation**: Stack navigation with smooth transitions
- **TypeScript**: Full type safety
- **Form Validation**: Client-side validation for all forms
- **Dummy Data**: Test credentials for easy testing

## Test Credentials

### Login
- **Email**: `john@example.com`
- **Password**: `password123`

### Registration
- Create new account with any valid email
- **Test OTP**: `123456`

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- React Native CLI
- Android Studio (for Android development)
- Xcode (for iOS development, macOS only)

### 1. Install Dependencies
```bash
cd AprtApp
npm install
```

### 2. iOS Setup (macOS only)
```bash
cd ios
pod install
cd ..
```

### 3. Run the App

#### Android
```bash
npx react-native run-android
```

#### iOS
```bash
npx react-native run-ios
```

## Project Structure

```
src/
├── context/
│   └── AuthContext.tsx          # Authentication state management
├── screens/
│   ├── SplashScreen.tsx         # Animated splash screen
│   ├── OnboardingScreen.tsx     # Interactive onboarding
│   ├── LoginScreen.tsx          # Login form
│   ├── RegisterScreen.tsx       # Registration form
│   ├── OTPVerifyScreen.tsx      # OTP verification
│   └── HomeScreen.tsx           # Dashboard
├── navigation/
│   └── AppNavigator.tsx         # Navigation setup
└── components/                  # Reusable components
```

## Key Features Explained

### 1. Context API Authentication
- Centralized state management
- User authentication state
- Login, register, and OTP verification
- Automatic navigation based on auth state

### 2. Beautiful Animations
- Fade-in animations on screen load
- Scale animations for buttons
- Slide animations for content
- Interactive OTP input animations

### 3. Form Validation
- Email format validation
- Password strength requirements
- Required field validation
- Real-time error feedback

### 4. Responsive Design
- Works on all screen sizes
- Keyboard-aware forms
- Proper spacing and typography
- Dark theme optimized

## Customization

### Colors
The app uses a consistent color palette:
- Primary: `#e94560` (Red)
- Background: `#1a1a2e` (Dark Blue)
- Secondary: `#16213e` (Medium Blue)
- Accent: `#0f3460` (Light Blue)

### Adding New Screens
1. Create screen component in `src/screens/`
2. Add to navigation in `src/navigation/AppNavigator.tsx`
3. Update authentication flow if needed

## Troubleshooting

### Common Issues

1. **Metro bundler issues**
   ```bash
   npx react-native start --reset-cache
   ```

2. **iOS build issues**
   ```bash
   cd ios && pod install && cd ..
   ```

3. **Android build issues**
   ```bash
   cd android && ./gradlew clean && cd ..
   ```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.

---

**Happy Coding! 🚀**
