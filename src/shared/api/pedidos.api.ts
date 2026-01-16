import { http } from "./http";

export type Pedido = {
  id: number;
  numeroPedido: string;
  cliente: string;
  fecha: string;   // ISO string
  total: number;
  estado: string;
};

export type PedidoCreate = Omit<Pedido, "id">;
export type PedidoUpdate = Pedido;

export async function getPedidos(): Promise<Pedido[]> {
  const { data } = await http.get<Pedido[]>("/api/pedidos");
  return data;
}

export async function deletePedido(id: number): Promise<void> {
  await http.delete(`/api/pedidos/${id}`);
}

export async function updatePedido(pedido: PedidoUpdate): Promise<Pedido> {
  const { data } = await http.put<Pedido>(`/api/pedidos/${pedido.id}`, pedido);
  return data;
}

export async function createPedido(pedido: PedidoCreate): Promise<Pedido> {
  const { data } = await http.post<Pedido>("/api/pedidos", pedido);
  return data;
}

