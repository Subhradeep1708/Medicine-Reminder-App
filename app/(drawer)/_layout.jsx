import { Drawer } from 'expo-router/drawer';
import { Ionicons } from '@expo/vector-icons';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import CustomDrawerContent from '../../components/CustomDrawerContent';
import { useContext } from 'react';
import { ThemeContext } from '../../utils/themeContext';

export default function DrawerLayout() {
    const { isDark } = useContext(ThemeContext);

    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <Drawer
                screenOptions={{
                    headerShown: false,
                    drawerActiveTintColor: '#15803d',
                    drawerInactiveTintColor: isDark ? '#fff' : '#000',
                    drawerStyle: {
                        backgroundColor: isDark ? '#121212' : '#fff',
                    },
                }}
                drawerContent={(props) => (
                    <CustomDrawerContent {...props} />
                )}
            >
                <Drawer.Screen
                    name="(tabs)"
                    options={{
                        drawerLabel: 'Home',
                        drawerIcon: ({ color, size }) => (
                            <Ionicons
                                name="home-outline"
                                size={size}
                                color={color}
                            />
                        ),
                    }}
                />

                <Drawer.Screen
                    name="about"
                    options={{
                        drawerItemStyle: { display: 'none' },
                    }}
                />

                <Drawer.Screen
                    name="help"
                    options={{
                        drawerItemStyle: { display: 'none' },
                    }}
                />

                <Drawer.Screen
                    name="settings"
                    options={{
                        drawerItemStyle: { display: 'none' },
                    }}
                />

                <Drawer.Screen
                    name="addMedication"
                    options={{
                        drawerItemStyle: { display: 'none' },
                    }}
                />
            </Drawer>
        </GestureHandlerRootView>
    );
}
