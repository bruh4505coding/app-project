// components/CameraScreen.tsx
import { CameraView, useCameraPermissions } from 'expo-camera';
import React, { useRef, useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type CameraFacing = 'back' | 'front';

export default function CameraScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState<CameraFacing>('back');
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const cameraRef = useRef<CameraView>(null);

  const takePicture = async () => {
    if (!cameraRef.current) return;
    try {
      const result = await cameraRef.current.takePictureAsync();
      setPhotoUri(result.uri);
    } catch (e) {
      console.warn('takePicture failed:', e);
    }
  };

  const flip = () => {
    setFacing((prev) => (prev === 'back' ? 'front' : 'back'));
  };

  // Permission states
  if (!permission) {
    return (
      <View style={styles.center}>
        <Text>Requesting camera permission…</Text>
      </View>
    );
  }
  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text>No access to camera</Text>
        <TouchableOpacity style={styles.btn} onPress={requestPermission}>
          <Text style={styles.btnText}>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // If we have a photo, show the preview
  if (photoUri) {
    return (
      <View style={styles.previewContainer}>
        <Image source={{ uri: photoUri }} style={styles.preview} />
        <View style={styles.previewButtons}>
          <TouchableOpacity style={styles.btn} onPress={() => setPhotoUri(null)}>
            <Text style={styles.btnText}>Retake</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // Live camera
  return (
    <View style={styles.container}>
      <CameraView style={styles.camera} facing={facing} ref={cameraRef}>
        <View style={styles.controls}>
          <TouchableOpacity style={styles.btn} onPress={flip}>
            <Text style={styles.btnText}>Flip</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.btn, styles.capture]} onPress={takePicture}>
            <Text style={styles.btnText}>Capture</Text>
          </TouchableOpacity>
        </View>
      </CameraView>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  container: { flex: 1 },
  camera: { flex: 1 },
  controls: {
    position: 'absolute',
    bottom: 36,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  btn: {
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
  },
  capture: { borderWidth: 1, borderColor: '#fff' },
  btnText: { color: '#fff', fontWeight: '600' },
  previewContainer: { flex: 1, backgroundColor: '#000', justifyContent: 'center' },
  preview: { width: '100%', height: '80%', alignSelf: 'center' },
  previewButtons: {
    position: 'absolute',
    bottom: 36,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
  },
});

