import {
  View,
  Text,
  TextInput,
  ScrollView,
  StyleSheet,
} from "react-native";
import { useState } from "react";

import {
  Alert,
  Pressable,
  Keyboard,
} from "react-native";

import { categories } from "../data/categories";
import CategoryCard from "../components/CategoryCard";

import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState("");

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

        <View style={styles.searchRow}>

          <TextInput
            style={styles.searchInput}
            placeholder="Search campus essentials..."
            placeholderTextColor="#64748b"
            value={searchQuery}
            onChangeText={setSearchQuery}
            returnKeyType="search"
            onSubmitEditing={() => Keyboard.dismiss()}
          />

          {searchQuery.length > 0 && (
            <Pressable
              onPress={() => setSearchQuery("")}
              accessibilityRole="button"
              accessibilityLabel="Clear search"
            >
              <Text style={styles.clearButton}>
                Clear
              </Text>
            </Pressable>
          )}

        </View>

        {searchQuery.trim().length > 0 && (
          <Text style={styles.searchPreview}>
            Searching for: {searchQuery.trim()}
          </Text>
        )}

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

        {/* Category Grid */}
        <View style={styles.grid}>
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              onPress={() =>
                Alert.alert(
                  category.name,
                  `You selected ${category.name}`
                )
              }
            />
          ))}
        </View>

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
  searchRow: {
  flexDirection: "row",
  alignItems: "center",
  backgroundColor: "#e2e8f0",
  borderRadius: 10,
  paddingHorizontal: 12,
},

searchInput: {
  flex: 1,
  paddingVertical: 14,
  fontSize: 15,
  color: "#17364d",
},

clearButton: {
  color: "#0f766e",
  fontWeight: "600",
  padding: 8,
},

searchPreview: {
  marginTop: 10,
  color: "#0f766e",
  fontSize: 14,
},

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginTop: 16,
  },

  noResults: {
    textAlign: "center",
    color: "#64748b",
    fontSize: 15,
    marginTop: 30,
  },
});