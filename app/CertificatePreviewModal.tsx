import React from 'react';

import { Dimensions } from 'react-native';
import { Modal } from 'react-native';
import { Pressable } from 'react-native';
import { StatusBar } from 'react-native';
import { StyleSheet } from 'react-native';
import { Text } from 'react-native';
import { TouchableOpacity } from 'react-native';

import { Image } from 'expo-image';

/* ================= PROPS ================= */

type Props = {
  image: any;
  visible: boolean;
  onClose: () => void;
};

/* ================= DIMENSIONS ================= */

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

/* ================= COMPONENT ================= */

export default function CertificatePreviewModal({
  image,
  visible,
  onClose,
}: Props): React.JSX.Element {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <StatusBar backgroundColor="rgba(0,0,0,0.95)" barStyle="light-content" />

      <Pressable style={styles.overlay} onPress={onClose}>

        {/* Prevent closing when tapping the image */}
        <Pressable onPress={() => {}}>
          <Image
            source={image}
            style={styles.image}
            contentFit="contain"
          />
        </Pressable>

        <TouchableOpacity style={styles.closeButton} onPress={onClose}>
          <Text style={styles.closeButtonText}>✕  Close</Text>
        </TouchableOpacity>

      </Pressable>
    </Modal>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.95)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  image: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT * 0.75,
  },

  closeButton: {
    marginTop: 24,
    backgroundColor: '#800080',
    paddingHorizontal: 28,
    paddingVertical: 10,
    borderRadius: 20,
  },

  closeButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },

});