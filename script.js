const convertButton = document.querySelector('.convert-button');
const currencySelect = document.querySelector('.currency-select');

function convertValues() {
    const inputCurrencyValue = document.querySelector('.input-currency').value;
    const currencyValueToConvert = document.querySelector('.currency-value-to-converty');
    const currencyValueConverted = document.querySelector('.currency-value');

    const dolarToday = 5.2;
    const euroToday = 4.9;
    const libraToday = 6.1;
    const bitcoinToday = 250000;

    currencyValueToConvert.innerHTML = new Intl.NumberFormat('pt-BR', {
        style: "currency",
        currency: "BRL"
    }).format(inputCurrencyValue); // valor imputado em Reais
    

    if (currencySelect.value == "dolar") {
        // Removi a chave { que estava sobrando aqui na linha 20
        currencyValueConverted.innerHTML = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(inputCurrencyValue / dolarToday);
    }
    if(currencySelect.value == "euro") {
        currencyValueConverted.innerHTML = new Intl.NumberFormat('de-DE', {
        style: "currency",
        currency: "EUR"
    }).format(inputCurrencyValue / euroToday); // valor de Euro
    }
    if(currencySelect.value == "libra") {
        currencyValueConverted.innerHTML = new Intl.NumberFormat('en-GB', {
        style: "currency",
        currency: "GBP"
    }).format(inputCurrencyValue / libraToday); // valor de Libra
    }
    if(currencySelect.value == "bitcoin") {
        currencyValueConverted.innerHTML = new Intl.NumberFormat('en-US', {
        style: "currency",
        currency: "BTC"
    }).format(inputCurrencyValue / bitcoinToday); // valor de Bitcoin
    }
}

currencySelect.addEventListener("change", changeCurrency);
convertButton.addEventListener("click", convertValues);

function changeCurrency() {
    const currencyName = document.getElementById('currency-name');
    const currencyImage = document.querySelector('.currency-img');

    if (currencySelect.value == "dolar") {
        currencyName.innerHTML = "Dolar";
        currencyImage.src = "./assets/USA.png";
    }
    if (currencySelect.value == "euro") {   
        currencyName.innerHTML = "Euro";
        currencyImage.src = "./assets/Euro.png";
    }
    if (currencySelect.value == "libra") {
        currencyName.innerHTML = "Libra";
        currencyImage.src = "./assets/Libra.png";
    }
    if (currencySelect.value == "bitcoin") {
        currencyName.innerHTML = "Bitcoin";
        currencyImage.src = "./assets/Bitcoin2.png";
    }

    convertValues();
}