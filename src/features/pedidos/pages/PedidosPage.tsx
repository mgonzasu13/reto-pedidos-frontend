import { useEffect, useState } from "react";
import LogoutButton from "../../../shared/ui/LogoutButton";
import { useAuth } from "../../../app/providers/AuthProvider";
import {
  type Pedido,
  type PedidoCreate,
  getPedidos,
  deletePedido,
  updatePedido,
  createPedido,
} from "../../../shared/api/pedidos.api";
import PedidosListPage from "./PedidosListPage";

type EditState = { open: boolean; pedido: Pedido | null };
type CreateState = { open: boolean; pedido: PedidoCreate };

function emptyCreate(): PedidoCreate {
  return {
    numeroPedido: "",
    cliente: "",
    fecha: new Date().toISOString().slice(0, 10), // yyyy-mm-dd
    total: 0,
    estado: "Registrado",
  };
}

export default function PedidosPage() {
  const { role } = useAuth();
  const isAdmin = role === "Admin";

  const [pedidos, setPedidos] = useState<Pedido[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [edit, setEdit] = useState<EditState>({ open: false, pedido: null });
  const [create, setCreate] = useState<CreateState>({ open: false, pedido: emptyCreate() });

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const data = await getPedidos();
      setPedidos(data);
    } catch {
      setError("No se pudieron cargar los pedidos.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function onDelete(id: number) {
    if (!confirm("¿Seguro que deseas eliminar este pedido?")) return;
    try {
      await deletePedido(id);
      setPedidos((prev) => prev.filter((p) => p.id !== id));
    } catch {
      alert("No se pudo eliminar (¿tienes rol Admin y token válido?).");
    }
  }

  function onEdit(p: Pedido) {
    setEdit({ open: true, pedido: { ...p } });
  }

  async function onSaveEdit() {
    if (!edit.pedido) return;

    if (edit.pedido.total <= 0) {
      alert("El total debe ser mayor a 0");
      return;
    }

    try {
      const updated = await updatePedido(edit.pedido);
      setPedidos((prev) => prev.map((x) => (x.id === updated.id ? updated : x)));
      setEdit({ open: false, pedido: null });
    } catch {
      alert("No se pudo actualizar (¿tienes rol Admin?).");
    }
  }

  function onOpenCreate() {
    setCreate({ open: true, pedido: emptyCreate() });
  }

  async function onSaveCreate() {
    const p = create.pedido;

    
    if (!p.numeroPedido.trim()) return alert("Número de pedido es requerido");
    if (!p.cliente.trim()) return alert("Cliente es requerido");
    if (p.total <= 0) return alert("El total debe ser mayor a 0");
    if (!p.fecha) return alert("Fecha es requerida");

    try {
      const payload: PedidoCreate = {
        ...p,
        fecha: new Date(p.fecha).toISOString(),
      };

      const created = await createPedido(payload);

      setPedidos((prev) => [created, ...prev]);

      setCreate({ open: false, pedido: emptyCreate() });
    } catch {
      alert("No se pudo crear (¿NúmeroPedido único? ¿rol Admin?).");
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center">
      <div className="w-full max-w-5xl p-6">
        {/* HEADER */}
        <header className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Gestión de Pedidos</h2>

          <div className="flex gap-3 items-center">
            {isAdmin && (
              <button
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                onClick={onOpenCreate}
              >
                + Nuevo Pedido
              </button>
            )}
            <LogoutButton />
          </div>
        </header>

        {/* CARD */}
        <div className="bg-white rounded-lg shadow p-4">
          {error && (
            <div className="mb-4 rounded bg-red-50 text-red-700 px-3 py-2 text-sm">
              {error}
            </div>
          )}

          <PedidosListPage
            pedidos={pedidos}
            loading={loading}
            isAdmin={isAdmin}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        </div>
      </div>

      {/* MODAL CREATE */}
      {create.open && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center px-4">
          <div className="w-full max-w-lg bg-white rounded-lg shadow p-5">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold">Nuevo Pedido</h3>
              <button
                className="text-gray-500 hover:text-gray-800"
                onClick={() => setCreate({ open: false, pedido: emptyCreate() })}
              >
                ✕
              </button>
            </div>

            <div className="grid gap-3">
              <div>
                <label className="block text-sm text-gray-700">Número</label>
                <input
                  className="mt-1 w-full rounded border px-3 py-2"
                  value={create.pedido.numeroPedido}
                  onChange={(e) =>
                    setCreate((s) => ({ ...s, pedido: { ...s.pedido, numeroPedido: e.target.value } }))
                  }
                  placeholder="PED-001"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-700">Cliente</label>
                <input
                  className="mt-1 w-full rounded border px-3 py-2"
                  value={create.pedido.cliente}
                  onChange={(e) =>
                    setCreate((s) => ({ ...s, pedido: { ...s.pedido, cliente: e.target.value } }))
                  }
                  placeholder="Martin Gonzales"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm text-gray-700">Fecha</label>
                  <input
                    className="mt-1 w-full rounded border px-3 py-2"
                    type="date"
                    value={create.pedido.fecha}
                    onChange={(e) =>
                      setCreate((s) => ({ ...s, pedido: { ...s.pedido, fecha: e.target.value } }))
                    }
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-700">Total</label>
                  <input
                    className="mt-1 w-full rounded border px-3 py-2"
                    type="number"
                    step="0.01"
                    value={create.pedido.total}
                    onChange={(e) =>
                      setCreate((s) => ({ ...s, pedido: { ...s.pedido, total: Number(e.target.value) } }))
                    }
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-700">Estado</label>
                <input
                  className="mt-1 w-full rounded border px-3 py-2"
                  value={create.pedido.estado}
                  onChange={(e) =>
                    setCreate((s) => ({ ...s, pedido: { ...s.pedido, estado: e.target.value } }))
                  }
                />
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-3">
              <button
                className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300"
                onClick={() => setCreate({ open: false, pedido: emptyCreate() })}
              >
                Cancelar
              </button>

              <button
                className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
                onClick={onSaveCreate}
              >
                Crear
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL EDIT */}
      {edit.open && edit.pedido && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center px-4">
          <div className="w-full max-w-lg bg-white rounded-lg shadow p-5">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold">Editar Pedido</h3>
              <button
                className="text-gray-500 hover:text-gray-800"
                onClick={() => setEdit({ open: false, pedido: null })}
              >
                ✕
              </button>
            </div>

            <div className="grid gap-3">
              <div>
                <label className="block text-sm text-gray-700">Número</label>
                <input
                  className="mt-1 w-full rounded border px-3 py-2"
                  value={edit.pedido.numeroPedido}
                  onChange={(e) =>
                    setEdit((s) => ({
                      ...s,
                      pedido: s.pedido ? { ...s.pedido, numeroPedido: e.target.value } : s.pedido,
                    }))
                  }
                />
              </div>

              <div>
                <label className="block text-sm text-gray-700">Cliente</label>
                <input
                  className="mt-1 w-full rounded border px-3 py-2"
                  value={edit.pedido.cliente}
                  onChange={(e) =>
                    setEdit((s) => ({
                      ...s,
                      pedido: s.pedido ? { ...s.pedido, cliente: e.target.value } : s.pedido,
                    }))
                  }
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm text-gray-700">Fecha</label>
                  <input
                    className="mt-1 w-full rounded border px-3 py-2"
                    type="date"
                    value={edit.pedido.fecha.slice(0, 10)}
                    onChange={(e) =>
                      setEdit((s) => ({
                        ...s,
                        pedido: s.pedido ? { ...s.pedido, fecha: e.target.value } : s.pedido,
                      }))
                    }
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-700">Total</label>
                  <input
                    className="mt-1 w-full rounded border px-3 py-2"
                    type="number"
                    step="0.01"
                    value={edit.pedido.total}
                    onChange={(e) =>
                      setEdit((s) => ({
                        ...s,
                        pedido: s.pedido ? { ...s.pedido, total: Number(e.target.value) } : s.pedido,
                      }))
                    }
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-700">Estado</label>
                <input
                  className="mt-1 w-full rounded border px-3 py-2"
                  value={edit.pedido.estado}
                  onChange={(e) =>
                    setEdit((s) => ({
                      ...s,
                      pedido: s.pedido ? { ...s.pedido, estado: e.target.value } : s.pedido,
                    }))
                  }
                />
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-3">
              <button
                className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300"
                onClick={() => setEdit({ open: false, pedido: null })}
              >
                Cancelar
              </button>
              <button
                className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
                onClick={onSaveEdit}
              >
                Guardar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
