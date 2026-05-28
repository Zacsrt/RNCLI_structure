import { Text, View } from 'react-native';

export function HomeScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-white px-6">
      <Text className="text-xl font-bold text-black">Home Screen</Text>
      <Text className="mt-2 text-center text-gray-600">
        App foundation is ready.
      </Text>
    </View>
  );
}
