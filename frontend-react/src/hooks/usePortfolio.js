import { useState, useEffect } from "react";
import { profile as fallbackProfile } from "../data/profile";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
const FALLBACK = { profile: fallbackProfile, site: {} };

export function usePortfolio() {
  const [data, setData] = useState(null); // null means "still loading"

  useEffect(() => {
    let ignore = false; // don't update if this effect was cancelled

    async function load() {
      try {
        const res = await fetch(`${API_BASE}/portfolio`, { cache: "no-store" });
        if (!res.ok) throw new Error(`API responded ${res.status}`);
        const live = await res.json();
        if (!live.profile?.name) throw new Error("Database looks empty");
        if (!ignore) setData(live);
      } catch (err) {
        console.warn("Using fallback data:", err.message);
        if (!ignore) setData(FALLBACK);
      }
    }

    load();
    return () => { ignore = true; };
  }, []); // [] = run when the component first appears

  return data;
}