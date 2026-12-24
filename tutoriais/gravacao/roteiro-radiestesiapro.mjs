// Roteiro do tutorial do RadiestesiaPro (pt-BR), gravado na demonstração do próprio app: consulentes de exemplo,
// nada fica salvo. O app compilado precisa estar servido em ENDERECO.
const ENDERECO = process.env.RADIESTESIAPRO_URL ?? 'http://localhost:8098/';
const CONSULENTE = { nome: 'Clara Nogueira', nascimento: '1988-06-15', queixa: 'Harmonia em casa e mais disposição' };

export const NOME = 'radiestesiapro-tutorial';
export const TEMA = { fundo: '#533343', texto: '#fcf8fa', destaque: '#c0306f' };
export const POSTER_NO_SEGUNDO = 1.5;
/** Como a narração deve ler o que a legenda escreve. */
export const PRONUNCIA = [['RadiestesiaPro', 'Radiestesia Pro'], ['PDF', 'pê dê éfe']];

/**
 * Só o app local: a gravação não fala com o servidor de assinaturas nem com o de atualizações. Responde 404
 * ("sem assinatura") em vez de cortar o pedido, que faria a tela mostrar "Sem conexão com a internet".
 */
async function bloquearInternet(pagina) {
  await pagina.route((url) => url.hostname !== 'localhost', (rota) => rota.fulfill({
    status: 404, headers: { 'access-control-allow-origin': '*' }, body: '' }));
}

