import { Termo } from "@/types";

export const PRECIO_STICKER = 50;
export const PRECIO_LASER = 150;

export const termos: Termo[] = [
  {
    id: "yeti-20oz",
    nombre: "Yeti 20oz",
    capacidad: "20oz",
    precioBase: 400,
    colores: [
      { nombre: "Negro", hex: "#1a1a1a" },
      { nombre: "Azul", hex: "#2563eb" },
      { nombre: "Blanco", hex: "#f5f5f5" },
      { nombre: "Rosa", hex: "#ec4899" },
      { nombre: "Rojo", hex: "#dc2626" },
    ],
  },
  {
    id: "yeti-30oz",
    nombre: "Yeti 30oz",
    capacidad: "30oz",
    precioBase: 500,
    colores: [
      { nombre: "Negro", hex: "#1a1a1a" },
      { nombre: "Azul", hex: "#2563eb" },
      { nombre: "Blanco", hex: "#f5f5f5" },
      { nombre: "Rosa", hex: "#ec4899" },
      { nombre: "Rojo", hex: "#dc2626" },
    ],
  },
];
