import Header from "@/app/components/header";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {

  return (
    <View className="flex-1 dark:bg-gray-800 dark:text-white">
      <SafeAreaView className="" >
        <Header />
        
      </SafeAreaView>
    </View>
  );
}
