import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{
          title: "Profile",
          tabBarIcon: ({color, size})=> (
            <Ionicons
              name="person-circle-outline"
              size={size}
              color={color}
            />      
          )
        }}
      />

    </Tabs>
  );
}
      