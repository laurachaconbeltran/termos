"use client";

import { Pedido } from "@/types";

interface Props {
  pedidos: Pedido[];
  onEliminar: (id: string) => void;
}

export default function TablaPedidos({ pedidos, onEliminar }: Props) {
  if (pedidos.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-5xl mb-4">📋</div>
        <h3 className="text-lg font-semibold text-gray-700">
          No hay pedidos aun
        </h3>
        <p className="text-gray-500 mt-1">
          Los pedidos apareceran aqui cuando los clientes los envien
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">
          Total de pedidos: {pedidos.length}
        </h3>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-purple-50 border-b border-gray-200">
                <th className="text-left px-4 py-3 font-semibold text-gray-700">#</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-700">Cliente</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-700">Contacto</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-700">Termo</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-700">Color</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-700">Diseno</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-700">Trabajo</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-700">Total</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-700">Entrega</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-700">Pedido</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-700">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {pedidos.map((pedido, index) => (
                <tr
                  key={pedido.id}
                  className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                >
                  <td className="px-4 py-3 text-gray-500">{index + 1}</td>
                  <td className="px-4 py-3 font-medium text-gray-900">
                    {pedido.cliente.nombre}
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-gray-700">{pedido.cliente.telefono}</div>
                    <div className="text-gray-500 text-xs">{pedido.cliente.email}</div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-gray-900 font-medium">{pedido.termo.nombre}</div>
                    <div className="text-gray-500 text-xs">{pedido.termo.capacidad}</div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-4 h-4 rounded-full border border-gray-300"
                        style={{ backgroundColor: pedido.colorSeleccionado.hex }}
                      />
                      <span className="text-gray-700">{pedido.colorSeleccionado.nombre}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      {pedido.imagenes.slice(0, 3).map((img, i) => (
                        <img
                          key={i}
                          src={img}
                          alt={`Diseno ${i + 1}`}
                          className="w-10 h-10 object-contain bg-gray-50 rounded border border-gray-200"
                        />
                      ))}
                      {pedido.imagenes.length > 3 && (
                        <span className="w-10 h-10 flex items-center justify-center bg-gray-100 rounded text-xs text-gray-500">
                          +{pedido.imagenes.length - 3}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                        pedido.tipoTrabajo === "laser"
                          ? "bg-amber-100 text-amber-800"
                          : "bg-blue-100 text-blue-800"
                      }`}
                    >
                      {pedido.tipoTrabajo === "laser" ? "Laser" : "Sticker"}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-semibold text-purple-700">
                    ${pedido.precioTotal}
                  </td>
                  <td className="px-4 py-3 text-gray-700">
                    {new Date(pedido.cliente.fechaEntrega).toLocaleDateString("es-MX")}
                  </td>
                  <td className="px-4 py-3 text-gray-500 text-xs">
                    {new Date(pedido.fechaPedido).toLocaleDateString("es-MX")}
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => onEliminar(pedido.id)}
                      className="text-red-500 hover:text-red-700 text-xs font-medium transition-colors"
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
