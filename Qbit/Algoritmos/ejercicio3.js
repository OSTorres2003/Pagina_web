function valor(transacciones) {
  let resultado = [];

  for (let i = 0; i < transacciones.length; i++) {
    let transaccion = transacciones[i];
    let usuarioId = transaccion.usuarioId;
    let monto = transaccion.monto;

    let encontrado = false;
    for (let j = 0; j < resultado.length; j++) {
      if (resultado[j].usuarioId === usuarioId) {
        resultado[j].total += monto; 
        encontrado = true;
        break;
      }
    }

    if (!encontrado) {
      resultado.push({ usuarioId: usuarioId, total: monto });
    }
  }

  resultado.sort(function(a, b) {
    return b.total - a.total;
  });

  return resultado;
}

let transaccion = [
  { usuarioId: 1, monto: 250 },
  { usuarioId: 2, monto: 580 },
  { usuarioId: 3, monto: 730 }

];

console.log(valor(transaccion));
