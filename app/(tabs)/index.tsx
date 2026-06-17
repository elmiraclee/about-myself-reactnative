import React, { useRef, useState } from 'react';


import { Alert, Platform } from 'react-native';
import { Dimensions } from 'react-native';
import { FlatList } from 'react-native';
import { ScrollView } from 'react-native';
import { StyleSheet } from 'react-native';
import { Text } from 'react-native';
import { TouchableOpacity } from 'react-native';
import { View } from 'react-native';

import { Image } from 'expo-image';

import CertificatePreviewModal from '../CertificatePreviewModal';

/* ================= DATA ================= */

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = SCREEN_WIDTH - 60;

const skills: string[] = [
  'HTML',
  'CSS',
  'JavaScript',
  'PHP',
  'MySQL',
  'React Native',
  'TypeScript',
];

type Project = {
  title: string;
  icon: string;
};

const projects: Project[] = [
  { title: 'Bakeshop Management System', icon: '🍰' },
  { title: 'SmartHR Management System',  icon: '👥' },
  { title: 'Dampa Booking System',       icon: '🐟' },
  { title: 'TaLynk Lian',               icon: '🔗' },
];

type Certificate = {
  title: string;
  image: any;
};

const certificates: Certificate[] = [
  {
    title: 'Database Certification',
    image: require('@/assets/images/database.png'),
  },
  {
    title: 'Device Configuration Certification',
    image: require('@/assets/images/dcm.png'),
  },
  {
    title: 'Data Analytics Certification',
    image: require('@/assets/images/data.png'),
  },
];

/* ================= MAIN ================= */

