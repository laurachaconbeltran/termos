export interface Termo {
  id: string;
  nombre: string;
  capacidad: string;
  precioBase: number;
  colores: ColorTermo[];
}

export interface ColorTermo {
  nombre: string;
  hex: string;
}

export type TipoTrabajo = "sticker" | "laser";

export interface Pedido {
  id: string;
  termo: Termo;
  colorSeleccionado: ColorTermo;
  imagenes: string[];
  tipoTrabajo: TipoTrabajo;
  precioTotal: number;
  cliente: DatosCliente;
  fechaPedido: string;
}

export interface DatosCliente {
  nombre: string;
  telefono: string;
  email: string;
  fechaEntrega: string;
  notas: string;
}

export interface PasoCotizacion {
  termo: Termo | null;
  colorSeleccionado: ColorTermo | null;
  imagenes: string[];
  tipoTrabajo: TipoTrabajo | null;
}
