import { View, Text, Button } from "react-native";

export default function Home({ navigation }) {
  return (
    <View>
      <Text>Home Screen</Text>
      <Button title="Go to login" onPress={() => navigation.navigate("Login")} />
    <Button  title="Go to signup " onPress={() => navigation.navigate("Signup")}/>
    </View>
  );
}