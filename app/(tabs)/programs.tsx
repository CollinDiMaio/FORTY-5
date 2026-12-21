import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Stats() {

  return (
    <View className="flex-1 dark:bg-gray-700 dark:text-white">
      <SafeAreaView className="" >
        <Text className="dark:text-white">Programs</Text>
        
      </SafeAreaView>
    </View>
  );
}