import { Link } from "expo-router";
import { Button, StyleSheet, Text, View } from "react-native";

export default function Welcome(){
    return(
        <View style={styles.container}>
      <Text style={styles.title}>Welcome! 👋</Text>
      <Text style={styles.step}>Step 1: Enter city</Text>
      <Text style={styles.step}>Step 2: Check weather</Text>
      <Text style={styles.step}>Step 3: See forecast</Text>

      <Link href="/home" asChild>
        <Button title="Get Started →" />
      </Link>
    </View>
  );
};
const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 20 },
  step: { fontSize: 18, marginVertical: 8, textAlign: "center" },
});