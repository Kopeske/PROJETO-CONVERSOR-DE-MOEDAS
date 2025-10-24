//COTAÇÕES DE MOEDA DO DIA
const USD = 5.40
const EUR = 6.27
const GBP = 7.22

//OBTENDO OS ELEMENTOS
const form = document.querySelector("form")
const amount = document.getElementById("amount")
const currency = document.getElementById("currency")
const footer = document.querySelector("main footer")
const result = document.getElementById("result")
const description = document.getElementById("description")

//MANIPULAR O INPUT AMOUNT PARA RECEBER SÓ NÚMERO
amount.addEventListener("input", () => {
  // console.log(amount.value)
  const hasCharactersregex = /\D+/g //esse regex ele pega tudo que não for número

  //ele troca tudo que não for numero para espaço vazio
  amount.value = amount.value.replace(hasCharactersregex, "")
  console.log(amount.value)
})

//CAPTURA DO EVENTO SUBMIT (enviar) DO FORM
form.onsubmit = (event) =>{
  event.preventDefault() //desabilita a att dos dados

  console.log(typeof amount.value)
  switch(currency.value){
    case "USD":
    convertCurrency(Number(amount.value), USD, "US$")
    break
    
    case "EUR":
      convertCurrency(amount.value, EUR, "€")
      break

    case "GBP":
      convertCurrency(amount.value, GBP, "£")
      break
  }
} 

//FUNÇÃO PARA CONVERTER A MOEDA
function convertCurrency(amount, price, symbol){
  // console.log(amount, price, symbol)
  
  try {
    //exibindo a cotação da moedaselecionada
    description.textContent = `${symbol} 1 =  
    ${formatCurrencyBRL(price)}`

    let total = amount * price
    console.log(total)

    result.textContent = `${formatCurrencyBRL(total).replace("R$","")} Reais`

    //aplica a classe quue exibe o footerp/ mostrar o result
    footer.classList.add("show-result")
  } catch (error) {
    console.log(error)
  }

}

//FORMATA A MOEDA EM REAL BRASILEIRO
  function formatCurrencyBRL(value){
    return Number(value).toLocaleString("pt-BR",{
      style: "currency",
      currency: "BRL"
    })
  }