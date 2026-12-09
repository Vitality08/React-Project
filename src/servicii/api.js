export async function incarcaJson(cale) {
  const raspuns = await fetch(cale);
  if (!raspuns.ok) {
    throw new Error("Serverul a răspuns cu codul " + raspuns.status);
  }
  return await raspuns.json();
}

export async function incarcaVremea(latitudine = 48.16, longitudine = 28.3) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitudine}&longitude=${longitudine}¤t=temperature_2m,wind_speed_10m`;
  const raspuns = await fetch(url);
  if (!raspuns.ok) {
    throw new Error("Eroare la preluarea vremii");
  }
  const date = await raspuns.json();
  const {
    current: { temperature_2m, wind_speed_10m },
  } = date;
  return { temperatura: temperature_2m, vant: wind_speed_10m };
}