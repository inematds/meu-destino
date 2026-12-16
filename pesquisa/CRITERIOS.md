# De onde vêm os critérios dos dois testes

A pesquisa sustenta **quais perguntas fazer**. Os **pesos, as notas e as faixas de anos são escolha deste kit**:
nenhum estudo dá esses números e o teste não foi validado com pessoas. Conta em [`app/logica.js`](../app/logica.js).

## Teste "Meu emprego já era?"

| Pergunta | Empurra para | Base |
|---|---|---|
| Trabalho na tela | mais alcance da IA | [OIT 2025](https://www.ilo.org/publications/generative-ai-and-jobs-refined-global-index-occupational-exposure), [FGV Ibre](https://blogdoibre.fgv.br/posts/inteligencia-artificial-generativa-e-mercado-de-trabalho-no-brasil-evidencias-iniciais-sobre) |
| Tarefa com roteiro | mais risco | [Stanford](https://digitaleconomy.stanford.edu/news/canariesaug26/) (automação x apoio) |
| Físico repetitivo | mais alcance de robô | [Acemoglu e Restrepo](https://www.nber.org/papers/w23285), [Morgan Stanley](https://www.morganstanley.com/insights/articles/humanoid-robot-market-5-trillion-by-2050) |
| Ambiente que muda | menos | [IFR](https://ifr.org/ifr-press-releases/news/global-sales-of-professional-service-robots-surge-24-percent) |
| Presença e confiança | menos | inferência |
| Responde legalmente | menos | inferência, apoiada no [dano menor em experientes](https://digitaleconomy.stanford.edu/news/canariesaug26/) |
| Início de carreira | mais | [Stanford](https://digitaleconomy.stanford.edu/news/canariesaug26/), [OCDE](https://www.oecd.org/content/dam/oecd/en/publications/reports/2026/12/the-employment-impact-of-ai_9bf41d88/2d7de510-en.pdf) |
| IA/máquina já na área | mais | observação da pessoa |
| Vagas ou pedidos caindo | mais | observação da pessoa |
| Concurso, licença, lei | menos | [art. 41](https://juridico.ai/leis/constituicao-federal/art-41/) (protege o cargo, não a tarefa) |

"Já está acontecendo" só aparece se a pessoa marcou que viu a máquina na área ou vagas caindo.

## Teste "Meu destino"

Cinco defesas, cada uma de 0 a 2: reserva de dinheiro, uso de IA com conferência, quem chama por você,
segunda fonte de renda, habilidade nova usada. Base: [requalificação](https://docs.iza.org/dp16537.pdf), [efeito desigual da IA](https://haas.berkeley.edu/ibsi/research/the-uneven-impact-of-gen-ai/),
[sobrevivência de negócios](https://datasebrae.com.br/wp-content/uploads/2026/07/Apresentacao-Seminario-DataSebrae-Aplicacoes-de-analise-de-sobrevivencia-em-estudos-do-Sebrae.pdf), [previdência e plataformas](https://agenciadenoticias.ibge.gov.br/media/com_mediaibge/arquivos/ffb0b532fc6993f131b6eef6dae73bf5.pdf).
Os planos de 90 dias são sugestões nossas, não testadas como receita.
