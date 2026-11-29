function analizujSkladINCI(inciText, bazaKategorii, regulyRegex) {
  if (!regulyRegex) {
    regulyRegex = [];
  }

  function normalizuj(nazwa) {
    if (typeof nazwa !== 'string') return '';
    return nazwa
      .toLowerCase()
      .replace(/^\+\/-\s*/, '')
      .replace(/\s*\(.*?\)\s*/g, '')
      .replace(/\.$/, '')
      .replace(/^\s+|\s+$/g, '');
  }

  var mapaSkladnikow = {};
  var tymczasoweGrupy = {};

  if (bazaKategorii && typeof bazaKategorii === 'object') {
    for (var kategoria in bazaKategorii) {
      if (!Object.prototype.hasOwnProperty.call(bazaKategorii, kategoria)) continue;
      if (kategoria === 'nieznalezione') continue;

      tymczasoweGrupy[kategoria] = [];
      var lista = bazaKategorii[kategoria];

      if (lista && typeof lista.length === 'number') {
        for (var i = 0; i < lista.length; i++) {
          var znormalizowany = normalizuj(lista[i]);
          if (znormalizowany) {
            mapaSkladnikow[znormalizowany] = kategoria;
          }
        }
      }
    }
  }

  if (regulyRegex && typeof regulyRegex.length === 'number') {
    for (var r = 0; r < regulyRegex.length; r++) {
      var regula = regulyRegex[r];
      if (regula && regula.kategoria && regula.kategoria !== 'nieznalezione' && !tymczasoweGrupy[regula.kategoria]) {
        tymczasoweGrupy[regula.kategoria] = [];
      }
    }
  }

  tymczasoweGrupy.nieznalezione = [];

  if (typeof inciText === 'string' && inciText.replace(/^\s+|\s+$/g, '').length > 0) {
    var surowaLista = inciText.split(/,(?![^(]*\))/);

    for (var s = 0; s < surowaLista.length; s++) {
      var oryginalnySkladnik = surowaLista[s].replace(/^\s+|\s+$/g, '');
      if (!oryginalnySkladnik) continue;

      var czystySkladnik = normalizuj(oryginalnySkladnik);

      if (Object.prototype.hasOwnProperty.call(mapaSkladnikow, czystySkladnik)) {
        var znalezionaKategoria = mapaSkladnikow[czystySkladnik];
        tymczasoweGrupy[znalezionaKategoria].push(oryginalnySkladnik);
        continue;
      }

      var dopasowanoRegex = false;
      if (regulyRegex && typeof regulyRegex.length === 'number') {
        for (var j = 0; j < regulyRegex.length; j++) {
          var reg = regulyRegex[j];
          if (reg && reg.wzorzec && typeof reg.wzorzec.test === 'function' && reg.wzorzec.test(czystySkladnik)) {
            tymczasoweGrupy[reg.kategoria].push(oryginalnySkladnik);
            dopasowanoRegex = true;
            break;
          }
        }
      }

      if (!dopasowanoRegex) {
        tymczasoweGrupy.nieznalezione.push(oryginalnySkladnik);
      }
    }
  }

  var wynikStringi = {};
  for (var klucz in tymczasoweGrupy) {
    if (Object.prototype.hasOwnProperty.call(tymczasoweGrupy, klucz)) {
      wynikStringi[klucz] = tymczasoweGrupy[klucz].join(', ');
    }
  }

  return wynikStringi;
}

