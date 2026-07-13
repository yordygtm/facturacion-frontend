import { useAuth } from '../context/AuthContext';

function Dashboard() {
  const { usuario, logout } = useAuth();

  return (
    <div style={{ padding: '20px' }}>
      <h2>Dashboard</h2>
      <p>Bienvenido, {usuario?.nombre}</p>
      <p>Rol: {usuario?.rol}</p>
      <button onClick={logout}>Cerrar sesión</button>
    </div>
  );
}

export default Dashboard;