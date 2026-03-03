const readline = require('readline');

// Cria interface
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Função para calcular IMC
function calcularIMC(peso, altura) {
  return peso / (altura ** 2);
}

// Função para interpretar IMC
function interpretarIMC(imc) {
  if (imc < 18.5) return "Baixo peso";
  if (imc < 24.9) return "Peso normal";
  if (imc < 29.9) return "Sobrepeso";
  return "Obesidade";
}

// Função para validar número
function validarNumero(valor) {
  const numero = parseFloat(valor);
  return !isNaN(numero) && numero > 0 ? numero : null;
}

// Função principal do cálculo
function iniciarCalculo() {
  console.log("\n=== Calculadora de IMC ===");

  rl.question("Digite seu peso em kg: ", (pesoInput) => {
    const peso = validarNumero(pesoInput);

    if (!peso) {
      console.log("❌ Peso inválido. Tente novamente.");
      return iniciarCalculo();
    }

    rl.question("Digite sua altura em metros (ex: 1.75): ", (alturaInput) => {
      const altura = validarNumero(alturaInput);

      if (!altura) {
        console.log("❌ Altura inválida. Tente novamente.");
        return iniciarCalculo();
      }

      const imc = calcularIMC(peso, altura);
      const classificacao = interpretarIMC(imc);

      console.log("\n===== RESULTADO =====");
      console.log(`📊 IMC: ${imc.toFixed(2)}`);
      console.log(`📌 Classificação: ${classificacao}`);

      perguntarRepeticao();
    });
  });
}

// Pergunta se deseja repetir
function perguntarRepeticao() {
  rl.question("\nDeseja calcular novamente? (s/n): ", (resposta) => {
    const r = resposta.trim().toLowerCase();

    if (r === "s") {
      iniciarCalculo();
    } else if (r === "n") {
      console.log("\n👋 Encerrando calculadora. Até a próxima!");
      rl.close();
    } else {
      console.log("⚠️ Resposta inválida.");
      perguntarRepeticao();
    }
  });
}

// Inicia aplicação
iniciarCalculo();