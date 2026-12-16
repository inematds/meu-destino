const test = require('node:test');
const assert = require('node:assert');
const { destino, emprego, rotulos } = require('../app/logica.js');
const { T, DESTINO, EMPREGO, INVERTE } = require('../app/textos.js');

const todas = (lista, f) => Object.fromEntries(lista.map(q => [q.id, f(q)]));

test('destino: sem defesas é exposto, com todas é construtor', () => {
  assert.equal(destino({ grupo: 'solto', motivo: 'sustento', folga: 0, ia: 0, confianca: 0, portas: 0, aprende: 0 }).perfil, 'exposto');
  const r = destino({ grupo: 'dono', motivo: 'realiza', folga: 2, ia: 2, confianca: 2, portas: 2, aprende: 2 });
  assert.deepEqual([r.perfil, r.protecao], ['construtor', 100]);
});

test('emprego: tela com roteiro, vagas caindo = agora', () => {
  const r = emprego({ tela: 2, regra: 2, fisico: 0, imprevisto: 0, gente: 0, responde: 0, entrada: 2, ja: 2, vagas: 2, estavel: 0 });
  assert.equal(r.faixa, 'agora');
});

test('emprego: nunca diz "já está acontecendo" se a pessoa não viu nada', () => {
  const r = emprego({ tela: 2, regra: 2, fisico: 2, imprevisto: 0, gente: 0, responde: 0, entrada: 2, ja: 0, vagas: 0, estavel: 0 });
  assert.notEqual(r.faixa, 'agora');
});

test('emprego: presencial imprevisível com responsabilidade não tem data', () => {
  const r = emprego({ tela: 0, regra: 0, fisico: 0, imprevisto: 2, gente: 2, responde: 2, entrada: 0, ja: 0, vagas: 0, estavel: 1 });
  assert.equal(r.faixa, 'longo');
});

test('emprego: piorar uma resposta de pressão nunca baixa o índice', () => {
  const base = { tela: 1, regra: 1, fisico: 1, imprevisto: 1, gente: 1, responde: 1, entrada: 1, ja: 1, vagas: 1, estavel: 1 };
  for (const k of ['tela', 'regra', 'fisico', 'entrada', 'ja', 'vagas']) assert.ok(emprego({ ...base, [k]: 2 }).indice >= emprego(base).indice, k);
  for (const k of ['gente', 'responde', 'estavel', 'imprevisto']) assert.ok(emprego({ ...base, [k]: 2 }).indice <= emprego(base).indice, k);
});

test('textos completos nos 3 idiomas', () => {
  for (const l of ['en', 'es']) assert.deepEqual(Object.keys(T[l]).sort(), Object.keys(T.pt).sort());
  for (const q of [...DESTINO, ...EMPREGO]) { assert.equal(q.q.length, 3, q.id); q.op.forEach(o => assert.equal(o[0].length, 3, q.id)); }
  Object.values(rotulos).forEach(v => assert.equal(v.length, 3));
});

test('todas as combinações extremas dão resultado válido', () => {
  for (const f of [q => q.op[0][1], q => q.op[q.op.length - 1][1]]) {
    const d = destino(todas(DESTINO, f)); assert.ok(T.pt.perfis[d.perfil] && T.pt.planos[d.grupo] && T.pt.motivos[d.motivo]);
    const e = emprego(todas(EMPREGO, f)); assert.ok(T.pt.faixas[e.faixa] && e.indice >= 0 && e.indice <= 100);
  }
});

test('destino: o que falta sai das respostas', () => {
  assert.deepEqual(destino({ grupo: 'solto', motivo: 'sustento', folga: 2, ia: 2, confianca: 2, portas: 0, aprende: 2 }).falta, ['portas']);
});

test('meio de carreira não vira "pouca experiência"', () => {
  assert.ok(!emprego({ tela: 2, regra: 2, entrada: 1 }).pesa.includes('entrada'));
});

test('tocar sempre no mesmo lugar não dá o melhor nem o pior resultado', () => {
  const toca = (lista, pos) => todas(lista, q => { const o = INVERTE.includes(q.id) ? [...q.op].reverse() : q.op; return o[pos === 'u' ? o.length - 1 : pos][1]; });
  for (const pos of [0, 'u']) {
    assert.ok(['medio', 'curto'].includes(emprego(toca(EMPREGO, pos)).faixa), 'emprego ' + pos);
    assert.equal(destino(toca(DESTINO, pos)).perfil, 'travessia', 'destino ' + pos);
  }
});
