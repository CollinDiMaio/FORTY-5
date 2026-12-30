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
    <View className="flex-1 bg-white text-black dark:bg-gray-700 dark:text-white">
      <SafeAreaView className="" >
        <DropdownMenu>
          <DropdownMenuTrigger>
            <Button>
              <Text>add</Text>
            </Button>
          </DropdownMenuTrigger>
          
        </DropdownMenu>
        
        <Header />
        <Routine_List />
      </SafeAreaView>
    </View>
  );
}
