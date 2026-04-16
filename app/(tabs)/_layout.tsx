import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const TabsLayout = () => {
    const insets = useSafeAreaInsets();
    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarStyle: {
                    height: 64 + insets.bottom,
                    paddingBottom: insets.bottom + 4,
                    paddingTop: 8,
                    backgroundColor: '#1E293B',
                    borderTopWidth: 1,
                    borderTopColor: 'rgba(100, 116, 139, 0.15)',
                    ...Platform.select({
                        ios: {
                            shadowColor: '#000',
                            shadowOffset: { width: 0, height: -4 },
                            shadowOpacity: 0.3,
                            shadowRadius: 12,
                        },
                        android: {
                            elevation: 16,
                        },
                    }),
                },
                tabBarActiveTintColor: '#818CF8',
                tabBarInactiveTintColor: '#64748B',
                tabBarLabelStyle: {
                    fontSize: 11,
                    fontWeight: '600',
                    letterSpacing: 0.3,
                    marginTop: 2,
                },
                tabBarIconStyle: {
                    marginBottom: -2,
                },
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: "Dashboard",
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="home-outline" size={size} color={color} />
                    ),
                    tabBarActiveTintColor: '#22D3EE',
                }}
            />
            <Tabs.Screen
                name="stopwatch"
                options={{
                    title: "Stopwatch",
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="timer-outline" size={size} color={color} />
                    ),
                    tabBarActiveTintColor: '#FB923C',
                }}
            />
            <Tabs.Screen
                name="notes"
                options={{
                    title: "Notes",
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="document-text-outline" size={size} color={color} />
                    ),
                    tabBarActiveTintColor: '#818CF8',
                }}
            />
            <Tabs.Screen
                name="todo"
                options={{
                    title: "Todo",
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="list-outline" size={size} color={color} />
                    ),
                    tabBarActiveTintColor: '#818CF8',
                }}
            />
        </Tabs>
    );
};

export default TabsLayout;