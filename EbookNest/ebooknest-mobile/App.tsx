import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { StatusBar } from 'expo-status-bar'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { Provider as PaperProvider } from 'react-native-paper'
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'

// Screens
import DashboardScreen from './src/screens/DashboardScreen'
import OrdersScreen from './src/screens/OrdersScreen'
import BooksScreen from './src/screens/BooksScreen'
import AnalyticsScreen from './src/screens/AnalyticsScreen'
import SettingsScreen from './src/screens/SettingsScreen'

// Navigation
const Tab = createBottomTabNavigator()

export default function App() {
  return (
    <SafeAreaProvider>
      <PaperProvider>
        <NavigationContainer>
          <Tab.Navigator
            screenOptions={({ route }) => ({
              tabBarIcon: ({ focused, color, size }) => {
                let iconName: string

                switch (route.name) {
                  case 'Dashboard':
                    iconName = focused ? 'view-dashboard' : 'view-dashboard-outline'
                    break
                  case 'Orders':
                    iconName = focused ? 'cart' : 'cart-outline'
                    break
                  case 'Books':
                    iconName = focused ? 'book' : 'book-outline'
                    break
                  case 'Analytics':
                    iconName = focused ? 'chart-bar' : 'chart-bar-outline'
                    break
                  case 'Settings':
                    iconName = focused ? 'cog' : 'cog-outline'
                    break
                  default:
                    iconName = 'help-circle-outline'
                }

                return <Icon name={iconName} size={size} color={color} />
              },
              tabBarActiveTintColor: '#004AAD',
              tabBarInactiveTintColor: 'gray',
              tabBarStyle: {
                backgroundColor: '#ffffff',
                borderTopWidth: 1,
                borderTopColor: '#e0e0e0',
                paddingBottom: 5,
                paddingTop: 5,
                height: 60
              },
              headerStyle: {
                backgroundColor: '#ffffff',
                elevation: 0,
                shadowOpacity: 0,
                borderBottomWidth: 1,
                borderBottomColor: '#e0e0e0'
              },
              headerTitleStyle: {
                fontWeight: 'bold',
                fontSize: 18,
                color: '#004AAD'
              }
            })}
          >
            <Tab.Screen 
              name="Dashboard" 
              component={DashboardScreen}
              options={{ title: 'Dashboard' }}
            />
            <Tab.Screen 
              name="Orders" 
              component={OrdersScreen}
              options={{ title: 'Orders' }}
            />
            <Tab.Screen 
              name="Books" 
              component={BooksScreen}
              options={{ title: 'Books' }}
            />
            <Tab.Screen 
              name="Analytics" 
              component={AnalyticsScreen}
              options={{ title: 'Analytics' }}
            />
            <Tab.Screen 
              name="Settings" 
              component={SettingsScreen}
              options={{ title: 'Settings' }}
            />
          </Tab.Navigator>
        </NavigationContainer>
        <StatusBar style="dark" backgroundColor="#ffffff" />
      </PaperProvider>
    </SafeAreaProvider>
  )
}