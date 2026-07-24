"use client";

import type { PasoCotizacion } from "@/types";
import { PRECIO_STICKER, PRECIO_LASER } from "@/data/termos";

interface Props {
  cotizacion: PasoCotizacion;
  precioTotal: number;
  onModificar: () => void;
  onAceptarEnviar: () => void;
  onAceptarNuevo: () => void;
}

export default function PasoCotizacion({
  cotizacion,
  precioTotal,
  onModificar,
  onAceptarEnviar,
  onAceptarNuevo,
}: Props) {
  const precioTrabajo =
    cotizacion.tipoTrabajo === "sticker" ? PRECIO_STICKER : PRECIO_LASER;

  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-4">
          <span className="text-3xl">&#10003;</span>
        </div>
        <h2 className="text-2xl font-bold text-gray-900">
          Tu cotizacion esta lista
        </h2>
        <p className="text-gray-500 mt-1">
          Revisa el detalle y elige una opcion
        </p>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl p-6">
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-gray-600">{cotizacion.termo?.nombre}</span>
            <span className="font-semibold">${cotizacion.termo?.precioBase}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">
              {cotizacion.tipoTrabajo === "sticker" ? "Sticker" : "Grabado Laser"}
            </span>
            <span className="font-semibold">+${precioTrabajo}</span>
          </div>
          <div className="flex justify-between text-xl font-bold text-purple-800 pt-3 border-t border-gray-200">
            <span>Total</span>
            <span>${precioTotal}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <button
          onClick={onModificar}
          className="px-6 py-3 rounded-xl border-2 border-gray-300 text-gray-700 font-medium hover:border-purple-400 hover:bg-purple-50 transition-all"
        >
          Modificar
        </button>
        <button
          onClick={onAceptarEnviar}
          className="px-6 py-3 rounded-xl bg-purple-700 text-white font-medium hover:bg-purple-800 transition-all"
        >
          Aceptar y Enviar Pedido
        </button>
        <button
          onClick={onAceptarNuevo}
          className="px-6 py-3 rounded-xl border-2 border-purple-600 text-purple-700 font-medium hover:bg-purple-50 transition-all"
        >
          Aceptar y Nuevo Pedido
        </button>
      </div>
    </div>
  );
}
