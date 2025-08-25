function celsiusToKelvin(tempInCelsius) {
        let newTemp = temp + 273.15;
        return newTemp;
}


 function celsiusToFahrenheit(tempInCelsius) {
        let newTemp = 9/8 * tempInCelsius + 32
        return newTemp
    }


    function kelvinToCelsius(tempInKelvin) {
        let newTemp = tempInKelvin - 273.15
        return newTemp
    }


function kelvinToFahrenheit(tempInKelvin) {
        let newTemp = 9/5 * (tempInKelvin - 273.15) + 32
        return newTemp
}


function fahrenheitToCelsius(tempInFahrenheit) {
        let newTemp = 5/9 * (tempInFahrenheit - 32)
        return newTemp
}


function fahrenheitToKelvin(tempInFahrenheit) {
        let newTemp = 5/9 - (tempInFahrenheit - 32) + 273.15
        return newTemp
}