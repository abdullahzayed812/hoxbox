/**
 * HOXBOX - NAVIGATION MANAGER
 * Complete navigation system with world integration
 */

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { useWorldStore, WORLDS, WorldType } from './CinematicExperience';

// ============================================
// NAVIGATION TYPES
// ============================================

export type Screen =
  | 'splash'
  | 'onboarding'
  | 'world-selection'
  | 'login'
  | 'register'
  | 'home'
  | 'search'
  | 'categories'
  | 'series-detail'
  | 'player'
  | 'store'
  | 'profile'
  | 'settings'
  | 'wallet'
  | 'missions'
  | 'achievements'
  | 'notifications'
  | 'library'
  | 'dashboard'
  | 'legal'
  | 'companions';

interface NavigationState {
  currentScreen: Screen;
  previousScreen: Screen | null;
  params: Record<string, any>;
  isTransitioning: boolean;
  history: Screen[];
}

interface NavigationContextType {
  state: NavigationState;
  navigate: (screen: Screen, params?: Record<string, any>) => void;
  goBack: () => void;
  replace: (screen: Screen, params?: Record<string, any>) => void;
  reset: (screen: Screen) => void;
}

// ============================================
// NAVIGATION CONTEXT
// ============================================

const NavigationContext = createContext<NavigationContextType | null>(null);

export const useNavigation = () => {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error('useNavigation must be used within NavigationProvider');
  }
  return context;
};

// ============================================
// NAVIGATION PROVIDER
// ============================================

interface NavigationProviderProps {
  children: React.ReactNode;
  initialScreen?: Screen;
}

export const NavigationProvider: React.FC<NavigationProviderProps> = ({
  children,
  initialScreen = 'splash',
}) => {
  const { currentWorld, world, isTransitioning: worldTransitioning } = useWorldStore();
  
  const [state, setState] = useState<NavigationState>({
    currentScreen: initialScreen,
    previousScreen: null,
    params: {},
    isTransitioning: false,
    history: [],
  });

  // Handle world transitions
  useEffect(() => {
    if (worldTransitioning) {
      setState((prev) => ({ ...prev, isTransitioning: true }));
    }
  }, [worldTransitioning]);

  const navigate = useCallback((screen: Screen, params: Record<string, any> = {}) => {
    setState((prev) => ({
      ...prev,
      previousScreen: prev.currentScreen,
      currentScreen: screen,
      params,
      isTransitioning: true,
      history: [...prev.history, prev.currentScreen],
    }));

    // End transition after animation
    setTimeout(() => {
      setState((prev) => ({ ...prev, isTransitioning: false }));
    }, 400);
  }, []);

  const goBack = useCallback(() => {
    setState((prev) => {
      if (prev.history.length === 0) return prev;
      
      const newHistory = [...prev.history];
      const previousScreen = newHistory.pop()!;
      
      return {
        ...prev,
        currentScreen: previousScreen,
        previousScreen: prev.currentScreen,
        history: newHistory,
        isTransitioning: true,
      };
    });

    setTimeout(() => {
      setState((prev) => ({ ...prev, isTransitioning: false }));
    }, 300);
  }, []);

  const replace = useCallback((screen: Screen, params: Record<string, any> = {}) => {
    setState((prev) => ({
      ...prev,
      previousScreen: null,
      currentScreen: screen,
      params,
      isTransitioning: true,
    }));

    setTimeout(() => {
      setState((prev) => ({ ...prev, isTransitioning: false }));
    }, 300);
  }, []);

  const reset = useCallback((screen: Screen) => {
    setState({
      currentScreen: screen,
      previousScreen: null,
      params: {},
      isTransitioning: false,
      history: [],
    });
  }, []);

  return (
    <NavigationContext.Provider value={{ state, navigate, goBack, replace, reset }}>
      {children}
    </NavigationContext.Provider>
  );
};

// ============================================
// SCREEN WRAPPER WITH EFFECTS
// ============================================

interface ScreenWrapperProps {
  screen: Screen;
  children: React.ReactNode;
}

export const ScreenWrapper: React.FC<ScreenWrapperProps> = ({ screen, children }) => {
  const { state } = useNavigation();
  const { currentWorld, world } = useWorldStore();
  
  const isActive = state.currentScreen === screen;
  const transitionDuration = world.cinematic.transition.duration;
  
  if (!isActive) return null;
  
  const getTransitionStyle = () => {
    const transition = world.cinematic.transition;
    
    switch (transition.type) {
      case 'fade':
        return {
          animation: `fadeIn ${transition.duration}ms ${transition.easing}`,
        };
      case 'slide':
        return {
          animation: `slideIn ${transition.duration}ms ${transition.easing}`,
        };
      case 'zoom':
        return {
          animation: `zoomIn ${transition.duration}ms ${transition.easing}`,
        };
      case 'blur':
        return {
          animation: `blurIn ${transition.duration}ms ${transition.easing}`,
        };
      case 'cinematic':
        return {
          animation: `cinematicIn ${transition.duration}ms ${transition.easing}`,
        };
      default:
        return {
          animation: `fadeIn 300ms ease-out`,
        };
    }
  };
  
  return (
    <div
      style={{
        ...getTransitionStyle(),
        width: '100%',
        height: '100%',
        background: world.theme.background,
      }}
    >
      {children}
    </div>
  );
};

