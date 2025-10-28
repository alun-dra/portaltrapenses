import React from "react";
import styles from "./PropertyCard.module.css";
import { toCLP } from "../data/properties";

export default function PropertyCard({ p, isFav, onFav, onOpen }) {
  return (
    <article className={styles.card} onClick={onOpen} role="button" tabIndex={0} onKeyDown={(e)=>e.key==='Enter' && onOpen()}>
      <div className={styles.img} style={{ backgroundImage: `url(${p.image})` }}>
        <button className={`${styles.fav} ${isFav ? styles.on : ""}`}
          onClick={(e)=>{ e.stopPropagation(); onFav(); }} aria-label="Favorito">❤</button>
      </div>
      <div className={styles.body}>
        <h3 title={p.title}>{p.title}</h3>
        <p className={styles.price}>{toCLP(p.price)}</p>
        <p className={styles.meta}>{p.type} • {p.bedrooms}D/{p.bathrooms}B • {p.area} m²</p>
        <p className={styles.loc}>{p.location}</p>
      </div>
    </article>
  );
}
