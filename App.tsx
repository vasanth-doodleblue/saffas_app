import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  ImageBackground,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Platform,
  FlatList,
  Dimensions,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { Home, Users, Compass, MessageCircle, User } from 'lucide-react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const NEWS_DATA = [
  {
    id: '1',
    title: 'Diepkloof Ladies Win Sasol League Championship',
    subtitle:
      'Diepkloof Ladies defeat Ramatlaohle Ladies 1-0 to clinch the 2025 Sasol League National Championship.',
  },
  {
    id: '2',
    title: 'Springboks Prepare for Upcoming Tour',
    subtitle:
      'National team begins intensive training camp ahead of European fixtures.',
  },
  {
    id: '3',
    title: 'New Community Hub Opens in London',
    subtitle:
      'Saffas Connect expands its physical footprint to support more locals.',
  },
];

// --- Carousel Component ---
const NewsCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      let nextIndex =
        activeIndex === NEWS_DATA.length - 1 ? 0 : activeIndex + 1;
      flatListRef.current?.scrollToIndex({ index: nextIndex, animated: true });
      setActiveIndex(nextIndex);
    }, 4000); // Swipes every 4 seconds

    return () => clearInterval(interval);
  }, [activeIndex]);

  const renderItem = ({ item }: { item: (typeof NEWS_DATA)[0] }) => (
    <View style={styles.newsSlide}>
      <View style={styles.sportBadge}>
        <Text style={styles.sportBadgeText}>Sport</Text>
      </View>
      <Text style={styles.newsTitle}>{item.title}</Text>
      <Text style={styles.newsSubTitle}>{item.subtitle}</Text>
    </View>
  );

  return (
    <View style={styles.newsSection}>
      <View style={styles.newsHeader}>
        <View style={styles.newsIconBox}>
          <Text style={{ fontSize: 12 }}>📰</Text>
        </View>
        <Text style={styles.newsHeaderText}>SA NEWS</Text>
      </View>

      <FlatList
        ref={flatListRef}
        data={NEWS_DATA}
        renderItem={renderItem}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={item => item.id}
        onMomentumScrollEnd={e => {
          const index = Math.round(
            e.nativeEvent.contentOffset.x / SCREEN_WIDTH,
          );
          setActiveIndex(index);
        }}
      />

      {/* Pagination Dots */}
      <View style={styles.pagination}>
        {NEWS_DATA.map((_, i) => (
          <View
            key={i}
            style={[styles.dot, i === activeIndex && styles.activeDot]}
          />
        ))}
      </View>
    </View>
  );
};

// --- Home Screen ---
const HomeScreen = () => {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <Image
          source={require('./assets/logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <TouchableOpacity style={styles.joinChatBtn}>
          <MessageCircle color="#2D6A4F" size={18} />
          <Text style={styles.joinChatText}>Join the chat</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom }}
      >
        <NewsCarousel />

        <ImageBackground
          source={require('./assets/bg.jpeg')}
          style={styles.heroSection}
        >
          <View style={styles.overlay}>
            <Text style={styles.communityTag}>
              YOUR SOUTH AFRICAN COMMUNITY
            </Text>
            <Text style={styles.heroTitle}>
              Bringing South Africans{'\n'}together in the UK
            </Text>
            <Text style={styles.heroSubtitle}>
              Connect with fellow South Africans and enjoy the UK experience
              together
            </Text>

            <View style={styles.buttonRow}>
              <TouchableOpacity style={[styles.btn, styles.greenBtn]}>
                <Text style={styles.btnTextWhite}>Find Events</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.btn, styles.whiteBtn]}>
                <Text style={styles.btnTextBlack}>Meet People</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.buttonRow}>
              <TouchableOpacity style={[styles.btn, styles.outlineBtn]}>
                <Text style={styles.btnTextWhite}>Join Groups</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.btn, styles.yellowBtn]}>
                <Text style={styles.btnTextBlack}>🏆 Enter Competitions</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.checkList}>
              <Text style={styles.checkItem}>
                ✓ Connect with other{' '}
                <Text style={{ fontWeight: 'bold' }}>Saffas in your city</Text>
              </Text>
              <Text style={styles.checkItem}>
                ✓ Join{' '}
                <Text style={{ fontWeight: 'bold' }}>exciting events</Text> to
                meet locals
              </Text>
              <Text style={styles.checkItem}>
                ✓ Get{' '}
                <Text style={{ fontWeight: 'bold' }}>tips & information</Text>{' '}
                about the UK
              </Text>
            </View>
            <Text style={styles.locationFooter}>
              ...in <Text style={{ fontWeight: 'bold' }}>50+ UK cities</Text>
            </Text>
          </View>
        </ImageBackground>
      </ScrollView>
    </View>
  );
};

