# Meu Destino — ¿tu empleo tiene los días contados?

[![Cuál será tu destino](guia/assets/banner-es.jpg)](https://inematds.github.io/meu-destino/guia/es/)

**🇧🇷 [Português](README.md) · 🇺🇸 [English](README.en.md) · 🇪🇸 [Español](README.es.md)**

## Qué es

Un kit gratuito para quienes viven de su trabajo y quieren saber cómo la IA y los robots pueden afectar su sustento.
Incluye dos pruebas en el navegador. Una muestra qué parte de tu trabajo puede hacer una máquina. La otra te muestra
qué tan protegido estás y te propone un plan de 90 días. También incluye una investigación con fuentes sobre personas
asalariadas, emprendedoras y trabajadoras independientes. La prueba ofrece una estimación. Para usarla, basta con un celular.

- **Prueba:** https://inematds.github.io/meu-destino/app/?lang=es
- **Guía:** https://inematds.github.io/meu-destino/guia/es/
- **Investigación:** [pesquisa/PESQUISA.md](pesquisa/PESQUISA.md) · criterios en [pesquisa/CRITERIOS.md](pesquisa/CRITERIOS.md)
- **🎬 Video:** [Deja de hacer el trabajo que la IA ya hace: la prueba de la hoja de respuestas (3 min)](https://www.youtube.com/watch?v=1FGZLwNDAOE) (en portugués)

Para pedirle ayuda a tu IA, pega el texto de [kit/PEDIDO-PARA-SUA-IA.md](kit/PEDIDO-PARA-SUA-IA.md).

---

## Instalación técnica

Puedes usar la prueba sin instalar nada. Para ejecutarla en local, usa `git clone https://github.com/inematds/meu-destino` y abre
`app/index.html`. En la terminal puedes usar estos comandos con Node 18 o posterior, sin dependencias.

```bash
node kit/meu-destino.js                                   # hace las preguntas
node kit/meu-destino.js emprego kit/exemplo-emprego.json  # calcula a partir de un archivo
node --test tests/logica.test.js                          # 7 pruebas
```

| Carpeta | Contenido |
|---|---|
| `app/` | las dos pruebas, con `textos.js` (preguntas en PT/EN/ES), `logica.js` (cálculos) e `index.html` |
| `kit/` | versión para la terminal, plan de 90 días y texto para pedirle ayuda a la IA |
| `pesquisa/` | resumen, tres líneas de investigación con fuentes y criterios |
| `guia/` | página del proyecto (PT, EN, ES) |
| `tests/` | pruebas de los cálculos y los textos |

## El proceso, de principio a fin

1. ⚙️ Abre `app/` y responde las preguntas de las pruebas. El navegador calcula el resultado.
2. 🧠 Copia el resultado y completa [kit/PLANO-90-DIAS.md](kit/PLANO-90-DIAS.md) por tu cuenta o con ayuda de la IA.
3. 🤖 Para actualizar la investigación, pídele a Claude Code que verifique las cifras de `pesquisa/` en las fuentes y anote la fecha.
4. 🧠 Si cambia algún criterio o peso, edita `app/logica.js` y `pesquisa/CRITERIOS.md`. Después ejecuta ⚙️ `node --test tests/logica.test.js`.
5. 🧠 Para publicar, haz un commit y un push.

El proyecto ofrece una prueba y una investigación listas para usar, por lo que prescinde de un `PLAYBOOK.md`.

**Límites:** el proyecto define los pesos y los plazos de la prueba sin validación científica. Los datos tienen fecha de corte del 16/12/2026.