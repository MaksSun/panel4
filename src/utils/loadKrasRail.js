// src/utils/loadKrasRail.js
const RAIL_URL = "/data/railways.json";

export async function loadKrasRail() {
  console.log("[loadKrasRail] fetching", RAIL_URL);
  const geo = await (await fetch(RAIL_URL)).json();

  if (!geo.features) {
    console.error("railways.json пуст или некорректен");
    return [];
  }

  let segments = [];

  geo.features.forEach(f => {
    const geom = f.geometry;
    if (!geom) return;

    if (geom.type === "LineString") {
      segments.push(
        geom.coordinates.map(([lon, lat]) => [lat, lon])
      );
    }
    else if (geom.type === "MultiLineString") {
      geom.coordinates.forEach(line => {
        segments.push(
          line.map(([lon, lat]) => [lat, lon])
        );
      });
    }
  });

  console.log(`[loadKrasRail] всего сегментов: ${segments.length}`);
  return segments;
}
