import {
  View,
  Text,
  StyleSheet,
} from "react-native";

import {
  Stack,
  useLocalSearchParams,
} from "expo-router";

import { categories } from "../../data/categories";

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const category = categories.find(
    (item) => item.id === id
  );

  return (
    <View style={styles.container}>

      <Stack.Screen
        options={{
          title: category?.name ?? "Category",
        }}
      />

      {category ? (
        <View>

          <Text style={styles.heading}>
            {category.name}
          </Text>

          <Text style={styles.description}>
            Products coming next
          </Text>

        </View>
      ) : (
        <Text style={styles.heading}>
          Category not found
        </Text>
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#f8fafc",
  },

  heading: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#17364d",
  },

  description: {
    fontSize: 15,
    color: "#64748b",
    marginTop: 10,
  },
});
