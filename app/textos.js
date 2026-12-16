// Textos dos dois testes em PT, EN e ES. A conta fica em logica.js.
(function (g) {
  const T = {
    pt: {
      titulo: 'Qual será o meu destino?', sub: 'Dois testes rápidos sobre IA, robôs e o seu sustento. Nada sai do seu aparelho.',
      t1: 'Meu destino', t2: 'Meu emprego já era?', t1d: 'Onde você está hoje e para onde dá para ir.', t2d: 'O quanto do que você faz a máquina já alcança, e em quanto tempo.',
      comecar: 'Começar', voltar: 'Voltar', de: 'de', refazer: 'Refazer', copiar: 'Copiar resultado', copiado: 'Copiado', inicio: 'Início',
      aviso: 'Isto é uma estimativa por critérios, não uma previsão. Os pesos e os prazos são escolha deste kit, sem validação científica. Ninguém sabe a data em que um emprego acaba.',
      grupos: { estrutura: 'Quem trabalha na estrutura dos outros', dono: 'Quem toca o próprio negócio', solto: 'Quem trabalha por conta, bico ou freela' },
      perfis: {
        exposto: ['Na linha de frente', 'Hoje a sua renda tem pouca proteção. Se nada mudar, a decisão sobre o seu futuro tende a ficar com outra pessoa. Comece pelo que aparece em falta abaixo.'],
        travessia: ['Em travessia', 'Parte da sua proteção existe e parte falta. Os próximos meses são o tempo de cobrir o que falta.'],
        construtor: ['Construindo o próprio destino', 'Você já tem várias defesas. Mantenha as que já tem e cubra o que ainda faltar.']
      },
      planos: {
        estrutura: ['Liste as tarefas da sua semana e marque o que uma IA já faz.', 'Passe a fazer com IA a tarefa mais repetitiva e mostre o resultado a quem decide.', 'Assuma o que exige responsabilidade: decidir, assinar, cuidar de gente, resolver exceção.', 'Junte seis meses de despesas e comece uma segunda fonte de renda pequena.'],
        dono: ['Descubra quanto da sua venda depende de uma única plataforma ou cliente.', 'Guarde o contato direto dos seus clientes, fora das plataformas.', 'Escolha um nicho ou lugar onde a confiança pese mais que o preço.', 'Use IA no atendimento, no orçamento e na cobrança e meça o tempo que sobra.'],
        solto: ['Separe os serviços que você vende entre os que a IA já faz e os que pedem presença.', 'Troque entrega avulsa por acompanhamento mensal de quem já é seu cliente.', 'Contribua para a previdência (MEI ou individual) antes de precisar.', 'Aprenda um serviço presencial ou uma especialidade que se prove com resultado.']
      },
      plano: 'Seu plano para os próximos 90 dias', grupo: 'Seu grupo', protecao: 'Sua proteção hoje', nota: 'de 100', motiva: 'Sobre o motivo',
      motivos: { sustento: 'Você trabalha pelo sustento. Isso é legítimo, e quer dizer que trocar de atividade dói menos do que ficar sem renda. Olhe para onde há pagamento, não para o nome do cargo.', realiza: 'Você trabalha por realização. Separe a profissão da tarefa: o que te realiza pode continuar mesmo quando o jeito de fazer mudar.' },
      faixas: { agora: ['Já está acontecendo', 'Boa parte do que você faz a máquina já alcança. Não espere o aviso: comece a mudar o que você entrega agora.'], curto: ['Janela curta: 2 a 5 anos', 'O conjunto das suas respostas pede movimento. Há tempo para mudar o que você entrega, não para esperar.'], medio: ['Janela média: 5 a 10 anos', 'Partes do trabalho vão mudar antes do cargo sumir. Use o tempo para subir na parte que decide e responde.'], longo: ['Sem data à vista', 'O que você faz resiste por enquanto, por presença, responsabilidade ou confiança. Reveja em um ano.'] },
      software: 'Alcance da IA (tarefas de tela)', robo: 'Alcance dos robôs (tarefas físicas)', pesa: 'O que mais pesa contra você', segura: 'O que te segura', nada: 'nada se destacou',
      fontes: 'De onde vêm os critérios', falta: 'O que ainda falta', temos: { folga: 'reserva para seis meses', ia: 'usar IA e conferir', confianca: 'gente que chama por você', portas: 'segunda forma de ganhar', aprende: 'habilidade nova em uso' }, proximos: 'Seus próximos passos', passos: ['Liste as tarefas da sua semana e marque o que a máquina já faz.', 'Escolha uma tarefa sua que exija decidir, cuidar ou responder e ofereça-se para assumir mais dela.', 'Faça o teste "Meu destino" para ver o plano de 90 dias.'], guia: 'Guia e pesquisa', clube: 'Grátis no inema.club'
    },
    en: {
      titulo: 'What will my future be?', sub: 'Two short tests about AI, robots and your livelihood. Nothing leaves your device.',
      t1: 'My path', t2: 'Is my job already gone?', t1d: 'Where you stand today and where you can go.', t2d: 'How much of what you do machines already reach, and how soon.',
      comecar: 'Start', voltar: 'Back', de: 'of', refazer: 'Retake', copiar: 'Copy result', copiado: 'Copied', inicio: 'Home',
      aviso: 'This is an estimate based on criteria, not a forecast. Weights and time windows are this kit’s choice, not scientifically validated. Nobody knows the date a job ends.',
      grupos: { estrutura: 'You work inside someone else’s structure', dono: 'You run your own business', solto: 'You freelance, do gigs or work on your own' },
      perfis: {
        exposto: ['On the front line', 'Your income has little protection today. If nothing changes, someone else is likely to decide your future. Start with what shows as missing below.'],
        travessia: ['Crossing over', 'Part of your protection is there and part is missing. The next months are the time to cover the gap.'],
        construtor: ['Building your own path', 'You already have several defences. Keep the ones you have and cover whatever is still missing.']
      },
      planos: {
        estrutura: ['List the tasks of your week and mark what AI already does.', 'Do your most repetitive task with AI and show the result to whoever decides.', 'Take on what needs accountability: deciding, signing, caring for people, handling exceptions.', 'Save six months of expenses and start a small second source of income.'],
        dono: ['Find out how much of your sales depends on a single platform or client.', 'Keep direct contact with your customers, outside the platforms.', 'Pick a niche or place where trust weighs more than price.', 'Use AI for service, quotes and billing, and measure the time you get back.'],
        solto: ['Split your services into what AI already does and what needs you in person.', 'Turn one-off jobs into monthly support for people who already pay you.', 'Pay into social security before you need it.', 'Learn an in-person service or a speciality you can prove with results.']
      },
      plano: 'Your plan for the next 90 days', grupo: 'Your group', protecao: 'Your protection today', nota: 'out of 100', motiva: 'About your motive',
      motivos: { sustento: 'You work to make a living. That is legitimate, and it means switching activity hurts less than losing income. Look at where the pay is, not at the job title.', realiza: 'You work for fulfilment. Separate the profession from the task: what fulfils you can continue even when the way of doing it changes.' },
      faixas: { agora: ['It is already happening', 'Machines already reach much of what you do. Do not wait for notice: start changing what you deliver now.'], curto: ['Short window: 2 to 5 years', 'Taken together, your answers call for movement. There is time to change what you deliver, not to wait.'], medio: ['Medium window: 5 to 10 years', 'Parts of the work will change before the role disappears. Use the time to move into deciding and answering for results.'], longo: ['No date in sight', 'What you do holds for now, thanks to presence, accountability or trust. Check again in a year.'] },
      software: 'AI reach (screen tasks)', robo: 'Robot reach (physical tasks)', pesa: 'What weighs most against you', segura: 'What protects you', nada: 'nothing stood out',
      fontes: 'Where the criteria come from', falta: 'What is still missing', temos: { folga: 'six months of savings', ia: 'using AI and checking it', confianca: 'people who call for you', portas: 'a second way of earning', aprende: 'a new skill in use' }, proximos: 'Your next steps', passos: ['List the tasks of your week and mark what machines already do.', 'Pick a task of yours that needs deciding, caring or answering for results, and offer to take on more of it.', 'Take the "My path" test to get the 90-day plan.'], guia: 'Guide and research', clube: 'Free at inema.club'
    },
    es: {
      titulo: '¿Cuál será mi destino?', sub: 'Dos tests rápidos sobre IA, robots y tu sustento. Nada sale de tu dispositivo.',
      t1: 'Mi destino', t2: '¿Mi empleo ya fue?', t1d: 'Dónde estás hoy y hacia dónde puedes ir.', t2d: 'Cuánto de lo que haces ya lo alcanza la máquina, y en cuánto tiempo.',
      comecar: 'Empezar', voltar: 'Volver', de: 'de', refazer: 'Repetir', copiar: 'Copiar resultado', copiado: 'Copiado', inicio: 'Inicio',
      aviso: 'Es una estimación por criterios, no una predicción. Los pesos y plazos son elección de este kit, sin validación científica. Nadie sabe la fecha en que termina un empleo.',
      grupos: { estrutura: 'Quienes trabajan en la estructura de otros', dono: 'Quienes tienen su propio negocio', solto: 'Quienes trabajan por cuenta propia o freelance' },
      perfis: {
        exposto: ['En primera línea', 'Hoy tu ingreso tiene poca protección. Si nada cambia, es probable que otra persona decida tu futuro. Empieza por lo que aparece como faltante abajo.'],
        travessia: ['En plena travesía', 'Parte de tu protección existe y parte falta. Los próximos meses son el tiempo para cubrirla.'],
        construtor: ['Construyendo tu destino', 'Ya tienes varias defensas. Mantén las que tienes y cubre lo que todavía falte.']
      },
      planos: {
        estrutura: ['Anota las tareas de tu semana y marca lo que una IA ya hace.', 'Haz con IA tu tarea más repetitiva y muestra el resultado a quien decide.', 'Asume lo que exige responsabilidad: decidir, firmar, cuidar personas, resolver excepciones.', 'Ahorra seis meses de gastos y empieza una segunda fuente pequeña de ingresos.'],
        dono: ['Averigua cuánto de tus ventas depende de una sola plataforma o cliente.', 'Guarda el contacto directo de tus clientes, fuera de las plataformas.', 'Elige un nicho o lugar donde la confianza pese más que el precio.', 'Usa IA en atención, presupuestos y cobros, y mide el tiempo que ganas.'],
        solto: ['Separa tus servicios entre los que la IA ya hace y los que exigen presencia.', 'Convierte entregas sueltas en acompañamiento mensual para quien ya te paga.', 'Cotiza a la seguridad social antes de necesitarla.', 'Aprende un servicio presencial o una especialidad que se pruebe con resultados.']
      },
      plano: 'Tu plan para los próximos 90 días', grupo: 'Tu grupo', protecao: 'Tu protección hoy', nota: 'de 100', motiva: 'Sobre tu motivo',
      motivos: { sustento: 'Trabajas por el sustento. Es legítimo, y significa que cambiar de actividad duele menos que quedarte sin ingresos. Mira dónde hay pago, no el nombre del puesto.', realiza: 'Trabajas por realización. Separa la profesión de la tarea: lo que te realiza puede seguir aunque cambie la forma de hacerlo.' },
      faixas: { agora: ['Ya está ocurriendo', 'La máquina ya alcanza buena parte de lo que haces. No esperes el aviso: empieza a cambiar lo que entregas.'], curto: ['Ventana corta: 2 a 5 años', 'El conjunto de tus respuestas pide movimiento. Hay tiempo para cambiar lo que entregas, no para esperar.'], medio: ['Ventana media: 5 a 10 años', 'Partes del trabajo cambiarán antes de que desaparezca el puesto. Usa el tiempo para subir a la parte que decide y responde.'], longo: ['Sin fecha a la vista', 'Lo que haces resiste por ahora, por presencia, responsabilidad o confianza. Revísalo en un año.'] },
      software: 'Alcance de la IA (tareas de pantalla)', robo: 'Alcance de los robots (tareas físicas)', pesa: 'Lo que más pesa en tu contra', segura: 'Lo que te sostiene', nada: 'nada destacó',
      fontes: 'De dónde salen los criterios', falta: 'Lo que todavía falta', temos: { folga: 'ahorro para seis meses', ia: 'usar IA y revisarla', confianca: 'gente que te busca a ti', portas: 'segunda forma de ganar', aprende: 'habilidad nueva en uso' }, proximos: 'Tus próximos pasos', passos: ['Anota las tareas de tu semana y marca lo que la máquina ya hace.', 'Elige una tarea tuya que exija decidir, cuidar o responder y ofrécete para asumir más.', 'Haz el test "Mi destino" para ver el plan de 90 días.'], guia: 'Guía e investigación', clube: 'Gratis en inema.club'
    }
  };

  // Cada pergunta: id + [pt, en, es] + opções [[pt,en,es], valor]
  const nao_as_vezes_sim = (v0, v1, v2) => [[['Não', 'No', 'No'], v0], [['Em parte', 'Partly', 'En parte'], v1], [['Sim', 'Yes', 'Sí'], v2]];

  const DESTINO = [
    { id: 'grupo', q: ['Como você ganha a maior parte do seu dinheiro?', 'How do you earn most of your money?', '¿Cómo ganas la mayor parte de tu dinero?'], op: [
      [['Salário: empresa ou serviço público', 'Salary: company or public service', 'Salario: empresa o servicio público'], 'estrutura'],
      [['Meu negócio, com clientes (e talvez equipe)', 'My business, with customers (maybe staff)', 'Mi negocio, con clientes (y quizá equipo)'], 'dono'],
      [['Por conta: freela, aplicativo, bico, diária', 'On my own: freelance, apps, gigs, day work', 'Por cuenta propia: freelance, apps, changas'], 'solto']] },
    { id: 'motivo', q: ['Por que você faz o que faz?', 'Why do you do what you do?', '¿Por qué haces lo que haces?'], op: [
      [['Pelo sustento', 'To make a living', 'Por el sustento'], 'sustento'], [['Pela realização', 'For fulfilment', 'Por realización'], 'realiza']] },
    { id: 'folga', q: ['Se a renda parar hoje, por quanto tempo você paga as contas?', 'If your income stopped today, how long could you pay the bills?', 'Si tu ingreso parara hoy, ¿cuánto tiempo pagarías las cuentas?'], op: [
      [['Menos de um mês', 'Under a month', 'Menos de un mes'], 0], [['De um a seis meses', 'One to six months', 'De uno a seis meses'], 1], [['Mais de seis meses', 'Over six months', 'Más de seis meses'], 2]] },
    { id: 'ia', q: ['Você usa IA no trabalho e sabe conferir o resultado?', 'Do you use AI at work and know how to check its output?', '¿Usas IA en el trabajo y sabes revisar el resultado?'], op: nao_as_vezes_sim(0, 1, 2) },
    { id: 'confianca', q: ['Há gente que compra ou chama especificamente você?', 'Do people buy from or call you specifically?', '¿Hay gente que te compra o te llama específicamente a ti?'], op: nao_as_vezes_sim(0, 1, 2) },
    { id: 'portas', q: ['Você tem outra forma de ganhar dinheiro funcionando?', 'Do you have another way of earning already working?', '¿Tienes otra forma de ganar dinero ya funcionando?'], op: nao_as_vezes_sim(0, 1, 2) },
    { id: 'aprende', q: ['Aprendeu uma habilidade nova nos últimos 12 meses e usou de verdade?', 'Did you learn a new skill in the last 12 months and really use it?', '¿Aprendiste una habilidad nueva en los últimos 12 meses y la usaste?'], op: nao_as_vezes_sim(0, 1, 2) }
  ];

  const EMPREGO = [
    { id: 'tela', q: ['Quanto do seu trabalho é feito numa tela (texto, número, imagem, código, atendimento por mensagem)?', 'How much of your work happens on a screen (text, numbers, images, code, chat support)?', '¿Cuánto de tu trabajo es en pantalla (texto, números, imágenes, código, atención por mensajes)?'], op: [
      [['Quase nada', 'Almost none', 'Casi nada'], 0], [['Metade', 'About half', 'La mitad'], 1], [['Quase tudo', 'Almost all', 'Casi todo'], 2]] },
    { id: 'regra', q: ['As tarefas seguem um roteiro que dá para escrever?', 'Do your tasks follow a script you could write down?', '¿Tus tareas siguen un guion que se puede escribir?'], op: nao_as_vezes_sim(0, 1, 2) },
    { id: 'fisico', q: ['Seu trabalho usa o corpo num lugar que se repete (linha, depósito, caixa, esteira)?', 'Is your work physical, in a repetitive setting (line, warehouse, checkout)?', '¿Tu trabajo es físico en un lugar repetitivo (línea, depósito, caja)?'], op: nao_as_vezes_sim(0, 1, 2) },
    { id: 'imprevisto', q: ['Você mexe com o mundo físico onde cada dia é diferente (obra, casa do cliente, campo, cuidado de gente)?', 'Do you work in the physical world where every day differs (building sites, homes, fields, caring for people)?', '¿Trabajas en el mundo físico donde cada día es distinto (obra, casas, campo, cuidado de personas)?'], op: nao_as_vezes_sim(0, 1, 2) },
    { id: 'gente', q: ['O valor está na presença e na confiança de gente com gente?', 'Is the value in presence and person-to-person trust?', '¿El valor está en la presencia y la confianza entre personas?'], op: nao_as_vezes_sim(0, 1, 2) },
    { id: 'responde', q: ['Você assina, decide e responde legalmente pelo resultado?', 'Do you sign, decide and answer legally for the result?', '¿Firmas, decides y respondes legalmente por el resultado?'], op: nao_as_vezes_sim(0, 1, 2) },
    { id: 'entrada', q: ['Em que ponto da carreira você está?', 'Where are you in your career?', '¿En qué punto de tu carrera estás?'], op: [
      [['Experiente, resolvo o que os outros não resolvem', 'Experienced, I solve what others cannot', 'Con experiencia, resuelvo lo que otros no'], 0], [['No meio', 'In the middle', 'En el medio'], 1], [['Começando ou em função de entrada', 'Starting out or entry level', 'Empezando o puesto de entrada'], 2]] },
    { id: 'ja', q: ['Na sua área, já há máquina ou IA fazendo parte do que você faz?', 'In your field, are machines or AI already doing part of what you do?', 'En tu área, ¿ya hay máquinas o IA haciendo parte de lo que haces?'], op: [
      [['Não vi', 'Not that I have seen', 'No lo he visto'], 0], [['Em alguns lugares', 'In some places', 'En algunos lugares'], 1], [['Onde eu trabalho', 'Where I work', 'Donde trabajo'], 2]] },
    { id: 'vagas', q: ['Vagas ou pedidos para o que você faz estão diminuindo?', 'Are openings or orders for what you do shrinking?', '¿Están bajando las vacantes o pedidos para lo que haces?'], op: nao_as_vezes_sim(0, 1, 2) },
    { id: 'estavel', q: ['Há proteção que impede a troca rápida (concurso, licença, lei, conselho profissional)?', 'Is there protection against quick replacement (tenure, licence, law, professional board)?', '¿Hay protección contra un reemplazo rápido (plaza fija, licencia, ley, colegio profesional)?'], op: nao_as_vezes_sim(0, 1, 2) }
  ];

  // Perguntas mostradas com as opções invertidas: tocar sempre no mesmo lugar dá resultado intermediário.
  const INVERTE = ['regra', 'fisico', 'imprevisto', 'entrada', 'folga', 'ia'];

  const api = { T, DESTINO, EMPREGO, INVERTE };
  if (typeof module !== 'undefined') module.exports = api; else g.TEXTOS = api;
})(this);
