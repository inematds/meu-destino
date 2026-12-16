# Meu Destino — seu emprego já era?

[![Qual será seu destino](guia/assets/banner.jpg)](https://inematds.github.io/meu-destino/guia/)

**🇧🇷 [Português](README.md) · 🇺🇸 [English](README.en.md) · 🇪🇸 [Español](README.es.md)**

## O que é

Um kit gratuito para quem vive do próprio trabalho e quer saber o que a IA e os robôs podem mudar no seu sustento.
Traz dois testes no navegador (um mostra o quanto do seu trabalho a máquina alcança, outro mostra a sua proteção e um
plano de 90 dias) e uma pesquisa com fontes sobre assalariados, empreendedores e freelancers. O teste é uma
estimativa, não uma previsão. Para usar, basta um celular.

- **Teste:** https://inematds.github.io/meu-destino/app/
- **Guia:** https://inematds.github.io/meu-destino/guia/
- **Pesquisa:** [pesquisa/PESQUISA.md](pesquisa/PESQUISA.md) · critérios em [pesquisa/CRITERIOS.md](pesquisa/CRITERIOS.md)
- **🎬 Vídeo:** [Pare de fazer o trabalho que a IA já faz: o teste do gabarito (3 min)](https://www.youtube.com/watch?v=1FGZLwNDAOE)

Para pedir ajuda à sua IA, cole o texto de [kit/PEDIDO-PARA-SUA-IA.md](kit/PEDIDO-PARA-SUA-IA.md).

---

## Instalação técnica

Não há instalação para usar o teste. Para rodar local: `git clone https://github.com/inematds/meu-destino` e abra
`app/index.html`. No terminal (Node 18 ou mais novo, sem dependências):

```bash
node kit/meu-destino.js                                   # faz as perguntas
node kit/meu-destino.js emprego kit/exemplo-emprego.json  # calcula a partir de um arquivo
node --test tests/logica.test.js                          # 7 testes
```

| Pasta | O que tem |
|---|---|
| `app/` | os dois testes: `textos.js` (perguntas em PT/EN/ES), `logica.js` (contas), `index.html` |
| `kit/` | versão de terminal, plano de 90 dias e o pedido para a IA |
| `pesquisa/` | síntese, três frentes com fontes e critérios |
| `guia/` | página do projeto (PT, EN, ES) |
| `tests/` | testes das contas e dos textos |

## O processo, do início ao fim

1. ⚙️ A pessoa abre `app/` e responde os testes; a conta roda no navegador.
2. 🧠 Copia o resultado e preenche [kit/PLANO-90-DIAS.md](kit/PLANO-90-DIAS.md), sozinha ou com a IA.
3. 🤖 Atualizar a pesquisa: pedir ao Claude Code para conferir os números de `pesquisa/` nas fontes, com data.
4. 🧠 Mudou critério ou peso: editar `app/logica.js` e `pesquisa/CRITERIOS.md`, depois ⚙️ `node --test tests/logica.test.js`.
5. 🧠 Publicar: commit e push.

Não há `PLAYBOOK.md`: é um teste e uma pesquisa para usar, não um sistema para construir do zero.

**Limites:** pesos e prazos do teste são escolha do projeto, sem validação científica; dados fechados em 16/12/2026.