export async function roteiro(g) {
  const p = g.pagina;
  const naTela = (seletor) => p.locator(seletor).filter({ visible: true }).first();
  const botao = (nome) => p.getByRole('button', { name: nome }).filter({ visible: true }).first();

  await bloquearInternet(p);
  p.on('dialog', (aviso) => aviso.accept()); // fechar a venda repetida pede confirmação
  await p.goto(ENDERECO);
  await naTela('#btnDemonstracao').waitFor();
  await g.comecar();

  await g.cartela({ titulo: 'RadiestesiaPro', texto: 'Tutorial: do primeiro consulente ao pagamento', ms: 1200,
    fala: 'Olá! Neste tutorial, você vai ver o RadiestesiaPro, do cadastro do consulente ao controle de pagamento.' });

  g.capitulo('Conheça antes de assinar');
  await g.legenda('Quer ver antes de pagar? Toque em Conhecer o app antes de assinar.');
  await g.mostrar(naTela('#btnDemonstracao'));
  await g.pausa(2200);
  await g.tocar(naTela('#btnDemonstracao'), { depois: 1200 });
  await g.legenda('O app abre com consulentes de exemplo. Explore à vontade: nada fica salvo.');
  await g.pausa(2500);

  g.capitulo('O seu dia');
  await g.legenda('A tela Início mostra primeiro os gráficos com prazo vencido, para você prorrogar ou encerrar.');
  await g.mostrar(p.getByText('Aguardando encerramento').first());
  await g.pausa(2500);
  await g.legenda('Logo abaixo, o que vence hoje e nos próximos sete dias.');
  await g.mostrar(p.getByText('Próximos 7 dias').first());
  await g.pausa(2200);

  // A faixa da demonstração já foi apresentada: sem ela, cabe mais do app na tela
  await p.locator('#faixaDemonstracao').evaluate((faixa) => faixa.classList.add('hidden'));

  g.capitulo('Cadastre o consulente');
  await g.legenda('Na barra de baixo, abra Consulentes e toque em Novo.');
  await g.tocar(naTela('#barraConsulentes'));
  await g.tocar(naTela('#abaConsulentes button[onclick="abrirModalNovoConsulente()"]'));
  await g.legenda('Preencha o nome, a data de nascimento e a queixa principal. O WhatsApp é opcional.');
  await g.digitar(naTela('#nomeCliente'), CONSULENTE.nome, { depois: 300 });
  await g.preencher(naTela('#nascimentoCliente'), CONSULENTE.nascimento, { depois: 300 });
  await g.digitar(naTela('#queixaCliente'), CONSULENTE.queixa, { depois: 300 });
  await g.tocar(botao('Cadastrar consulente'), { depois: 1200 });

  g.capitulo('Registre um tratamento');
  await g.legenda('No Início, toque em Novo Tratamento e escolha o consulente.');
  await g.tocar(naTela('#barraInicio'));
  await g.tocar(naTela('#abaInicio button[onclick^="abrirModalVenda("]'));
  await g.escolher(naTela('#vendaCliente'), { label: CONSULENTE.nome });
  await g.legenda('Marque protocolos do seu catálogo ou adicione gráficos avulsos.');
  const adicionarGrafico = naTela('#modalVenda button[onclick="adicionarLinhaGrafico()"]');
  const graficos = p.locator('#containerItensGraficos select');
  await g.tocar(adicionarGrafico, { depois: 500 });
  await g.escolher(graficos.nth(0), { index: 1 }, { depois: 400 });
  await g.tocar(adicionarGrafico, { depois: 500 });
  await g.escolher(graficos.nth(1), { index: 2 }, { depois: 400 });
  await g.legenda('Escolha a duração uma vez só, e ela vale para todos os gráficos.');
  await g.tocar(naTela('.venda-duracao[data-dias="14"]'), { depois: 1500 });
  await g.legenda('O app calcula o término do tratamento sozinho.');
  await g.mostrar(naTela('#vendaTerminoPacote'));
  await g.pausa(1800);
  await g.legenda('Dê um título, informe o valor e salve. Se já recebeu, marque Já foi pago.');
  await g.digitar(naTela('#tituloPacote'), 'Harmonia em casa', { depois: 300 });
  await g.digitar(naTela('#valorPacote'), '220', { depois: 300 });
  await g.mostrar(naTela('#vendaPaga'));
  await g.pausa(1000);
  await g.tocar(botao('Salvar Tratamento'), { depois: 1500 });

  g.capitulo('A ficha do consulente');
  await g.legenda('Em Consulentes, toque no nome para abrir a ficha: tratamentos, prontuário e agenda no mesmo lugar.');
  await g.tocar(naTela('#barraConsulentes'));
  await g.tocar(p.locator('#listaConsulentes').getByText('Paulo Teixeira').first(), { depois: 1500 });
  await g.legenda('Cada gráfico mostra quanto falta. Dali você gera o relatório em PDF, prorroga ou encerra.');
  await g.mostrar(naTela('#listaTratamentos button:has-text("Prorrogar")'));
  await g.pausa(2500);
  await g.legenda('Vai fazer de novo? Toque em Repetir, e o tratamento já vem preenchido.');
  await g.mostrar(naTela('#listaTratamentos button:has-text("Repetir")'));
  await g.pausa(800);
  await g.tocar(naTela('#listaTratamentos button:has-text("Repetir")'), { depois: 2000 });
  await g.semLegenda();
  await g.tocar(naTela('#modalVenda button:has-text("Cancelar")'), { depois: 700 });

  g.capitulo('Quem falta pagar');
  await g.legenda('Em Mais, abra Faturamento e veja quanto já recebeu e quanto falta receber.');
  await g.tocar(naTela('#barraMais'));
  await g.tocar(naTela('#menuTabFaturamento'), { depois: 1000 });
  await g.mostrar(naTela('#fatAReceber'));
  await g.pausa(1200);
  await g.legenda('Recebeu? Toque em Marcar como pago.');
  await g.tocar(naTela('#fatListaAReceber button:has-text("Marcar como pago")'), { depois: 2000 });

  g.capitulo('Backup');
  await g.legenda('No mesmo menu ficam o tema, as Configurações e o Backup.');
  await g.tocar(naTela('#barraMais'));
  await g.mostrar(naTela('#menuPrincipal button:has-text("Backup")'));
  await g.pausa(2000);
  await g.legenda('Seus dados ficam no aparelho. Com o Backup do Google ligado, eles voltam no celular novo.');
  await g.pausa(1500);
  await g.semLegenda();

  g.capitulo('Pronto!');
  await g.cartela({ titulo: 'Pronto!', texto: 'Funciona sem internet, no celular e no tablet Android', ms: 1200,
    fala: 'Pronto! O RadiestesiaPro funciona sem internet, no celular e no tablet Android.' });
}
