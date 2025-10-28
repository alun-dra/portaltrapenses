import React from "react";
import styles from "./Filters.module.css";
import { TYPES, LOCATIONS, toCLP } from "../data/properties";

export default function Filters({
  query, setQuery,
  type, setType,
  location, setLocation,
  price, setPrice,
  beds, setBeds,
  sort, setSort,
  onReset
}) {
  return (
    <section className={styles.wrap}>
      <div className={styles.row}>
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar por título, comuna, etc." />
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="">Tipo</option>
          {TYPES.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
        <input list="locs" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Ubicación (ej: Ñuñoa)" />
        <datalist id="locs">{LOCATIONS.map(l => <option key={l} value={l} />)}</datalist>
        <select value={beds} onChange={(e) => setBeds(Number(e.target.value))}>
          <option value={0}>Dormitorios</option>
          <option value={1}>1+</option>
          <option value={2}>2+</option>
          <option value={3}>3+</option>
          <option value={4}>4+</option>
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="recientes">Recientes</option>
          <option value="precio_asc">Precio ↑</option>
          <option value="precio_desc">Precio ↓</option>
          <option value="m2_desc">Superficie ↓</option>
        </select>
        <button className={styles.ghost} onClick={onReset}>Limpiar</button>
      </div>

      <div className={styles.range}>
        <label>Precio: {toCLP(price[0])} - {toCLP(price[1])}</label>
        <div className={styles.rangeInputs}>
          <input type="number" value={price[0]} onChange={(e)=> setPrice([+e.target.value || 0, price[1]])} min={0} step={1000000}/>
          <input type="number" value={price[1]} onChange={(e)=> setPrice([price[0], +e.target.value || 0])} min={0} step={1000000}/>
        </div>
      </div>
    </section>
  );
}
