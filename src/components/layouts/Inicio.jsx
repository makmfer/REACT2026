import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Inicio.module.css';

const baseUrl = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

const Inicio = () => {
  return (
    <div className={styles.inicioWrapper}>
      {/* Sección Hero / Portada Principal */}
      <section className={styles.heroSection}>
        <img
          src={`${baseUrl}img/portada.avif`}
          alt="Portada Gala & Glamour"
          className={styles.portadaImg}
        />

        <div className={styles.heroOverlay}>
          <h1 className={styles.heroTitle}>Encuentra el vestido de tus sueños</h1>
          <p className={styles.heroSubtitle}>
            Moda exclusiva, vestidos de alta costura y diseño sofisticado pensados para tus momentos inolvidables.
          </p>
          <Link to="/productos" className={styles.ctaButton}>
            Ver Colección
          </Link>
        </div>
      </section>

      {/* Sección de Beneficios / Servicios */}
      <section className={styles.featuresGrid}>
        <div className={styles.featureCard}>
          <span className={styles.featureIcon}>✨</span>
          <h3 className={styles.featureTitle}>Diseño Exclusivo</h3>
          <p className={styles.featureText}>
            Confección con materiales seleccionados y acabados de alta costura.
          </p>
        </div>

        <div className={styles.featureCard}>
          <span className={styles.featureIcon}>🚚</span>
          <h3 className={styles.featureTitle}>Envíos a todo el país</h3>
          <p className={styles.featureText}>
            Llegamos a cada rincón con embalaje protegido para tus prendas.
          </p>
        </div>

        <div className={styles.featureCard}>
          <span className={styles.featureIcon}>💳</span>
          <h3 className={styles.featureTitle}>Atención Personalizada</h3>
          <p className={styles.featureText}>
            Asesoramiento de imagen a tu medida para elegir tu look ideal.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Inicio;