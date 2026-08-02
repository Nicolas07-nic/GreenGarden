import type { Product } from "../types/product";
import monstera from "../assets/products/monstera.jpg";
import peaceLily from "../assets/products/peace-lily.jpg";
import snakePlant from "../assets/products/snake-plant.jpg";
import aloeVera from "../assets/products/aloe-vera.jpg";
import birdOfParadise from "../assets/products/bird-of-paradise.jpg";
import zzPlant from "../assets/products/zz-plant.jpg";
import fiddleLeaf from "../assets/products/fiddle-leaf.jpg";

export const products: Product[] = [
  {
    id: 1,
    name: "Monstera Deliciosa",
    category: "Indoor Plants",
    price: 49,
    image: monstera,
    rating: 4.9,
  },
  {
    id: 2,
    name: "Fiddle Leaf Fig",
    category: "Indoor Plants",
    price: 69,
    image: fiddleLeaf,
    rating: 4.8,
  },
  {
    id: 3,
    name: "Snake Plant",
    category: "Indoor Plants",
    price: 35,
    image: snakePlant,
    rating: 4.6,
  },
  {
    id: 4,
    name: "Peace Lily",
    category: "Flowering Plants",
    price: 39,
    image: peaceLily,
    rating: 4.7,
  },
  {
    id: 5,
    name: "Aloe Vera",
    category: "Succulents",
    price: 29,
    image: aloeVera,
    rating: 4.8,
  },
  {
    id: 6,
    name: "Bird of Paradise",
    category: "Indoor Plants",
    price: 79,
    image: birdOfParadise,
    rating: 4.9,
  },
  {
    id: 7,
    name: "ZZ Plant",
    category: "Indoor Plants",
    price: 55,
    image: zzPlant,
    rating: 4.7,
  },
];