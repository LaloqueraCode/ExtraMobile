import { Tabs } from 'expo-router';
import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { SFSymbol } from "react-native-sfsymbols";
export default function TabLayout() {
  const colorScheme = useColorScheme();
  const themeColors = Colors[colorScheme ?? 'light'];

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarActiveTintColor: themeColors.tint, // color icono activo
        tabBarInactiveTintColor: themeColors.text, // color icono inactivo
        tabBarStyle: {
          backgroundColor: themeColors.background, // fondo tab bar según tema
          borderTopWidth: 0, // opcional: quitar borde superior
          height: 70,
          paddingBottom: 5,
        },
        tabBarLabelStyle: {
          fontSize: 12,
        },
      }}
    >
      <Tabs.Screen
        name="Home"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="star" color={color} />,
        }}
      />
      {/* Agrega aquí más Tabs.Screen si quieres */}
    </Tabs>
  );
}
