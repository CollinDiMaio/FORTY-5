import { BungeeHairline_400Regular } from '@expo-google-fonts/bungee-hairline/400Regular';
import { useFonts } from '@expo-google-fonts/emblema-one/useFonts';
import { Text, View } from "react-native";


export default function Header() {

    let [fontsLoaded] = useFonts({
        BungeeHairline_400Regular
    });

    const currentDate = new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric'
    })

    return (
        <View className="flex">
            <Text style={{ fontFamily: "BungeeHairline_400Regular"}} className="m-3 text-7xl font-bold text-center dark:text-white">FORTY-5</Text>
            {/* <Text className="p-2 font-sans text-3xl dark:text-white">A beautiful day for a workout.</Text> */}
            <Text className="p-2 font-sans text-3xl dark:text-white">{currentDate}</Text>
        </View>
    );
}