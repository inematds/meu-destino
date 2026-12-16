// Contas dos dois testes. Critérios e fontes: ../pesquisa/CRITERIOS.md
// Os pesos são uma escolha deste kit (não vêm de um estudo); servem para ordenar, não para prever.
(function (g) {
  const n = (r, k) => Number(r[k] ?? 0); // respostas 0, 1 ou 2

  function destino(r) {
    const chaves = ['folga', 'ia', 'confianca', 'portas', 'aprende'];
    const protecao = Math.round(chaves.reduce((s, k) => s + n(r, k), 0) / (chaves.length * 2) * 100);
    const perfil = protecao < 35 ? 'exposto' : protecao < 70 ? 'travessia' : 'construtor';
    const falta = chaves.filter(k => n(r, k) < 2);
    return { grupo: r.grupo, motivo: r.motivo, protecao, perfil, falta };
  }

  function emprego(r) {
    // IA alcança o que está na tela e segue roteiro; robô alcança o físico repetitivo.
    const tela = n(r, 'tela') / 2, regra = n(r, 'regra') / 2, fisico = n(r, 'fisico') / 2, imprevisto = n(r, 'imprevisto') / 2;
    const ia = Math.round(100 * tela * (0.55 + 0.45 * regra));
    const robo = Math.round(100 * fisico * (0.55 + 0.45 * regra) * (1 - 0.5 * imprevisto));
    const base = Math.max(ia, robo * 0.8); // robô anda mais devagar que software
    const pressao = { ja: n(r, 'ja') * 8, vagas: n(r, 'vagas') * 6, entrada: n(r, 'entrada') * 6 };
    const freio = { gente: n(r, 'gente') * 7, responde: n(r, 'responde') * 7, estavel: n(r, 'estavel') * 6 };
    const soma = o => Object.values(o).reduce((a, b) => a + b, 0);
    const indice = Math.max(0, Math.min(100, Math.round(base * 0.75 + soma(pressao) - soma(freio) * 0.6 + 8)));
    let faixa = indice >= 75 ? 'agora' : indice >= 55 ? 'curto' : indice >= 32 ? 'medio' : 'longo';
    // "Já está acontecendo" só se a pessoa viu acontecer (máquina na área ou vagas caindo).
    if (faixa === 'agora' && n(r, 'ja') === 0 && n(r, 'vagas') === 0) faixa = 'curto';
    const pesa = Object.entries({ tela: ia / 4, fisico: robo / 4, ...pressao }).filter(([k, v]) => v >= (k === 'entrada' ? 12 : 6)).sort((a, b) => b[1] - a[1]).map(([k]) => k).slice(0, 3);
    const segura = Object.entries({ ...freio, imprevisto: imprevisto * 14 }).filter(([, v]) => v >= 7).sort((a, b) => b[1] - a[1]).map(([k]) => k).slice(0, 3);
    return { ia, robo, indice, faixa, pesa, segura };
  }

  const rotulos = {
    tela: ['trabalho na tela', 'screen work', 'trabajo en pantalla'],
    fisico: ['tarefa física repetitiva', 'repetitive physical task', 'tarea física repetitiva'],
    ja: ['a máquina já chegou na área', 'machines already in the field', 'la máquina ya llegó al área'],
    vagas: ['vagas e pedidos caindo', 'fewer openings and orders', 'menos vacantes y pedidos'],
    entrada: ['pouca experiência acumulada', 'little experience yet', 'poca experiencia todavía'],
    gente: ['confiança e presença', 'trust and presence', 'confianza y presencia'],
    responde: ['responsabilidade pelo resultado', 'accountability for results', 'responsabilidad por el resultado'],
    estavel: ['proteção legal ou estabilidade', 'legal protection or tenure', 'protección legal o estabilidad'],
    imprevisto: ['ambiente que muda todo dia', 'ever-changing environment', 'entorno que cambia cada día']
  };

  const api = { destino, emprego, rotulos };
  if (typeof module !== 'undefined') module.exports = api; else g.LOGICA = api;
})(this);
