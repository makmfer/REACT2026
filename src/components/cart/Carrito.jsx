import React from 'react';
import styles from './Carrito.module.css';

const Carrito = ({ items, onSumar, onRestar, onEliminar, onVaciar }) => {
  const total = items.reduce((acc, item) => acc + item.precio * item.cantidad, 0);

  const obtenerRutaImagen = (path) => {
    if (!path) return '';
    const conExt = path.includes('.') ? path : `${path}.jpg`;
    return `${import.meta.env.BASE_URL}${conExt.replace(/^\//, '')}`;
  };

  if (items.length === 0) {
    return (
      <div className={styles.container}>
        <h1 className={styles.title}>Mi Carrito</h1>
        <p className={styles.emptyCart}>El carrito está vacío.</p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Mi Carrito</h1>

      <div className={styles.cartList}>
        {items.map((prod) => (
          <div key={prod.id} className={styles.cartItem}>
            <div className={styles.itemInfo}>
              <img 
                src={obtenerRutaImagen(prod.imagen)} 
                alt={prod.nombre} 
                className={styles.itemImage}
              />
              <div className={styles.itemDetails}>
                <h3 className={styles.itemName}>{prod.nombre}</h3>
                <p className={styles.itemPrice}>AR${prod.precio}</p>
              </div>
            </div>

            <div className={styles.controls}>
              <div className={styles.counter}>
                <button 
                  onClick={() => onRestar(prod.id)} 
                  className={styles.counterBtn}
                >
                  -
                </button>
                <span className={styles.countText}>{prod.cantidad}</span>
                <button 
                  onClick={() => onSumar(prod.id)} 
                  className={styles.counterBtn}
                >
                  +
                </button>
              </div>

              <button 
                onClick={() => onEliminar(prod.id)} 
                className={styles.deleteBtn}
                title="Eliminar producto"
              >
                🗑️
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.summary}>
        <p className={styles.totalText}>Total: AR${total}</p>
        <button className={styles.checkoutBtn}>Finalizar Compra</button>
      </div>
    </div>
  );
};

export default Carrito;