# Meu Destino — is your job on the way out?

[![What will your future look like?](guia/assets/banner-en.jpg)](https://inematds.github.io/meu-destino/guia/en/)

**🇧🇷 [Português](README.md) · 🇺🇸 [English](README.en.md) · 🇪🇸 [Español](README.es.md)**

## What it is

A free kit for anyone who earns a living through their own work and wants to understand how AI and robots could affect their livelihood.
It includes two browser-based assessments. One estimates how much of your work machines can do. The other shows how protected you are and gives you a 90-day plan. The kit also includes research with sources on employees, entrepreneurs, and freelancers. The assessment gives you an estimate. A phone is all you need to use it.

- **Assessment:** https://inematds.github.io/meu-destino/app/?lang=en
- **Guide:** https://inematds.github.io/meu-destino/guia/en/
- **Research:** [pesquisa/PESQUISA.md](pesquisa/PESQUISA.md) · criteria in [pesquisa/CRITERIOS.md](pesquisa/CRITERIOS.md)
- **🎬 Video:** [Stop doing work AI already does: the answer key test (3 min)](https://www.youtube.com/watch?v=1FGZLwNDAOE) (in Portuguese)

To get help from your AI assistant, paste the text from [kit/PEDIDO-PARA-SUA-IA.md](kit/PEDIDO-PARA-SUA-IA.md).

---

## Technical setup

You can take the assessment without installing anything. To run it locally, run `git clone https://github.com/inematds/meu-destino` and open
`app/index.html`. The following commands run in a terminal with Node 18 or later and require no dependencies.

```bash
node kit/meu-destino.js                                   # asks the questions
node kit/meu-destino.js emprego kit/exemplo-emprego.json  # calculates the result from a file
node --test tests/logica.test.js                          # 7 tests
```

| Folder | Contents |
|---|---|
| `app/` | Both assessments, with `textos.js` (questions in PT/EN/ES), `logica.js` (calculations), and `index.html` |
| `kit/` | Command-line version, 90-day plan, and prompt for your AI assistant |
| `pesquisa/` | Summary, three areas of research with sources, and criteria |
| `guia/` | Project page (PT, EN, ES) |
| `tests/` | Tests for the calculations and text |

## The process from start to finish

1. ⚙️ Open `app/` and complete the assessments. The browser calculates the results.
2. 🧠 Copy your result and fill out [kit/PLANO-90-DIAS.md](kit/PLANO-90-DIAS.md), on your own or with your AI assistant.
3. 🤖 To update the research, ask Claude Code to verify the figures in `pesquisa/` against the sources and record the verification date.
4. 🧠 If a criterion or weight changes, edit `app/logica.js` and `pesquisa/CRITERIOS.md`, then run ⚙️ `node --test tests/logica.test.js`.
5. 🧠 To publish, commit and push.

This project provides an assessment and research for direct use, so it does not include a `PLAYBOOK.md`.

**Limitations:** The project sets the assessment weights and time frames, which have not been scientifically validated. The research data was finalized on December 16, 2026.