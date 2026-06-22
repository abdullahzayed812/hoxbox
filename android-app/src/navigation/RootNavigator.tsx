import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { useAuthStore } from "../stores/authStore";

// Auth Stack
import { SplashScreen }      from "../screens/SplashScreen";
import { WorldSelectScreen } from "../screens/WorldSelectScreen";
import { LoginScreen }       from "../screens/auth/LoginScreen";
import { RegisterScreen }    from "../screens/auth/RegisterScreen";
import { ForgotPasswordScreen } from "../screens/auth/ForgotPasswordScreen";
import { OTPScreen } from "../screens/auth/OTPScreen";
import { ResetPasswordScreen } from "../screens/auth/ResetPasswordScreen";

// Main Tabs
import { HomeScreen }         from "../screens/home/HomeScreen";
import { SearchScreen }       from "../screens/search/SearchScreen";
import { WalletScreen }       from "../screens/wallet/WalletScreen";
import { StoreScreen }        from "../screens/store/StoreScreen";
import { ProfileScreen }      from "../screens/profile/ProfileScreen";
import { SettingsScreen }     from "../screens/settings/SettingsScreen";
import { NotificationsScreen } from "../screens/notifications/NotificationsScreen";
import { OnboardingScreen }   from "../screens/OnboardingScreen";
import { CategoriesScreen }   from "../screens/CategoriesScreen";
import { MissionsScreen }     from "../screens/MissionsScreen";
import { AchievementsScreen } from "../screens/AchievementsScreen";
import { LibraryScreen }      from "../screens/LibraryScreen";
import { CompanionsScreen }   from "../screens/CompanionsScreen";

// Player Stack
import { SeriesScreen }       from "../screens/series/SeriesScreen";
import { PlayerScreen }       from "../screens/player/PlayerScreen";
import { UnlockScreen }       from "../screens/series/UnlockScreen";
import { QuestBoardScreen }   from "../screens/quest/QuestBoardScreen";

// Legal Stack
import { PrivacyPolicyScreen } from "../screens/legal/PrivacyPolicyScreen";
import { TermsOfServiceScreen } from "../screens/legal/TermsOfServiceScreen";
import { ContactUsScreen }     from "../screens/legal/ContactUsScreen";
import { DataDeletionScreen }  from "../screens/legal/DataDeletionScreen";
import { LicensesScreen }      from "../screens/legal/LicensesScreen";

const Stack = createNativeStackNavigator();
const Tab   = createBottomTabNavigator();

const WORLD_COLORS: Record<string, string> = {
  classic: "#E50914", boy: "#00BFFF", girl: "#FFD700", femboy: "#FF69B4",
};

function MainTabs() {
  const world = useAuthStore(s => s.world);
  const accent = WORLD_COLORS[world] ?? "#E50914";

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#0a0a0a",
          borderTopColor: "rgba(255,255,255,0.08)",
          height: 80,
          paddingBottom: 20,
        },
        tabBarActiveTintColor:   accent,
        tabBarInactiveTintColor: "rgba(255,255,255,0.3)",
        tabBarLabelStyle: { fontSize: 10, fontWeight: "700", marginTop: -4 },
      }}>
      <Tab.Screen name="Home"    component={HomeScreen}    options={{ tabBarLabel: "Home",    tabBarIcon: () => null }} />
      <Tab.Screen name="Search"  component={SearchScreen}  options={{ tabBarLabel: "Explore", tabBarIcon: () => null }} />
      <Tab.Screen name="Wallet"  component={WalletScreen}  options={{ tabBarLabel: "Coins",   tabBarIcon: () => null }} />
      <Tab.Screen name="Store"   component={StoreScreen}   options={{ tabBarLabel: "Store",   tabBarIcon: () => null }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ tabBarLabel: "Profile", tabBarIcon: () => null }} />
    </Tab.Navigator>
  );
}

export function RootNavigator() {
  const { token, initialized } = useAuthStore();

  return (
    <Stack.Navigator screenOptions={{ headerShown: false, animation: "slide_from_right" }} initialRouteName="Splash">
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="Categories" component={CategoriesScreen} />
      {!token ? (
        <>
          <Stack.Screen name="Onboarding" component={OnboardingScreen} />
          <Stack.Screen name="WorldSelect" component={WorldSelectScreen} />
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Register" component={RegisterScreen} />
          <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
          <Stack.Screen name="OTP" component={OTPScreen} />
          <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} />
        </>
      ) : (
        <>
          <Stack.Screen name="Main" component={MainTabs} options={{ animation: "fade" }} />
          <Stack.Screen name="Series" component={SeriesScreen} />
          <Stack.Screen name="Player" component={PlayerScreen} options={{ orientation: "landscape" }} />
          <Stack.Screen name="Unlock" component={UnlockScreen} />
          <Stack.Screen name="Settings" component={SettingsScreen} />
          <Stack.Screen name="Notifications" component={NotificationsScreen} />
          <Stack.Screen name="QuestBoard" component={QuestBoardScreen} />
          <Stack.Screen name="Missions" component={MissionsScreen} />
          <Stack.Screen name="Achievements" component={AchievementsScreen} />
          <Stack.Screen name="Library" component={LibraryScreen} />
          <Stack.Screen name="Companions" component={CompanionsScreen} />

          {/* Legal Screens */}
          <Stack.Screen name="PrivacyPolicy" component={PrivacyPolicyScreen} />
          <Stack.Screen name="TermsOfService" component={TermsOfServiceScreen} />
          <Stack.Screen name="ContactUs" component={ContactUsScreen} />
          <Stack.Screen name="DataDeletion" component={DataDeletionScreen} />
          <Stack.Screen name="Licenses" component={LicensesScreen} />
        </>
      )}
    </Stack.Navigator>
  );
}
