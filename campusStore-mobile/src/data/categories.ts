import { ImageSourcePropType } from "react-native";

export type Category = {
  id: string;
  name: string;
  image: ImageSourcePropType;
};

export const categories: Category[] = [
  {
    id: "1",
    name: "Stationery",
    image: require("../../assets/images/different-stationery-items-blue-plastic-glass-composition-red-circle-white-background-realistic-vector-illustration_1284-19882.png"),
  },
  {
    id: "2",
    name: "Study Gear",
    image: require("../../assets/images/images (1).jpeg"), // or require("../../assets/images/study-gear.jpeg")
  },
  {
    id: "3",
    name: "Snacks",
    image: require("../../assets/images/snacks.png"),
  },
  {
    id: "4",
    name: "Bottles",
    image: require("../../assets/images/bottles.png"),
  },
  {
    id: "5",
    name: "Room Essentials",
    image: require("../../assets/images/room-essentials.png"),
  },
];