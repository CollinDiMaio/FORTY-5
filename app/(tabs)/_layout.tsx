import { Tabs } from "expo-router";
import { ChartColumnIncreasing, Dumbbell } from "lucide-react-native";

const TabsLayout = () => {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen
        name="index"
        options={{
          title: "Routines",
          tabBarIcon: ({ color, size }) => (
            <Dumbbell size={size} color={color}/>
          ),
        }}
      />
      <Tabs.Screen
        name="stats"
        options={{
          title: "Stats",
          tabBarIcon: ({ color, size }) => (
            <ChartColumnIncreasing size={size} color={color}/>
          ),
        }}
      /> 
    </Tabs>
  );
};

export default TabsLayout;
