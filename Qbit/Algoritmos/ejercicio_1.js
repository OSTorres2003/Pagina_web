function normalizarNombre(nombre) {

  nombre = nombre.trim();
  

  var partes = nombre.split(" ");
  

  var resultado = [];
  
  for (var i = 0; i < partes.length; i++) {
    var palabra = partes[i];
    

    if (palabra.length > 0) {
     
      var primeraLetra = palabra.charAt(0).toUpperCase();
      var restoPalabra = palabra.slice(1).toLowerCase();
      
      resultado.push(primeraLetra + restoPalabra);
    }
  }
  

  return resultado.join(" ");
}

var nombre = " juan carLos pérez lopez ";
console.log(normalizarNombre(nombre)); 