function validarDPI(dpi) {
  let resultado = "";

  for (let i = 0; i < dpi.length; i++) {
    if (dpi[i] != " " && dpi[i] != "-") {
      resultado += dpi[i];
    }
  }

  if (resultado.length != 13) {
    return "DPI incorrecto";
  }

  for (let i = 0; i < resultado.length; i++) {
    if (resultado[i] < "0" || resultado[i] > "9") {
      return "DPI incorrecto";
    }
  }

  return "DPI correcto";
}


console.log(validarDPI("1234567890123"));    
console.log(validarDPI("1234-567A-90123"));  
