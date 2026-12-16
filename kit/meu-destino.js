#!/usr/bin/env node
// Os dois testes no terminal, para a sua IA ou para quem prefere sem navegador.
//   node kit/meu-destino.js                       faz as perguntas
//   node kit/meu-destino.js emprego resp.json     calcula a partir de um arquivo
const fs = require('node:fs');
const readline = require('node:readline/promises');
const { T, DESTINO, EMPREGO } = require('../app/textos.js');
const L = require('../app/logica.js');
const t = T.pt;

function mostrar(teste, resp) {
  if (teste === 'destino') {
    const r = L.destino(resp);
    console.log(`\n${t.perfis[r.perfil][0]} (${t.protecao}: ${r.protecao} de 100)\n${t.perfis[r.perfil][1]}\n\n${t.plano}:`);
    t.planos[r.grupo].forEach((p, i) => console.log(`${i + 1}. ${p}`));
  } else {
    const r = L.emprego(resp);
    const nomes = a => a.map(k => L.rotulos[k][0]).join(', ') || t.nada;
    console.log(`\n${t.faixas[r.faixa][0]}\n${t.faixas[r.faixa][1]}\n${t.software}: ${r.ia}/100\n${t.robo}: ${r.robo}/100`);
    console.log(`${t.pesa}: ${nomes(r.pesa)}\n${t.segura}: ${nomes(r.segura)}\n\n${t.proximos}:`);
    t.passos.forEach((p, i) => console.log(`${i + 1}. ${p}`));
  }
  console.log(`\n${t.aviso}`);
}

async function perguntar(rl, lista) {
  const resp = {};
  for (const q of lista) {
    console.log(`\n${q.q[0]}`);
    q.op.forEach((o, i) => console.log(`  ${i + 1}) ${o[0][0]}`));
    let k;
    do { k = Number(await rl.question('> ')) - 1; } while (!q.op[k]);
    resp[q.id] = q.op[k][1];
  }
  return resp;
}

(async () => {
  const [teste, arquivo] = process.argv.slice(2);
  if (arquivo) {
    const lista = teste === 'destino' ? DESTINO : teste === 'emprego' ? EMPREGO : null;
    if (!lista) throw new Error('use: destino ou emprego');
    const resp = JSON.parse(fs.readFileSync(arquivo, 'utf8'));
    const ruins = lista.filter(q => !q.op.some(o => o[1] === resp[q.id])).map(q => q.id);
    if (ruins.length) throw new Error('resposta faltando ou inválida: ' + ruins.join(', '));
    return mostrar(teste, resp);
  }
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  for (const [nome, lista] of [['destino', DESTINO], ['emprego', EMPREGO]]) mostrar(nome, await perguntar(rl, lista));
  rl.close();
})().catch(e => { console.error(e.message); process.exit(1); });
