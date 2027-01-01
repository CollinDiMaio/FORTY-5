import { Button } from "@/components/ui/button";
import { Host, Icon } from "@expo/ui";
import { View } from "react-native";

export default function Add_Buttton() {
  type Open = {
    isOpen: boolean;
  };
  //TODO: nest button in a swith component, create a state for the switch and animate
  return (
    <View className="flex-1">
      <Button className="absolute top-0 right-4 bg-cyan-600 active:bg-cyan-800 w-14 h-14 rounded-full">
        <Host matchContents>
          <Icon
            name={Icon.select({
              ios: "plus",
              android: import("@expo/material-symbols/add.xml"),
            })}
            size={32}
            color="white"
          />
        </Host>
      </Button>
    </View>
  );
}
