# 🧮 IMC Pro CLI

Uma calculadora de IMC desenvolvida em Node.js utilizando arquitetura limpa, validação robusta e fluxo assíncrono com `async/await`.

Este projeto foi desenvolvido como desafio acadêmico, porém estruturado com boas práticas profissionais para demonstrar organização, legibilidade e maturidade técnica.

---

## 📌 Funcionalidades

✔ Entrada de peso (kg)  
✔ Entrada de altura (metros)  
✔ Cálculo automático do IMC  
✔ Classificação do resultado (baixo peso, normal, sobrepeso, obesidade)  
✔ Validação de dados  
✔ Loop para múltiplos cálculos  
✔ Estrutura organizada e modular  

---

## 🖥️ Demonstração

### Terminal em execução

![Execução no terminal](./images/terminal.png)

### Estrutura do projeto

![Estrutura do projeto](./images/arquitetura.png)

---

## 🧠 Fórmula utilizada

IMC é calculado através da fórmula:
IMC = peso / (altura²)
Copy code

Exemplo:
IMC = 80 / (1.80 * 1.80) IMC = 24.69
Copy code

---

## 📊 Classificação do IMC

| IMC | Classificação |
|------|--------------|
| < 18.5 | Baixo peso |
| 18.5 - 24.9 | Peso normal |
| 25 - 29.9 | Sobrepeso |
| ≥ 30 | Obesidade |

---

## 🏗 Estrutura do Código

O projeto utiliza:

- `readline` (módulo nativo do Node.js)
- Promises
- async/await
- Funções separadas por responsabilidade
- Validação centralizada

Principais funções:

- `perguntar()` → Converte `rl.question` em Promise
- `calcularIMC()` → Executa a fórmula
- `interpretarIMC()` → Retorna classificação
- `validarNumero()` → Valida entradas
- `iniciarCalculadora()` → Controla o fluxo principal

---

## 🚀 Como Executar

1️⃣ Clone o repositório

```bash
git clone https://github.com/seu-usuario/imc-pro-cli.git
2️⃣ Entre na pasta do projeto
Bash
Copy code
cd imc-pro-cli
3️⃣ Execute o programa
Bash
Copy code
node imcCalculator.js

💡 Conceitos Aplicados
Programação assíncrona com async/await
Controle de fluxo com loop while
Validação de dados no backend
Separação de responsabilidades
Clean Code

📚 Objetivo do Projeto
Este projeto foi desenvolvido como prática de:
Lógica de programação
Estruturação de aplicações CLI
Organização de código em Node.js
Aplicação de boas práticas

👨‍💻 Autor
Vitor Dutra Melo
Backend Developer | Node.js | REST APIs