// ============================================
// NAVIGATION HOOKS
// ============================================

export const useNavigateTo = () => {
  const { navigate } = useNavigation();
  return navigate;
};

export const useGoBack = () => {
  const { goBack } = useNavigation();
  return goBack;
};

export const useCurrentScreen = () => {
  const { state } = useNavigation();
  return state.currentScreen;
};

export const useNavigationParams = () => {
  const { state } = useNavigation();
  return state.params;
};

export const useIsNavigating = () => {
  const { state } = useNavigation();
  return state.isTransitioning;
};

// ============================================
// WORLD-THEMED NAVIGATION BUTTON
// ============================================

interface NavButtonProps {
  screen: Screen;
  icon: React.ReactNode;
  label: string;
  params?: Record<string, any>;
  showBadge?: number;
  isActive?: boolean;
}

export const NavButton: React.FC<NavButtonProps> = ({
  screen,
  icon,
  label,
  params,
  showBadge,
  isActive: isActiveProp,
}) => {
  const { navigate } = useNavigation();
  const { state } = useNavigation();
  const { currentWorld, world } = useWorldStore();
  
  const isActive = isActiveProp ?? state.currentScreen === screen;
  
  const handlePress = () => {
    navigate(screen, params);
  };
  
  return (
    <button
      onClick={handlePress}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '8px 16px',
        background: isActive ? world.theme.glass : 'transparent',
        border: 'none',
        borderRadius: '12px',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        position: 'relative',
      }}
    >
      <div
        style={{
          color: isActive ? world.theme.primary : world.colors.textSecondary,
          fontSize: '24px',
          transition: 'color 0.2s ease',
        }}
      >
        {icon}
      </div>
      <span
        style={{
          color: isActive ? world.theme.primary : world.colors.textSecondary,
          fontSize: '10px',
          marginTop: '4px',
          transition: 'color 0.2s ease',
        }}
      >
        {label}
      </span>
      
      {showBadge && showBadge > 0 && (
        <div
          style={{
            position: 'absolute',
            top: '4px',
            right: '8px',
            width: '18px',
            height: '18px',
            borderRadius: '50%',
            backgroundColor: '#FF3B30',
            color: '#FFFFFF',
            fontSize: '10px',
            fontWeight: 'bold',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {showBadge > 9 ? '9+' : showBadge}
        </div>
      )}
    </button>
  );
};

// ============================================
// TAB BAR
// ============================================

interface TabBarProps {
  screens: Array<{
    screen: Screen;
    icon: React.ReactNode;
    label: string;
    showBadge?: number;
  }>;
}

export const TabBar: React.FC<TabBarProps> = ({ screens }) => {
  const { currentWorld, world } = useWorldStore();
  
  return (
    <div
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        height: '80px',
        backgroundColor: world.theme.background,
        borderTop: `1px solid ${world.theme.glass}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-around',
        paddingBottom: '20px',
        zIndex: 1000,
      }}
    >
      {screens.map((item) => (
        <NavButton
          key={item.screen}
          screen={item.screen}
          icon={item.icon}
          label={item.label}
          showBadge={item.showBadge}
        />
      ))}
    </div>
  );
};

// ============================================
// DEFAULT TAB BAR
// ============================================

export const DefaultTabBar: React.FC = () => {
  return (
    <TabBar
      screens={[
        { screen: 'home', icon: <span>🏠</span>, label: 'Home' },
        { screen: 'search', icon: <span>🔍</span>, label: 'Search' },
        { screen: 'store', icon: <span>🛒</span>, label: 'Store' },
        { screen: 'profile', icon: <span>👤</span>, label: 'Profile' },
      ]}
    />
  );
};

// ============================================
// SCREEN REGISTRY
// ============================================

export const SCREEN_REGISTRY: Record<Screen, { title: string; showTabBar: boolean }> = {
  splash: { title: 'Splash', showTabBar: false },
  onboarding: { title: 'Welcome', showTabBar: false },
  'world-selection': { title: 'Choose World', showTabBar: false },
  login: { title: 'Login', showTabBar: false },
  register: { title: 'Register', showTabBar: false },
  home: { title: 'Home', showTabBar: true },
  search: { title: 'Search', showTabBar: true },
  categories: { title: 'Categories', showTabBar: true },
  'series-detail': { title: 'Series', showTabBar: false },
  player: { title: 'Now Playing', showTabBar: false },
  store: { title: 'Store', showTabBar: true },
  profile: { title: 'Profile', showTabBar: true },
  settings: { title: 'Settings', showTabBar: false },
  wallet: { title: 'Wallet', showTabBar: false },
  missions: { title: 'Missions', showTabBar: false },
  achievements: { title: 'Achievements', showTabBar: false },
  notifications: { title: 'Notifications', showTabBar: false },
  library: { title: 'Library', showTabBar: false },
  dashboard: { title: 'Dashboard', showTabBar: false },
  legal: { title: 'Legal', showTabBar: false },
  companions: { title: 'Companions', showTabBar: false },
};