// --- Tab Setup ---
const Placeholder = ({ name }: { name: string }) => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    <Text>{name}</Text>
  </View>
);
const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={{
            headerShown: false,
            tabBarActiveTintColor: '#2D6A4F',
            tabBarInactiveTintColor: '#888',
            tabBarStyle: {
              height: Platform.OS === 'ios' ? 88 : 90,
              paddingBottom: Platform.OS === 'ios' ? 30 : 10,
              paddingTop: 10,
            },
          }}
        >
          <Tab.Screen
            name="Home"
            component={HomeScreen}
            options={{
              tabBarIcon: ({ color }) => <Home color={color} size={24} />,
            }}
          />
          <Tab.Screen
            name="Groups"
            component={() => <Placeholder name="Groups" />}
            options={{
              tabBarIcon: ({ color }) => <Users color={color} size={24} />,
            }}
          />
          <Tab.Screen
            name="Discover"
            component={() => <Placeholder name="Discover" />}
            options={{
              tabBarIcon: ({ color }) => <Compass color={color} size={24} />,
            }}
          />
          <Tab.Screen
            name="Connect"
            component={() => <Placeholder name="Connect" />}
            options={{
              tabBarIcon: ({ color }) => (
                <MessageCircle color={color} size={24} />
              ),
            }}
          />
          <Tab.Screen
            name="Account"
            component={() => <Placeholder name="Account" />}
            options={{
              tabBarIcon: ({ color }) => <User color={color} size={24} />,
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  logo: { width: 140, height: 35 },
  joinChatBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  joinChatText: {
    marginLeft: 6,
    fontWeight: '600',
    fontSize: 13,
    color: '#333',
  },
  newsSection: {
    backgroundColor: '#101820',
    paddingTop: 20,
    paddingBottom: 15,
  },
  newsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    paddingHorizontal: 20,
  },
  newsIconBox: {
    backgroundColor: '#222',
    padding: 6,
    borderRadius: 6,
    marginRight: 10,
  },
  newsHeaderText: { color: '#F1C40F', fontWeight: '800', fontSize: 14 },
  newsSlide: { width: SCREEN_WIDTH, paddingHorizontal: 20 },
  sportBadge: {
    backgroundColor: '#C19A6B',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 15,
    marginBottom: 12,
  },
  sportBadgeText: { color: '#fff', fontSize: 11, fontWeight: 'bold' },
  newsTitle: {
    color: '#fff',
    fontSize: 19,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  newsSubTitle: { color: '#BDC3C7', fontSize: 14, lineHeight: 22 },
  pagination: { flexDirection: 'row', justifyContent: 'center', marginTop: 15 },
  dot: {
    width: 15,
    height: 3,
    backgroundColor: '#444',
    marginHorizontal: 3,
    borderRadius: 2,
  },
  activeDot: { backgroundColor: '#F1C40F', width: 20 },
  heroSection: { width: '100%', minHeight: 550 },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    alignItems: 'center',
    padding: 24,
  },
  communityTag: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '800',
    marginBottom: 15,
  },
  heroTitle: {
    color: '#fff',
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
  },
  heroSubtitle: {
    color: '#fff',
    fontSize: 17,
    textAlign: 'center',
    marginBottom: 35,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 16,
  },
  btn: {
    flex: 0.48,
    height: 52,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
  },
  greenBtn: { backgroundColor: '#2D6A4F' },
  whiteBtn: { backgroundColor: '#fff' },
  outlineBtn: { borderWidth: 2, borderColor: '#fff' },
  yellowBtn: { backgroundColor: '#D4AF37' },
  btnTextWhite: { color: '#fff', fontWeight: 'bold' },
  btnTextBlack: { color: '#000', fontWeight: 'bold' },
  checkList: { marginTop: 40, width: '100%' },
  checkItem: { color: '#fff', fontSize: 15, marginBottom: 16 },
  locationFooter: { color: '#fff', marginTop: 20, fontSize: 18 },
});
