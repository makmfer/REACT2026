import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../firebase/config";
import { useCarrito } from "../../context/CarritoContext";
import styles from "./DetalleProducto.module.css";

const DetalleProducto = () => {
  const { id } = useParams();
  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const { agregarACarrito } = useCarrito();

  useEffect(() => {
    const obtenerProducto = async () => {
      try {
        const docRef = doc(db, "productos", id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setProducto({ id: docSnap.id, ...docSnap.data() });
        } else {
          setError("Producto no encontrado");
        }
      } catch (err) {
        console.error("Error al obtener detalle:", err);
        setError("No se pudieron cargar los datos del producto");
      } finally {
        setCargando(false);
      }
    };

    obtenerProducto();
  }, [id]);

  if (cargando) return <div className={styles.statusMessage}>Cargando detalle...</div>;

  if (error || !producto) {
    return (
      <div className={styles.statusMessage}>
        <h2>{error || "Producto no encontrado"}</h2>
        <Link to="/productos">Volver a la colección</Link>
      </div>
    );
  }

  const obtenerRutaImagen = (path) => {
    if (!path) return "https://placeholder.com";
    if (path.startsWith("http")) return path;
    const conExt = path.includes(".") ? path : `${path}.jpg`;
    return `${import.meta.env.BASE_URL}${conExt.replace(/^\//, "")}`;
  };

  return (
    <div className={styles.container}>
      <Link to="/productos" className={styles.backLink}>← Volver a productos</Link>

      <div className={styles.detailCard}>
        <img
          src={obtenerRutaImagen(producto.imagen)}
          alt={producto.nombre}
          className={styles.image}
        />
        <div className={styles.info}>
          <h2>{producto.nombre}</h2>
          <p className={styles.price}>AR${producto.precio}</p>
          <p className={styles.stock}>Stock disponible: {producto.stock} unidades</p>
          {producto.descripcion && <p>{producto.descripcion}</p>}

          <button
            onClick={() => {
              agregarACarrito({ producto, cantidad: 1 });
              alert(`Se agregó "${producto.nombre}" al carrito.`);
            }}
            style={{ marginTop: "1rem", padding: "0.6rem 1.2rem", cursor: "pointer" }}
          >
            Agregar al carrito
          </button>
        </div>
      </div>
    </div>
  );
};

export default DetalleProducto;
