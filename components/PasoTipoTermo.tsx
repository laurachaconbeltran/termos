"use client";

import { Termo } from "@/types";

interface Props {
  termos: Termo[];
  seleccionado: Termo | null;
  onSelect: (termo: Termo) => void;
}

export default function PasoTipoTermo({ termos, seleccionado, onSelect }: Props) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">
          Selecciona el tipo de termo
        </h2>
        <p className="text-gray-500 mt-1">
          Elige el modelo que deseas cotizar
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {termos.map((termo) => (
          <button
            key={termo.id}
            onClick={() => onSelect(termo)}
            className={`p-6 rounded-xl border-2 text-left transition-all ${
              seleccionado?.id === termo.id
                ? "border-purple-600 bg-purple-50 shadow-md"
                : "border-gray-200 bg-white hover:border-purple-300 hover:shadow-sm"
            }`}
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {termo.nombre}
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  Capacidad: {termo.capacidad}
                </p>
                <p className="text-2xl font-bold text-purple-700 mt-3">
                  ${termo.precioBase}
                </p>
              </div>
              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mt-1 ${
                  seleccionado?.id === termo.id
                    ? "border-purple-600 bg-purple-600"
                    : "border-gray-300"
                }`}
              >
                {seleccionado?.id === termo.id && (
                  <div className="w-2 h-2 rounded-full bg-white" />
                )}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
