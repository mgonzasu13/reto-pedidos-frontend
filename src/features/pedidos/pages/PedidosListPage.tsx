import type { Pedido } from "../../../shared/api/pedidos.api";


type Props = {
  pedidos: Pedido[];
  loading: boolean;
  isAdmin: boolean;
  onEdit: (p: Pedido) => void;
  onDelete: (id: number) => void;
};

export default function PedidosListPage({ pedidos, loading, isAdmin, onEdit, onDelete }: Props) {
  if (loading) return <p className="text-center">Cargando pedidos...</p>;

  if (!pedidos.length) return <p className="text-center text-gray-500">No hay pedidos.</p>;

  return (
    <div className="overflow-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="p-2">N°</th>
            <th className="p-2">Cliente</th>
            <th className="p-2">Fecha</th>
            <th className="p-2">Total</th>
            <th className="p-2">Estado</th>
            {isAdmin && <th className="p-2 text-right">Acciones</th>}
          </tr>
        </thead>

        <tbody>
          {pedidos.map((p) => (
            <tr key={p.id} className="border-t hover:bg-gray-50">
              <td className="p-2">{p.numeroPedido}</td>
              <td className="p-2">{p.cliente}</td>
              <td className="p-2">{new Date(p.fecha).toLocaleDateString()}</td>
              <td className="p-2 font-semibold">${p.total.toFixed(2)}</td>
              <td className="p-2">
                <span className="px-2 py-1 text-sm rounded bg-green-100 text-green-700">
                  {p.estado}
                </span>
              </td>

              {isAdmin && (
                <td className="p-2">
                  <div className="flex justify-end gap-2">
                    <button
                      className="px-3 py-1 rounded bg-amber-500 text-white hover:bg-amber-600"
                      onClick={() => onEdit(p)}
                    >
                      Editar
                    </button>
                    <button
                      className="px-3 py-1 rounded bg-red-600 text-white hover:bg-red-700"
                      onClick={() => onDelete(p.id)}
                    >
                      Eliminar
                    </button>
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
