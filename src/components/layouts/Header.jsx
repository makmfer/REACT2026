import Nav from "./Nav";
import { Link, useNavigate } from "react-router-dom";
import { useSearch } from "../../context/SearchContext";
import styles from "./Header.module.css";

const Header = () => {
  const { busqueda, setBusqueda } = useSearch();
  const navigate = useNavigate();

  const manejarBusqueda = (e) => {
    setBusqueda(e.target.value);
    navigate("/productos");
  };

  return (
    <div className={styles.headerWrapper}>
      <header className={styles.headerContainer}>
        <div className={styles.brandSection}>
          <Link to="/" className={styles.brandLogo}>
            Gala & Glamour
          </Link>
        </div>

        <input
          type="text"
          placeholder="Buscar productos..."
          value={busqueda}
          onChange={manejarBusqueda}
          style={{ padding: "0.4rem 0.8rem", borderRadius: "6px", border: "1px solid #ccc" }}
        />

        <div className={styles.centerSection}>
          <Nav />
        </div>
      </header>
    </div>
  );
};

export default Header;
