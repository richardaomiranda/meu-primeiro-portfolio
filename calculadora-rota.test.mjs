// Testes da lógica pura da calculadora. Rode com: node calculadora-rota.test.mjs
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const html = readFileSync(new URL("./projeto-calculadora-rota.html", import.meta.url), "utf8");
const trecho = html.match(/\/\/ INICIO LOGICA PURA[\s\S]*?\/\/ FIM LOGICA PURA/)[0];
const calcularCustoRota = new Function(trecho + "\nreturn calcularCustoRota;")();

const base = {
  distanciaIda: 100, idaVolta: true, consumoIda: 3.5, consumoVolta: 4.2,
  precoDiesel: 6.20, pedagioIda: 80, repetirPedagioVolta: true,
  outros: 150, manutencaoKm: 0, motorista: 0, pernoite: 0, cargaDescarga: 0
};

// Ida e volta: diesel carregado/vazio, pedágio repetido
let r = calcularCustoRota(base);
assert.equal(r.distanciaTotal, 200);
assert.ok(Math.abs(r.litros - 52.380952) < 0.0001);
assert.equal(r.pedagios, 160);
assert.ok(Math.abs(r.custoTotal - 634.7619) < 0.01);

// Só ida: sem volta, pedágio uma vez
r = calcularCustoRota({ ...base, idaVolta: false });
assert.equal(r.distanciaTotal, 100);
assert.equal(r.pedagios, 80);

// Pedágio não repetido na volta
r = calcularCustoRota({ ...base, repetirPedagioVolta: false });
assert.equal(r.pedagios, 80);

// Custos avançados entram no total
r = calcularCustoRota({ ...base, manutencaoKm: 0.50, motorista: 200, pernoite: 100, cargaDescarga: 50 });
assert.equal(r.avancados, 450);

console.log("Todos os testes passaram ✔");
