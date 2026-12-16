import { Text, View } from "react-native";


export default function Header() {
    const currentDate = new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric'
    })

    return (
        <View>
            <Text className="font-mono text-xl text-red-500 dark:text-white">Liftr</Text>
            <Text className="dark:text-white">A beautiful day for a workout.</Text>
            <Text className="dark:text-white">{currentDate}</Text>
        </View>
    );
}