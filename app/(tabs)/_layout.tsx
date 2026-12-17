import { NativeTabs } from 'expo-router/native-tabs';

const TabsLayout = () => {
  return (
    <NativeTabs>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Routines</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon md="exercise" sf="dumbbell" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="stats">
        <NativeTabs.Trigger.Label>Stats</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon md="analytics" sf="chart.xyaxis.line" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="history">
        <NativeTabs.Trigger.Label>History</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon md="history" sf="clock.arrow.trianglehead.2.counterclockwise.rotate.90" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="programs">
        <NativeTabs.Trigger.Label>Programs</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon md="assignment" sf="list.bullet.clipboard" />
      </NativeTabs.Trigger>
    </NativeTabs>
    // <Tabs>
    //   <TabSlot />
    //   <TabList>
    //     <TabTrigger name="index" href="/">
    //       <Dumbbell />
    //     </TabTrigger>
    //   </TabList>
    // </Tabs>
      // <Tabs screenOptions={{ headerShown: false, }}>
      //   <Tabs.Screen
      //     name="index"
      //     options={{
      //       title: "Routines",
      //       tabBarIcon: ({ color, size }) => (
      //         <Dumbbell size={size} color={color}/>
      //       ),
      //     }}
      //   />
      //   <Tabs.Screen
      //     name="stats"
      //     options={{
      //       title: "Stats",
      //       tabBarIcon: ({ color, size }) => (
      //         <ChartColumnIncreasing size={size} color={color}/>
      //       ),
      //     }}
      //   /> 
      //   <Tabs.Screen
      //     name="new"
      //     options={{
      //       title: "New",
      //       tabBarIcon: ({ color, size }) => (
      //         <CirclePlus size={size} color={color}/>
      //       ),
      //     }}
      //   /> 
      //   <Tabs.Screen
      //     name="history"
      //     options={{
      //       title: "History",
      //       tabBarIcon: ({ color, size }) => (
      //         <Clock size={size} color={color}/>
      //       ),
      //     }}
      //   /> <Tabs.Screen
      //     name="programs"
      //     options={{
      //       title: "Programs",
      //       tabBarIcon: ({ color, size }) => (
      //         <ClipboardList size={size} color={color}/>
      //       ),
      //     }}
      //   /> 
      // </Tabs>
  );
};

export default TabsLayout;
