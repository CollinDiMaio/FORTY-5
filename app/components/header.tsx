import { Text } from "@/components/ui/text";
import { View } from "react-native";


export default function Header() {
    const currentDate = new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric'
    })

    return (
        <View className="flex text-center">
            <Text className="font-[Roboto] m-3 text-5xl text-center dark:text-white">Liftr</Text>
            <Text className="p-2 text-3xl dark:text-white">A beautiful day for a workout.</Text>
            <Text className="p-2 text-3xl dark:text-white">{currentDate}</Text>
        </View>
    );
}