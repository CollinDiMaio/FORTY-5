import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Text } from "@/components/ui/text";
import { View } from "react-native";


export default function Add_Buttton() {
    return (
        <View>
        <DropdownMenu>
          <DropdownMenuTrigger className="absolute top-20 right-6 p-2 bg-cyan-700 rounded-full">
            <Button className="flex w-15 h-15 bg-cyan-500 rounded-full">
              <Text className="text-3xl font-bold self-auto">+</Text>
            </Button>
          </DropdownMenuTrigger>
          
        </DropdownMenu>
        </View>
    );
}