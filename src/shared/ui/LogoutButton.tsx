import { useAuth } from "../../app/providers/AuthProvider";

export default function LogoutButton() {
  const { logout } = useAuth();

  return (
    <button
      onClick={logout}
      style={{
        padding: "6px 12px",
        cursor: "pointer",
      }}
    >
      Cerrar sesión
    </button>
  );
}
