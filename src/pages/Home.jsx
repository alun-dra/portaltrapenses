import React, { useEffect, useMemo, useState } from "react";
import Filters from "../components/Filters";
import PropertyCard from "../components/PropertyCard";
import { PROPERTIES } from "../data/properties";
import styles from "./Home.module.css";

function useFavorites() {
  const [favs, setFavs] = useState(() => {
    try {
      const raw = localStorage.getItem("favs");
      return raw ? new Set(JSON.parse(raw)) : new Set();
    } catch { return new Set(); }
  });
  useEffect(()=> localStorage.setItem("favs", JSON.stringify([...favs])), [favs]);
  const toggle = (id) => setFavs(prev => {
    const n = new Set(prev);
    n.has(id) ? n.delete(id) : n.add(id);
    return n;
  });
  return { favs, toggle };
}

export default function Home() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("");
  const [location, setLocation] = useState("");
  const [price, setPrice] = useState([0, 800_000_000]);
  const [beds, setBeds] = useState(0);
  const [sort, setSort] = useState("recientes");

  const { favs, toggle } = useFavorites();

  const filtered = useMemo(() => {
    let list = PROPERTIES.filter((p) => {
      const q = query.trim().toLowerCase();
      const inText = !q || `${p.title} ${p.location} ${p.description}`.toLowerCase().includes(q);
      const t = !type || p.type === type;
      const l = !location || p.location.toLowerCase().includes(location.toLowerCase());
      const priceOk = p.price >= price[0] && p.price <= price[1];
      const bedsOk = beds === 0 || p.bedrooms >= beds;
      return inText && t && l && priceOk && bedsOk;
    });
    switch (sort) {
      case "precio_asc": list.sort((a,b)=> a.price - b.price); break;
      case "precio_desc": list.sort((a,b)=> b.price - a.price); break;
      case "m2_desc": list.sort((a,b)=> b.area - a.area); break;
      default: list.sort((a,b)=> b.id - a.id);
    }
    return list;
  }, [query, type, location, price, beds, sort]);

  const reset = () => { setQuery(""); setType(""); setLocation(""); setPrice([0,800_000_000]); setBeds(0); setSort("recientes"); };

  return (
    <section>
      <h1 className={styles.title}>Catálogo</h1>
      <p className={styles.subtitle}>Aquí irá la grilla de propiedades, filtros y ordenamiento.</p>

      <div className={styles.filtersBox}>
        <Filters
          query={query} setQuery={setQuery}
          type={type} setType={setType}
          location={location} setLocation={setLocation}
          price={price} setPrice={setPrice}
          beds={beds} setBeds={setBeds}
          sort={sort} setSort={setSort}
          onReset={reset}
        />
      </div>

      <p className={styles.count}>{filtered.length} resultados</p>

      <div className={styles.grid}>
        {filtered.map((p) => (
          <PropertyCard
            key={p.id}
            p={p}
            isFav={favs.has(p.id)}
            onFav={() => toggle(p.id)}
            onOpen={() => {}}
          />
        ))}
      </div>
    </section>
  );
}