export default function ProfileScreen(): React.JSX.Element {

  const [activeIndex, setActiveIndex]   = useState<number>(0);
  const [previewImage, setPreviewImage] = useState<any>(null);
  const flatListRef                     = useRef<FlatList>(null);

const handleContact = (): void => {
  const title = '📞 Contact Information';

  const message =
    '👤 Elmira Aquino Despo\n\n' +
    '📧 Email: elmiraaquinodespo@gmail.com\n' +
    '📱 Phone: +63 955 166 5289';

  if (Platform.OS === 'web') {
    window.alert(`${title}\n\n${message}`);
  } else {
    Alert.alert(title, message);
  }
};

  const handleScroll = (event: any): void => {
    const index = Math.round(
      event.nativeEvent.contentOffset.x / CARD_WIDTH
    );
    setActiveIndex(index);
  };

  return (
    <>
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
      >

        {/* ================= HEADER ================= */}
        <View style={styles.header}>
          <View style={styles.profileContainer}>

            <Image
              source={require('@/assets/images/me2.png')}
              style={styles.profileImage}
              contentFit="cover"
            />

            <View style={styles.profileInfo}>
              <Text style={styles.name}>
                Elmira Aquino Despo
              </Text>
              <Text style={styles.tagline}>
                "Built to run. Built to Last"
              </Text>
              <Text style={styles.subtitle}>
                BSIT 3rd Year Student
              </Text>
            </View>

          </View>
        </View>

        {/* ================= ABOUT ME ================= */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>About Me</Text>
          <Text style={styles.aboutText}>
            I am a 3rd year BSIT student from the Batangas State ARASOF Nasugbu Campus passionate about software development, mobile applications, database systems, and UI/UX design.
            {'\n\n'}
            My goal is to become a professional mobile developer and continuously improve my skills in building efficient and user-friendly systems.
            {'\n\n'}
            I am highly motivated, a fast learner, and enjoy working on real-world projects that improve my programming abilities.
          </Text>
        </View>

        {/* ================= SKILLS ================= */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Technical Skills</Text>
          <View style={styles.skillsContainer}>
            {skills.map((skill, index) => (
              <View key={index} style={styles.skillChip}>
                <Text style={styles.skillText}>{skill}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* ================= PROJECTS ================= */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Projects</Text>
          {projects.map((project, index) => (
            <View key={index} style={styles.projectItem}>
              <View style={styles.projectIconBox}>
                <Text style={styles.projectIcon}>{project.icon}</Text>
              </View>
              <Text style={styles.projectTitle}>{project.title}</Text>
            </View>
          ))}
        </View>

        {/* ================= CERTIFICATES CAROUSEL ================= */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Achievements</Text>

          <FlatList
            ref={flatListRef}
            data={certificates}
            keyExtractor={(_, i) => String(i)}
            horizontal
            pagingEnabled
            snapToInterval={CARD_WIDTH}
            decelerationRate="fast"
            showsHorizontalScrollIndicator={false}
            onScroll={handleScroll}
            scrollEventThrottle={16}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[styles.carouselCard, { width: CARD_WIDTH }]}
                onPress={() => setPreviewImage(item.image)}
                activeOpacity={0.85}
              >
                <Image
                  source={item.image}
                  style={styles.carouselImage}
                  contentFit="cover"
                />
                <View style={styles.carouselOverlay}>
                  <Text style={styles.carouselLabel}>🏆 {item.title}</Text>
                  <Text style={styles.carouselHint}>Tap to preview</Text>
                </View>
              </TouchableOpacity>
            )}
          />

          {/* Dot indicators */}
          <View style={styles.dotsRow}>
            {certificates.map((_, i) => (
              <View
                key={i}
                style={[
                  styles.dot,
                  i === activeIndex ? styles.dotActive : styles.dotInactive,
                ]}
              />
            ))}
          </View>

        </View>

        {/* ================= CONTACT ================= */}
        <TouchableOpacity
          style={styles.contactButton}
          onPress={handleContact}
        >
          <Text style={styles.contactButtonText}>Contact Me</Text>
        </TouchableOpacity>

      </ScrollView>

      {/* ================= CERTIFICATE PREVIEW MODAL ================= */}
      <CertificatePreviewModal
        visible={previewImage !== null}
        image={previewImage}
        onClose={() => setPreviewImage(null)}
      />
    </>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  header: {
    backgroundColor: '#d8bfd8',
    padding: 15,
  },

  profileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: '#fff',
  },

  profileInfo: {
    flex: 1,
    marginLeft: 20,
  },

  name: {
    fontSize: 24,
    fontFamily: 'RobotoCondensed-Bold',
    color: '#fff',
  },

  tagline: {
    fontSize: 16,
    color: '#fff',
  },

  subtitle: {
    fontSize: 14,
    color: '#fff',
  },

  card: {
    backgroundColor: '#fff0f5',
    marginHorizontal: 5,
    marginTop: 10,
    borderRadius: 10,
    padding: 12,
    elevation: 3,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#800080',
    marginBottom: 8,
  },

  aboutText: {
    fontSize: 14,
    color: '#555',
    lineHeight: 20,
  },

  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  skillChip: {
    backgroundColor: '#800080',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 5,
    margin: 4,
  },

  skillText: {
    color: '#fff',
    fontSize: 12,
  },

  /* ── Projects ── */

  projectItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 5,
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 10,
    elevation: 1,
    shadowColor: '#800080',
    shadowOpacity: 0.08,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 1 },
  },

  projectIconBox: {
    width: 38,
    height: 38,
    borderRadius: 8,
    backgroundColor: '#f0d6f5',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  projectIcon: {
    fontSize: 20,
  },

  projectTitle: {
    flex: 1,
    fontSize: 13,
    fontWeight: '600',
    color: '#444',
  },

  /* ── Certificate Carousel ── */

  carouselCard: {
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#e8d5f0',
  },

  carouselImage: {
    width: '100%',
    height: 180,
  },

  carouselOverlay: {
    backgroundColor: 'rgba(128,0,128,0.72)',
    paddingHorizontal: 12,
    paddingVertical: 10,
  },

  carouselLabel: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 13,
  },

  carouselHint: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 11,
    marginTop: 2,
  },

  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 10,
    gap: 6,
  },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },

  dotActive: {
    backgroundColor: '#800080',
    width: 20,
  },

  dotInactive: {
    backgroundColor: '#dda0dd',
  },

  /* ── Contact ── */

  contactButton: {
    backgroundColor: '#dda0dd',
    margin: 10,
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 5,
  },

  contactButtonText: {
  color: '#FFFFFF',
  fontSize: 18,
  fontWeight: 'bold',
  textAlign: 'center',
  letterSpacing: 0.5,
},

});