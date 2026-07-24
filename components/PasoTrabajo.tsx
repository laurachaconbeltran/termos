"use client";

import { TipoTrabajo } from "@/types";
import { PRECIO_STICKER, PRECIO_LASER } from "@/data/termos";

interface Props {
  seleccionado: TipoTrabajo | null;
  onSelect: (tipo: TipoTrabajo) => void;
}

export default function PasoTrabajo({ seleccionado, onSelect }: Props) {
  const opciones: { tipo: TipoTrabajo; label: string; precio: number; descripcion: string }[] = [
    {
      tipo: "sticker",
      label: "Sticker",
      precio: PRECIO_STICKER,
      descripcion: "Adhesivo de alta calidad aplicado al termo. Resistente al agua.",
    },
    {
      tipo: "laser",
      label: "Grabado Laser",
      precio: PRECIO_LASER,
      descripcion: "Grabado permanente con laser de precision. No se despega ni se borra.",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">
          Tipo de trabajo
        </h2>
        <p className="text-gray-500 mt-1">
          Selecciona como quieres plasmar tu diseño en el termo
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {opciones.map((opcion) => (
          <button
            key={opcion.tipo}
            onClick={() => onSelect(opcion.tipo)}
            className={`p-6 rounded-xl border-2 text-left transition-all ${
              seleccionado === opcion.tipo
                ? "border-purple-600 bg-purple-50 shadow-md"
                : "border-gray-200 bg-white hover:border-purple-300 hover:shadow-sm"
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900">
                  {opcion.label}
                </h3>
                <p className="text-sm text-gray-500 mt-2">
                  {opcion.descripcion}
                </p>
                <p className="text-xl font-bold text-purple-700 mt-3">
                  +${opcion.precio}
                </p>
              </div>
              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mt-1 ${
                  seleccionado === opcion.tipo
                    ? "border-purple-600 bg-purple-600"
                    : "border-gray-300"
                }`}
              >
                {seleccionado === opcion.tipo && (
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
