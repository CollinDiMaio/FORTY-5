import { Tabs } from "expo-router";
import { ChartColumnIncreasing, CirclePlus, ClipboardList, Clock, Dumbbell } from "lucide-react-native";

const TabsLayout = () => {
  return (
      <Tabs screenOptions={{ headerShown: false, }}>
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
        <Tabs.Screen
          name="new"
          options={{
            title: "New",
            tabBarIcon: ({ color, size }) => (
              <CirclePlus size={size} color={color}/>
            ),
          }}
        /> 
        <Tabs.Screen
          name="history"
          options={{
            title: "History",
            tabBarIcon: ({ color, size }) => (
              <Clock size={size} color={color}/>
            ),
          }}
        /> <Tabs.Screen
          name="programs"
          options={{
            title: "Programs",
            tabBarIcon: ({ color, size }) => (
              <ClipboardList size={size} color={color}/>
            ),
          }}
        /> 
      </Tabs>
  );
};

export default TabsLayout;
