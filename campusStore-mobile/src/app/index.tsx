import {
  View,
  Text,
  TextInput,
  ScrollView,
  StyleSheet,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>

      {/* Header */}
      <View style={styles.header}>

        <Text style={styles.brand}>CampusStore</Text>

        <Text style={styles.tagline}>
          Ready for your next class
        </Text>

        <View style={styles.locationRow}>
          <Text style={styles.locationIcon}>📍</Text>

          <Text style={styles.location}>
            Campus · Main Academic Block
          </Text>
        </View>

      </View>

      {/* Search Area */}
      <View style={styles.searchSection}>

        <TextInput
          style={styles.searchInput}
          placeholder="Search notebooks, snacks, bottles..."
          placeholderTextColor="#64748b"
        />

      </View>

      {/* Category Section */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
      >

        <Text style={styles.heading}>
          Shop by Category
        </Text>

        <Text style={styles.description}>
          Discover stationery, study gear, snacks and
          everyday essentials for your campus life.
        </Text>
        

      </ScrollView>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },

  header: {
    backgroundColor: "#17364d",
    padding: 20,
  },

  brand: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#ffffff",
  },

  tagline: {
    fontSize: 15,
    color: "#cbd5e1",
    marginTop: 6,
  },

  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 16,
  },

  locationIcon: {
    marginRight: 6,
  },

  location: {
    color: "#ffffff",
    fontSize: 14,
    flex: 1,
  },

  searchSection: {
    padding: 16,
  },

  searchInput: {
    backgroundColor: "#e2e8f0",
    padding: 14,
    borderRadius: 10,
    fontSize: 15,
    color: "#17364d",
  },

  scroll: {
    flex: 1,
  },

  content: {
    padding: 16,
  },

  heading: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#17364d",
    marginBottom: 10,
  },

  description: {
    fontSize: 15,
    color: "#64748b",
    lineHeight: 23,
  },
});