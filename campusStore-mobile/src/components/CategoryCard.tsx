import {
  Pressable,
  Text,
  Image,
  StyleSheet,
} from "react-native";

import type { Category } from "../data/categories";

type CategoryCardProps = {
  category: Category;
  onPress: () => void;
};

export default function CategoryCard({
  category,
  onPress,
}: CategoryCardProps) {
  const imageSource =
    typeof category.image === "string"
      ? { uri: category.image }
      : category.image;

  return (
    <Pressable
      style={styles.card}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Browse ${category.name}`}
    >
      <Image
        source={imageSource}
        style={styles.image}
        resizeMode="contain"
        accessibilityLabel={category.name}
      />

      <Text style={styles.name}>
        {category.name}
      </Text>

    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "48%",
    backgroundColor: "#e5f0ef",
    borderRadius: 12,
    padding: 12,
    alignItems: "center",
    marginBottom: 14,
  },

  image: {
    width: "100%",
    height: 100,
  },

  name: {
    fontSize: 15,
    fontWeight: "600",
    color: "#17364d",
    marginTop: 10,
    textAlign: "center",
  },
});