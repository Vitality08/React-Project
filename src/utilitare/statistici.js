export function statistici(...valori) {
  if (valori.length === 0) {
    return { minim: 0, maxim: 0, medie: 0, total: 0 };
  }
  const minim = Math.min(...valori);
  const maxim = Math.max(...valori);
  const total = valori.reduce((suma, val) => suma + val, 0);
  const medieBruta = total / valori.length;
  const medie = Number(medieBruta.toFixed(2));

  return { minim, maxim, medie, total };
}

export function top2(lista, camp) {
  const copie = [...lista].sort((a, b) => a[camp] - b[camp]);
  return copie.slice(0, 2);
}