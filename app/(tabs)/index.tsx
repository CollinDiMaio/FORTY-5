import Header from "@/app/components/header";
import Routine_List from "@/app/components/routine_list";
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { Text } from "@/components/ui/text";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {

  return (
    <View className="">
      <SafeAreaView className="" >
        <DropdownMenu>
          <DropdownMenuTrigger className="absolute top-3 right-3 p-2 bg-cyan-700 rounded-full">
            <Button className="flex w-15 h-15 bg-cyan-500 rounded-full">
              <Text className="text-3xl font-bold self-auto">+</Text>
            </Button>
          </DropdownMenuTrigger>
          
        </DropdownMenu>
        
        <Header />
        <Routine_List />
      </SafeAreaView>
    </View>
  );
}
