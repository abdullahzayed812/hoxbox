import React from 'react';
import { View } from 'react-native';

// Stub for React Native — ParticleEngine uses web APIs (<div/canvas) and cannot run in RN.
// Replace with a react-native-compatible particle library if needed.
export const ParticleSystem: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <View>{children}</View>
);

export default ParticleSystem;
