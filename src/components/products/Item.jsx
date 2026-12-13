import { useState } from "react";
import { Link } from "react-router-dom";
import { useCarrito } from "../../context/CarritoContext";
import BotonFavorito from "../BotonFavorito";
import styles from "./Item.module.css";

const Item = ({ id, nombre, precio, imagen, stock }) => {
  const [contador, setContador] = useState(1);
  const { agregarACarrito } = useCarrito();

  const incrementar = () => setContador(contador + 1);
  const decrementar = () => { if (contador > 1) setContador(contador - 1); };

  const obtenerRutaImagen = (path) => {
    if (!path) return "https://placeholder.com";
    if (path.startsWith("http")) return path;
    const conExtension = path.includes(".") ? path : `${path}.jpg`;
    const limpia = conExtension.replace(/^\//, "");
    return `${import.meta.env.BASE_URL}${limpia}`;
  };

  const handleAgregar = () => {
    agregarACarrito({
      producto: { id, nombre, precio, imagen, stock },
      cantidad: contador,
    });
    alert(`Se agregó "${nombre}" al carrito.`);
  };

  return (
    <article className={styles.card}>
      <Link to={`/producto/${id}`} className={styles.imageLink}>
        <img
          src={obtenerRutaImagen(imagen)}
          alt={nombre}
          className={styles.image}
        />
      </Link>

      <Link to={`/producto/${id}`} className={styles.titleLink}>
        <h2 className={styles.title}>{nombre}</h2>
      </Link>
      <p className={styles.price}>AR${precio}</p>

      <div className={styles.actions}>
        <BotonFavorito />

        <div className={styles.counter}>
          <button onClick={decrementar} className={styles.counterBtn}>-</button>
          <span className={styles.countText}>{contador}</span>
          <button onClick={incrementar} className={styles.counterBtn}>+</button>
        </div>
      </div>

      <button
        onClick={handleAgregar}
        style={{ marginTop: "0.75rem", width: "100%", padding: "0.5rem", cursor: "pointer" }}
      >
        Agregar al carrito
      </button>
    </article>
  );
};

export default Item;
