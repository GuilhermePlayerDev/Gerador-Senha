import PromptSync from "prompt-sync";
const prompt = PromptSync();

import { generatePassword } from "./generate.js";

(function main() {

  console.log("Bem vindo ao gerador de senhas!");
  let length;

  while (1) {
    length = Number(prompt("insira o número de caracteres da senha: "))
    if (length < 4) {
      console.log("A senha deve conter no mínimo 4 caracteres!");
    } else {
      break;
    }
  }

  let numbers = Number(prompt("Insira quantos números(0 para não): "));
  let symbols = Number(prompt("Insira quantos símbolos(0 para não): "));

  console.log("Gerando senha...");
  let password = generatePassword(length, numbers, symbols);
  console.log("Senha gerada:", password);

})();

