import React from "react";
import styles from "./Header.module.css";

export default function Header({ onLogoClick }) {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        {/* LOGO */}
        <button className={styles.logo} onClick={onLogoClick}>
          portal <strong>inmobiliario</strong>
        </button>

        {/* NAV */}
        <nav className={styles.nav}>
          <a href="#" onClick={(e) => e.preventDefault()}>Home</a>
          <a href="#" onClick={(e) => e.preventDefault()}>Busca tu propiedad</a>
          <a href="#" onClick={(e) => e.preventDefault()}>Casas</a>
          <a href="#" onClick={(e) => e.preventDefault()}>Departamentos</a>
          <a href="#" onClick={(e) => e.preventDefault()}>Blog</a>
          <a href="#" onClick={(e) => e.preventDefault()}>Contacto</a>
        </nav>

        {/* CTA */}
        <div className={styles.actions}>
          <a className={styles.cta} href="#" onClick={(e) => e.preventDefault()}>
            Publicar
          </a>
        </div>
      </div>
    </header>
  );
}
