import { ImageSourcePropType } from "react-native";

export type Category = {
  id: string;
  name: string;
  image: ImageSourcePropType | string;
};

export const categories: Category[] = [
  {
    id: "1",
    name: "Stationery",
    image: require("../../assets/images/stationery.png"),
  },
  {
    id: "2",
    name: "Study Gear",
    image: require("../../assets/images/study-gear.png"),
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