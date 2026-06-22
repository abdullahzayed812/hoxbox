/**
 * HOXBOX - MAIN APPLICATION
 * Complete integration of all systems
 */

import React, { useEffect } from 'react';
import {
  WorldEngineProvider,
  useWorldEngine,
  WorldWrapper,
  WorldSelector,
  WorldButton,
  WorldHeader,
  CoinDisplay,
  SeriesCard,
  EpisodeRow,
  NavigationProvider,
  useNavigation,
  ScreenWrapper,
  DefaultTabBar,
  injectWorldStyles,
} from '../shared/world-system';

// Import screens
import { SplashScreen } from './screens/SplashScreen';
import { WelcomeView } from './screens/onboarding/WelcomeView';
import { WorldIntroView } from './screens/onboarding/WorldIntroView';
import { HomeScreen } from './screens/home/HomeScreen';
import { SearchScreen } from './screens/search/SearchScreen';
import { SeriesDetail } from './screens/series/SeriesDetails';
import { VideoPlayer } from './screens/player/VideoPlayer';
import { StoreScreen } from './screens/store/StoreScreen';
import { ProfileScreen } from './screens/profile/Profile';
import { WalletScreen } from './screens/coins/Wallet';
import { MissionsScreen } from './screens/coins/Missions';
import { AchievementsScreen } from './screens/coins/Achievements';
import { SettingsScreen } from './screens/settings/Settings';
import { LibraryScreen } from './screens/library/Library';
import { NotificationsScreen } from './screens/notifications/Notifications';
import { LoginScreen } from './screens/auth/Login';
import { RegisterScreen } from './screens/auth/Register';
import { OTPScreen } from './screens/auth/OTP';
import { CategoriesScreen } from './screens/search/CategoriesScreen';

// ============================================
// APP PROVIDER
// ============================================

const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <WorldEngineProvider>
      <NavigationProvider initialScreen="splash">
        {children}
      </NavigationProvider>
    </WorldEngineProvider>
  );
};

// ============================================
// SCREEN RENDERER
// ============================================

const ScreenRenderer: React.FC = () => {
  const { state } = useNavigation();
  const { currentScreen } = state;

  // Inject world styles on mount
  useEffect(() => {
    injectWorldStyles();
  }, []);

  return (
    <>
      <ScreenWrapper screen="splash">
        <SplashScreen />
      </ScreenWrapper>

      <ScreenWrapper screen="onboarding">
        <WelcomeView />
      </ScreenWrapper>

      <ScreenWrapper screen="world-selection">
        <WorldIntroView />
      </ScreenWrapper>

      <ScreenWrapper screen="login">
        <LoginScreen />
      </ScreenWrapper>

      <ScreenWrapper screen="register">
        <RegisterScreen />
      </ScreenWrapper>

      <ScreenWrapper screen="home">
        <HomeScreen />
      </ScreenWrapper>

      <ScreenWrapper screen="search">
        <SearchScreen />
      </ScreenWrapper>

      <ScreenWrapper screen="categories">
        <CategoriesScreen />
      </ScreenWrapper>

      <ScreenWrapper screen="series-detail">
        <SeriesDetail />
      </ScreenWrapper>

      <ScreenWrapper screen="player">
        <VideoPlayer />
      </ScreenWrapper>

      <ScreenWrapper screen="store">
        <StoreScreen />
      </ScreenWrapper>

      <ScreenWrapper screen="profile">
        <ProfileScreen />
      </ScreenWrapper>

      <ScreenWrapper screen="wallet">
        <WalletScreen />
      </ScreenWrapper>

      <ScreenWrapper screen="missions">
        <MissionsScreen />
      </ScreenWrapper>

      <ScreenWrapper screen="achievements">
        <AchievementsScreen />
      </ScreenWrapper>

      <ScreenWrapper screen="settings">
        <SettingsScreen />
      </ScreenWrapper>

      <ScreenWrapper screen="library">
        <LibraryScreen />
      </ScreenWrapper>

      <ScreenWrapper screen="notifications">
        <NotificationsScreen />
      </ScreenWrapper>
    </>
  );
};

// ============================================
// MAIN APP
// ============================================

export const HoxBoxApp: React.FC = () => {
  return (
    <AppProvider>
      <WorldWrapper>
        <ScreenRenderer />
        <DefaultTabBar />
      </WorldWrapper>
    </AppProvider>
  );
};

export default HoxBoxApp;