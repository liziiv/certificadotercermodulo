function ConvertHandler() {
  
  this.getNum = function(input) {
    let result;
    
    // Extraer la parte numérica del input (todo antes de las letras)
    let numString = input.match(/^[^a-zA-Z]*/);
    
    if (!numString || numString[0] === '') {
      return 1; // Valor predeterminado si no hay número
    }
    
    numString = numString[0];
    
    // Verificar si hay doble fracción (más de un '/')
    let fractionCount = (numString.match(/\//g) || []).length;
    if (fractionCount > 1) {
      return 'invalid number';
    }
    
    // Si hay una fracción
    if (numString.includes('/')) {
      let parts = numString.split('/');
      let numerator = parseFloat(parts[0]);
      let denominator = parseFloat(parts[1]);
      
      // Verificar que ambas partes sean números válidos
      if (isNaN(numerator) || isNaN(denominator) || denominator === 0) {
        return 'invalid number';
      }
      
      result = numerator / denominator;
    } else {
      // Número entero o decimal simple
      result = parseFloat(numString);
      
      if (isNaN(result)) {
        return 'invalid number';
      }
    }
    
    return result;
  };
  
  this.getUnit = function(input) {
    let result;
    
    // Extraer la parte de la unidad del input (letras al final)
    let unitString = input.match(/[a-zA-Z]+$/);
    
    if (!unitString) {
      return 'invalid unit';
    }
    
    result = unitString[0].toLowerCase();
    
    // Validar unidades permitidas
    const validUnits = ['gal', 'l', 'mi', 'km', 'lbs', 'kg'];
    
    if (!validUnits.includes(result)) {
      return 'invalid unit';
    }
    
    // Retornar 'L' en mayúscula para litros, resto en minúscula
    return result === 'l' ? 'L' : result;
  };
  
  this.getReturnUnit = function(initUnit) {
    let result;
    
    const unitMap = {
      'gal': 'L',
      'L': 'gal',
      'mi': 'km',
      'km': 'mi',
      'lbs': 'kg',
      'kg': 'lbs'
    };
    
    result = unitMap[initUnit];
    
    return result;
  };

  this.spellOutUnit = function(unit) {
    let result;
    
    const unitNames = {
      'gal': 'gallons',
      'L': 'liters',
      'mi': 'miles',
      'km': 'kilometers',
      'lbs': 'pounds',
      'kg': 'kilograms'
    };
    
    result = unitNames[unit];
    
    return result;
  };
  
  this.convert = function(initNum, initUnit) {
    const galToL = 3.78541;
    const lbsToKg = 0.453592;
    const miToKm = 1.60934;
    
    let result;
    
    switch(initUnit) {
      case 'gal':
        result = initNum * galToL;
        break;
      case 'L':
        result = initNum / galToL;
        break;
      case 'mi':
        result = initNum * miToKm;
        break;
      case 'km':
        result = initNum / miToKm;
        break;
      case 'lbs':
        result = initNum * lbsToKg;
        break;
      case 'kg':
        result = initNum / lbsToKg;
        break;
      default:
        result = null;
    }
    
    return parseFloat(result.toFixed(5));
  };
  
  this.getString = function(initNum, initUnit, returnNum, returnUnit) {
    return `${initNum} ${this.spellOutUnit(initUnit)} converts to ${returnNum} ${this.spellOutUnit(returnUnit)}`;
  };
  
}

module.exports = ConvertHandler;