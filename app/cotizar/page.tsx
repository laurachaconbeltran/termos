"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import type { PasoCotizacion, Pedido, DatosCliente, Termo, ColorTermo, TipoTrabajo } from "@/types";
import { termos, PRECIO_STICKER, PRECIO_LASER } from "@/data/termos";
import PasoTipoTermo from "@/components/PasoTipoTermo";
import PasoModeloColor from "@/components/PasoModeloColor";
import PasoImagen from "@/components/PasoImagen";
import PasoTrabajo from "@/components/PasoTrabajo";
import PasoConfirmacion from "@/components/PasoConfirmacion";
import PasoCotizacionView from "@/components/PasoCotizacion";
import PasoContacto from "@/components/PasoContacto";

const TOTAL_PASOS = 7;

export default function CotizarPage() {
  const router = useRouter();
  const [paso, setPaso] = useState(1);
  const [cotizacion, setCotizacion] = useState<PasoCotizacion>({
    termo: null,
    colorSeleccionado: null,
    imagenes: [],
    tipoTrabajo: null,
  });

  const getPrecioTotal = () => {
    if (!cotizacion.termo || !cotizacion.tipoTrabajo) return 0;
    const extra = cotizacion.tipoTrabajo === "sticker" ? PRECIO_STICKER : PRECIO_LASER;
    return cotizacion.termo.precioBase + extra;
  };

  const handleSelectTermo = (termo: Termo) => {
    setCotizacion({ ...cotizacion, termo, colorSeleccionado: null });
  };

  const handleSelectColor = (color: ColorTermo) => {
    setCotizacion({ ...cotizacion, colorSeleccionado: color });
  };

  const handleAddImages = (newImages: string[]) => {
    setCotizacion({
      ...cotizacion,
      imagenes: [...cotizacion.imagenes, ...newImages],
    });
  };

  const handleRemoveImage = (index: number) => {
    const updated = [...cotizacion.imagenes];
    updated.splice(index, 1);
    setCotizacion({ ...cotizacion, imagenes: updated });
  };

  const handleSelectTrabajo = (tipo: TipoTrabajo) => {
    setCotizacion({ ...cotizacion, tipoTrabajo: tipo });
  };

  const canAdvance = () => {
    switch (paso) {
      case 1: return cotizacion.termo !== null;
      case 2: return cotizacion.colorSeleccionado !== null;
      case 3: return cotizacion.imagenes.length > 0;
      case 4: return cotizacion.tipoTrabajo !== null;
      case 5: return true;
      case 6: return true;
      case 7: return true;
      default: return false;
    }
  };

  const handleGuardarPedido = (datos: DatosCliente) => {
    const pedido: Pedido = {
      id: Date.now().toString(),
      termo: cotizacion.termo!,
      colorSeleccionado: cotizacion.colorSeleccionado!,
      imagenes: cotizacion.imagenes,
      tipoTrabajo: cotizacion.tipoTrabajo!,
      precioTotal: getPrecioTotal(),
      cliente: datos,
      fechaPedido: new Date().toISOString(),
    };

    const existentes = JSON.parse(localStorage.getItem("pedidos") || "[]");
    existentes.push(pedido);
    localStorage.setItem("pedidos", existentes);

    alert("Pedido enviado correctamente. Te contactaremos pronto.");
    router.push("/admin");
  };

  const handleAceptarEnviar = () => {
    setPaso(7);
  };

  const handleAceptarNuevo = () => {
    const pedido: Pedido = {
      id: Date.now().toString(),
      termo: cotizacion.termo!,
      colorSeleccionado: cotizacion.colorSeleccionado!,
      imagenes: cotizacion.imagenes,
      tipoTrabajo: cotizacion.tipoTrabajo!,
      precioTotal: getPrecioTotal(),
      cliente: {
        nombre: "",
        telefono: "",
        email: "",
        fechaEntrega: "",
        notas: "Pedido nuevo - pendiente datos de contacto",
      },
      fechaPedido: new Date().toISOString(),
    };

    const existentes = JSON.parse(localStorage.getItem("pedidos") || "[]");
    existentes.push(pedido);
    localStorage.setItem("pedidos", existentes);

    setCotizacion({
      termo: null,
      colorSeleccionado: null,
      imagenes: [],
      tipoTrabajo: null,
    });
    setPaso(1);
  };

  const handleModificar = () => {
    setPaso(1);
  };

  const renderPaso = () => {
    switch (paso) {
      case 1:
        return (
          <PasoTipoTermo
            termos={termos}
            seleccionado={cotizacion.termo}
            onSelect={handleSelectTermo}
          />
        );
      case 2:
        return cotizacion.termo ? (
          <PasoModeloColor
            termo={cotizacion.termo}
            seleccionado={cotizacion.colorSeleccionado}
            onSelect={handleSelectColor}
          />
        ) : null;
      case 3:
        return (
          <PasoImagen
            imagenes={cotizacion.imagenes}
            onAdd={handleAddImages}
            onRemove={handleRemoveImage}
          />
        );
      case 4:
        return (
          <PasoTrabajo
            seleccionado={cotizacion.tipoTrabajo}
            onSelect={handleSelectTrabajo}
          />
        );
      case 5:
        return (
          <PasoConfirmacion
            cotizacion={cotizacion}
            precioTotal={getPrecioTotal()}
          />
        );
      case 6:
        return (
          <PasoCotizacionView
            cotizacion={cotizacion}
            precioTotal={getPrecioTotal()}
            onModificar={handleModificar}
            onAceptarEnviar={handleAceptarEnviar}
            onAceptarNuevo={handleAceptarNuevo}
          />
        );
      case 7:
        return <PasoContacto onGuardar={handleGuardarPedido} />;
      default:
        return null;
    }
  };

  const pasoLabels = [
    "Termo",
    "Color",
    "Diseno",
    "Trabajo",
    "Revision",
    "Cotizacion",
    "Contacto",
  ];

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          {Array.from({ length: TOTAL_PASOS }, (_, i) => (
            <div key={i} className="flex items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                  i + 1 <= paso
                    ? "bg-purple-700 text-white"
                    : "bg-gray-200 text-gray-500"
                }`}
              >
                {i + 1}
              </div>
              {i < TOTAL_PASOS - 1 && (
                <div
                  className={`w-6 sm:w-12 h-0.5 ${
                    i + 1 < paso ? "bg-purple-700" : "bg-gray-200"
                  }`}
                />
              )}
            </div>
          ))}
        </div>
        <div className="flex justify-between">
          {pasoLabels.map((label, i) => (
            <span
              key={i}
              className={`text-xs font-medium ${
                i + 1 === paso ? "text-purple-700" : "text-gray-400"
              }`}
            >
              {label}
            </span>
          ))}
        </div>
      </div>

      <div className="mb-8">{renderPaso()}</div>

      {paso < 6 && (
        <div className="flex justify-between">
          <button
            onClick={() => setPaso(Math.max(1, paso - 1))}
            disabled={paso === 1}
            className="px-6 py-3 rounded-xl border-2 border-gray-300 text-gray-700 font-medium hover:border-purple-400 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            Anterior
          </button>
          <button
            onClick={() => setPaso(paso + 1)}
            disabled={!canAdvance()}
            className="px-6 py-3 rounded-xl bg-purple-700 text-white font-medium hover:bg-purple-800 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            {paso === 5 ? "Ver Cotizacion" : "Siguiente"}
          </button>
        </div>
      )}
    </div>
  );
}
