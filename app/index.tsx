import { Text, View } from "react-native";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "plum"
      }}
    >
      <Text className="text-3xl">Hello World</Text>
    </View>
  );
}
