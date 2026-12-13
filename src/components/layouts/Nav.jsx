import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCarrito } from '../../context/CarritoContext';
import styles from './Nav.module.css';

const Nav = () => {
  const { user, logout } = useAuth();
  const { itemsEnCarrito } = useCarrito();

  return (
    <nav className={styles.navContainer}>
      <ul className={styles.navList}>
        <li>
          <Link to="/" className={styles.navLink}>Inicio</Link>
        </li>
        <li>
          <Link to="/productos" className={styles.navLink}>Productos</Link>
        </li>
        <li>
          <Link to="/contacto" className={styles.navLink}>Contacto</Link>
        </li>
        <li>
          <Link to="/carrito" className={styles.navLink}>
            Carrito ({itemsEnCarrito()})
          </Link>
        </li>

        {user?.rol === 'admin' && (
          <li>
            <Link to="/panel" className={styles.navLink}>Panel Admin</Link>
          </li>
        )}

        {user ? (
          <li>
            <button onClick={logout} className={styles.navLink} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
              Salir
            </button>
          </li>
        ) : (
          <li>
            <Link to="/login" className={styles.navLink}>Ingresar</Link>
          </li>
        )}
      </ul>
    </nav>
  );
};

export default Nav;
