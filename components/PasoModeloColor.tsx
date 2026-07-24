"use client";

import { Termo, ColorTermo } from "@/types";

interface Props {
  termo: Termo;
  seleccionado: ColorTermo | null;
  onSelect: (color: ColorTermo) => void;
}

export default function PasoModeloColor({ termo, seleccionado, onSelect }: Props) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">
          Elige el color de tu {termo.nombre}
        </h2>
        <p className="text-gray-500 mt-1">
          Selecciona el color disponible para este modelo
        </p>
      </div>

      <div className="bg-gray-50 rounded-xl p-4">
        <p className="text-sm font-medium text-gray-700 mb-1">Modelo seleccionado</p>
        <p className="text-lg font-semibold text-purple-700">
          {termo.nombre} - {termo.capacidad} - ${termo.precioBase}
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        {termo.colores.map((color) => (
          <button
            key={color.nombre}
            onClick={() => onSelect(color)}
            className={`flex flex-col items-center gap-3 p-4 rounded-xl border-2 transition-all ${
              seleccionado?.nombre === color.nombre
                ? "border-purple-600 bg-purple-50 shadow-md"
                : "border-gray-200 bg-white hover:border-purple-300 hover:shadow-sm"
            }`}
          >
            <div
              className="w-14 h-14 rounded-full border-2 border-gray-200 shadow-inner"
              style={{ backgroundColor: color.hex }}
            />
            <span className="text-sm font-medium text-gray-700">
              {color.nombre}
            </span>
            {seleccionado?.nombre === color.nombre && (
              <span className="text-xs text-purple-600 font-semibold">Seleccionado</span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
