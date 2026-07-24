"use client";

import type { PasoCotizacion, TipoTrabajo } from "@/types";
import { PRECIO_STICKER, PRECIO_LASER } from "@/data/termos";

interface Props {
  cotizacion: PasoCotizacion;
  precioTotal: number;
}

export default function PasoConfirmacion({ cotizacion, precioTotal }: Props) {
  const precioTrabajo =
    cotizacion.tipoTrabajo === "sticker" ? PRECIO_STICKER : PRECIO_LASER;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">
          Confirma tu pedido
        </h2>
        <p className="text-gray-500 mt-1">
          Revisa que todo este correcto antes de cotizar
        </p>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="p-6 space-y-4">
          <div className="flex justify-between border-b border-gray-100 pb-3">
            <span className="text-gray-600">Tipo de termo</span>
            <span className="font-semibold text-gray-900">
              {cotizacion.termo?.nombre} - {cotizacion.termo?.capacidad}
            </span>
          </div>

          <div className="flex justify-between border-b border-gray-100 pb-3">
            <span className="text-gray-600">Color</span>
            <div className="flex items-center gap-2">
              <div
                className="w-4 h-4 rounded-full border border-gray-300"
                style={{ backgroundColor: cotizacion.colorSeleccionado?.hex }}
              />
              <span className="font-semibold text-gray-900">
                {cotizacion.colorSeleccionado?.nombre}
              </span>
            </div>
          </div>

          <div className="flex justify-between border-b border-gray-100 pb-3">
            <span className="text-gray-600">Tipo de trabajo</span>
            <span className="font-semibold text-gray-900">
              {cotizacion.tipoTrabajo === "sticker" ? "Sticker" : "Grabado Laser"}
            </span>
          </div>

          <div className="flex justify-between border-b border-gray-100 pb-3">
            <span className="text-gray-600">Diseños</span>
            <span className="font-semibold text-gray-900">
              {cotizacion.imagenes.length} archivo(s)
            </span>
          </div>

          {cotizacion.imagenes.length > 0 && (
            <div className="flex gap-2 flex-wrap">
              {cotizacion.imagenes.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt={`Diseno ${i + 1}`}
                  className="w-16 h-16 object-contain bg-gray-50 rounded border border-gray-200"
                />
              ))}
            </div>
          )}
        </div>

        <div className="bg-purple-50 p-6 border-t border-purple-100">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Termo {cotizacion.termo?.nombre}</span>
              <span>${cotizacion.termo?.precioBase}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">
                {cotizacion.tipoTrabajo === "sticker" ? "Sticker" : "Grabado Laser"}
              </span>
              <span>+${precioTrabajo}</span>
            </div>
            <div className="flex justify-between text-lg font-bold text-purple-800 pt-2 border-t border-purple-200">
              <span>Total</span>
              <span>${precioTotal}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 rounded-xl p-4 text-center">
        <p className="text-sm text-gray-500">
          Si necesitas hacer cambios, puedes modificar tu pedido en el siguiente paso
        </p>
      </div>
    </div>
  );
}
