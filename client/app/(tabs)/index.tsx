import React from 'react';
import { SafeAreaView } from 'react-native';
import CameraScreen from '../../components/CameraScreen'; // <-- note the path

export default function HomeTab() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <CameraScreen />
    </SafeAreaView>
  );
}
