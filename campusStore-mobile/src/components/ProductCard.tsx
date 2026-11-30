import {
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
} from "react-native";

import type { Product } from "../data/products";

type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
};

export default function ProductCard({
  product,
  onAdd,
}: ProductCardProps) {
  const imageSource =
    typeof product.image === "string"
      ? { uri: product.image }
      : product.image;

  return (
    <View style={styles.card}>

      <Image
        source={imageSource}
        style={styles.image}
        resizeMode="cover"
        accessibilityLabel={product.name}
      />

      <Text
        style={styles.name}
        numberOfLines={2}
      >
        {product.name}
      </Text>

      <Text style={styles.quantity}>
        {product.quantity}
      </Text>

      <Text style={styles.price}>
        ₹{product.price}
      </Text>

      <Pressable
        style={styles.button}
        onPress={() => onAdd(product)}
        accessibilityRole="button"
        accessibilityLabel={`Add ${product.name}`}
      >
        <Text style={styles.buttonText}>
          ADD
        </Text>
      </Pressable>

    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "48%",
    padding: 12,
    backgroundColor: "#ffffff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    marginBottom: 14,
  },

  image: {
    width: "100%",
    height: 100,
    backgroundColor: "#e5f0ef",
    borderRadius: 8,
  },

  name: {
    fontSize: 15,
    fontWeight: "600",
    color: "#17364d",
    marginTop: 10,
    minHeight: 40,
  },

  quantity: {
    fontSize: 13,
    color: "#64748b",
    marginTop: 4,
  },

  price: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#17364d",
    marginVertical: 10,
  },

  button: {
    backgroundColor: "#0f766e",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
  },

  buttonText: {
    color: "#ffffff",
    fontWeight: "bold",
  },
});
