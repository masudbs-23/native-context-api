/**
 * AprtApp - React Native App
 * Complete authentication flow with Context API
 */

import React, { useState, useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthProvider, useAuth } from './src/context/AuthContext';
import AppNavigator from './src/navigation/AppNavigator';
import SplashScreen from './src/screens/SplashScreen';
import OnboardingScreen from './src/screens/OnboardingScreen';

// Function to clear onboarding status for testing
const clearOnboardingStatus = async () => {
  try {
    await AsyncStorage.removeItem('hasSeenOnboarding');
    console.log('Onboarding status cleared');
  } catch (error) {
    console.log('Error clearing onboarding status:', error);
  }
};

const AppContent = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasSeenOnboarding, setHasSeenOnboarding] = useState(null);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const initializeApp = async () => {
      try {
        // Check if user has seen onboarding before
        const onboardingSeen = await AsyncStorage.getItem('hasSeenOnboarding');
        console.log('Onboarding seen:', onboardingSeen);
        
        // If onboardingSeen is null (first time), show onboarding
        // If onboardingSeen is 'true', don't show onboarding
        setHasSeenOnboarding(onboardingSeen === 'true');
      } catch (error) {
        console.log('Error checking onboarding status:', error);
        // If error, show onboarding (safer option)
        setHasSeenOnboarding(false);
      }
    };

    // Always show splash screen for 3 seconds
    const splashTimer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    initializeApp();

    return () => clearTimeout(splashTimer);
  }, []);

  // Show splash screen while loading or while checking onboarding status
  if (isLoading || hasSeenOnboarding === null) {
    return <SplashScreen onFinish={() => setIsLoading(false)} />;
  }

  // Show onboarding only if user hasn't seen it before (hasSeenOnboarding === false)
  if (hasSeenOnboarding === false) {
    console.log('Showing onboarding screen');
    return (
      <OnboardingScreen
        onGetStarted={async () => {
          try {
            console.log('Saving onboarding status as seen');
            await AsyncStorage.setItem('hasSeenOnboarding', 'true');
            setHasSeenOnboarding(true);
          } catch (error) {
            console.log('Error saving onboarding status:', error);
            setHasSeenOnboarding(true);
          }
        }}
      />
    );
  }

  // Show main app navigator (hasSeenOnboarding === true)
  console.log('Showing main app navigator');
  return <AppNavigator />;
};

const App = () => {
  return (
    <AuthProvider>
      <View style={styles.container}>
        <AppContent />
        {/* Debug button to clear onboarding status - remove in production */}
        <TouchableOpacity 
          style={styles.debugButton} 
          onPress={clearOnboardingStatus}
        >
          <Text style={styles.debugButtonText}>Clear Onboarding (Debug)</Text>
        </TouchableOpacity>
      </View>
    </AuthProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  debugButton: {
    position: 'absolute',
    top: 50,
    right: 20,
    backgroundColor: 'rgba(255, 0, 0, 0.7)',
    padding: 10,
    borderRadius: 8,
    zIndex: 999,
  },
  debugButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
});

export default App;
