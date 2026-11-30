import { Text, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.container}>

      <Text style={styles.heading}>
        Explore CampusStore
      </Text>

      <Text style={styles.description}>
        Discover essentials for your everyday campus life.
      </Text>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f8fafc",
  },

  heading: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#17364d",
  },

  description: {
    fontSize: 15,
    marginTop: 10,
    color: "#64748b",
  },
});
