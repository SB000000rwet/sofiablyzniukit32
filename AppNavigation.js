import { Pressable } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import PlacesScreen from '../screens/PlacesScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import PlaceDetailsScreen from '../screens/PlaceDetailsScreen';
import AddPlaceScreen from '../screens/AddPlaceScreen';
import { COLORS } from '../constants/theme';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Спільний стиль заголовків
const headerOptions = {
  headerStyle: { backgroundColor: COLORS.primary },
  headerTintColor: COLORS.white,
  headerTitleStyle: { fontWeight: '700' },
};

// Іконки вкладок: [активна, неактивна]
const TAB_ICONS = {
  Places: ['map', 'map-outline'],
  Favorites: ['heart', 'heart-outline'],
};

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        ...headerOptions,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textSecondary,
        tabBarIcon: ({ focused, color, size }) => {
          const [active, inactive] = TAB_ICONS[route.name];
          return <Ionicons name={focused ? active : inactive} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="Places"
        component={PlacesScreen}
        options={({ navigation }) => ({
          title: 'Місця',
          // Кнопка «+» у заголовку відкриває модальний екран зі стека
          headerRight: () => (
            <Pressable
              onPress={() => navigation.navigate('AddPlace')}
              hitSlop={10}
              style={{ marginRight: 16 }}
              accessibilityLabel="Додати місце"
            >
              <Ionicons name="add" size={28} color={COLORS.white} />
            </Pressable>
          ),
        })}
      />
      <Tab.Screen
        name="Favorites"
        component={FavoritesScreen}
        options={{ title: 'Улюблені' }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={headerOptions}>
      {/* Вкладки мають власні заголовки — заголовок стека ховаємо */}
      <Stack.Screen name="MainTabs" component={MainTabs} options={{ headerShown: false }} />
      <Stack.Screen
        name="PlaceDetails"
        component={PlaceDetailsScreen}
        options={{ title: 'Місце', headerBackTitle: 'Назад' }}
      />
      <Stack.Screen
        name="AddPlace"
        component={AddPlaceScreen}
        options={{ title: 'Нове місце', presentation: 'modal' }}
      />
    </Stack.Navigator>
  );
}