import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Alert,
} from "react-native";

import {
  Stack,
  useLocalSearchParams,
} from "expo-router";

import { categories } from "../../data/categories";

import {
  products,
  type Product,
} from "../../data/products";

import ProductCard from "../../components/ProductCard";

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const category = categories.find(
    (item) => item.id === id
  );

  const categoryProducts = products.filter(
    (product) => product.categoryId === id
  );

  function handleAdd(product: Product) {
    Alert.alert(
      product.name,
      "Cart is coming soon!"
    );
  }

  return (
    <View style={styles.container}>

      <Stack.Screen
        options={{
          title: category?.name ?? "Category",
        }}
      />

      {category ? (

        <ScrollView
          contentContainerStyle={styles.content}
        >

          <Text style={styles.heading}>
            {category.name}
          </Text>

          <Text style={styles.description}>
            {categoryProducts.length} products available
          </Text>

          <View style={styles.grid}>

            {categoryProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAdd={handleAdd}
              />
            ))}

          </View>

        </ScrollView>

      ) : (

        <View style={styles.content}>
          <Text style={styles.heading}>
            Category not found
          </Text>
        </View>

      )}

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },

  content: {
    padding: 16,
  },

  heading: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#17364d",
  },

  description: {
    fontSize: 14,
    color: "#64748b",
    marginTop: 6,
    marginBottom: 16,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
});
