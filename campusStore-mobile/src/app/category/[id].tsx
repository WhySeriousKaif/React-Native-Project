import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Alert,
} from "react-native";

import {
  Stack,
  useLocalSearchParams,
} from "expo-router";

import { SafeAreaView } from "react-native-safe-area-context";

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
    <SafeAreaView
      style={styles.container}
      edges={["bottom", "left", "right"]}
    >

      <Stack.Screen
        options={{
          title: category?.name ?? "Category",
        }}
      />

      {category ? (

        <FlatList
          data={categoryProducts}

          renderItem={({ item }) => (
            <ProductCard
              product={item}
              onAdd={handleAdd}
            />
          )}

          keyExtractor={(item) => item.id}

          numColumns={2}

          columnWrapperStyle={styles.row}

          contentContainerStyle={styles.content}

          ListHeaderComponent={
            <View style={styles.header}>

              <Text style={styles.heading}>
                {category.name}
              </Text>

              <Text style={styles.description}>
                {categoryProducts.length} products available
              </Text>

            </View>
          }

          ListEmptyComponent={
            <View style={styles.emptyContainer}>

              <Text style={styles.emptyHeading}>
                No products available
              </Text>

              <Text style={styles.description}>
                New products will be added to this
                category soon.
              </Text>

            </View>
          }
        />

      ) : (

        <View style={styles.emptyContainer}>

          <Text style={styles.emptyHeading}>
            Category not found
          </Text>

          <Text style={styles.description}>
            This category does not exist.
            Please go back and select a valid category.
          </Text>

        </View>

      )}

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },

  content: {
    padding: 16,
    flexGrow: 1,
  },

  header: {
    marginBottom: 16,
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
    lineHeight: 21,
  },

  row: {
    justifyContent: "space-between",
  },

  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },

  emptyHeading: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#17364d",
    textAlign: "center",
  },
});
