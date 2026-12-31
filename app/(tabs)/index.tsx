import Header from "@/app/components/header";
import Routine_List from "@/app/components/routine_list";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Add_Buttton from "../components/add_button";

export default function Index() {

  return (
    <View className="">
      <SafeAreaView className="" >
        <Add_Buttton />
        
        <Header />
        <Routine_List />
      </SafeAreaView>
    </View>
  );
}
