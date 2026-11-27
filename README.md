<<<<<<< HEAD
# SortTech — Sistema Inteligente de Separação de Materiais

MVP de gêmeo digital industrial para explorar a triagem automatizada de materiais na indústria metalmecânica. A aplicação reúne uma linha 3D interativa, simulação de sensores e atuadores, painel operacional e um módulo acadêmico para validar três blocos do Business Model Canvas.

> **Importante:** os resultados do experimento são produzidos por uma simulação conceitual. Não são medições de desempenho industrial real nem substituem ensaios físicos.

## Tecnologias

- HTML5, CSS3 e JavaScript moderno
- Three.js para a cena 3D e controles de órbita
- Vite para desenvolvimento e build de produção
- `localStorage` para guardar questionários e experimentos neste navegador; sem backend

## Requisitos

- Node.js 20.19+ ou 22.12+ (requisito do Vite 7)
- npm
- Navegador com WebGL e armazenamento local habilitados

## Instalação e desenvolvimento

```bash
npm install
npm run dev
```

O Vite mostra no terminal o endereço local para abrir no navegador.

## Build e prévia

```bash
npm run build
npm run preview
```

O site pronto para publicação fica em `dist/`. A configuração usa caminhos relativos (`base: './'`) para funcionar em URLs de projeto do GitHub Pages.

### Publicar no GitHub Pages

1. Envie o repositório para o GitHub.
2. Execute `npm install` e `npm run build`.
3. Publique o conteúdo da pasta `dist/` pelo GitHub Actions ou por uma etapa de publicação estática.
4. Em **Configurações → Pages**, selecione a origem configurada para o fluxo de publicação.

Nenhuma chave, API ou serviço de backend é necessário.

## Navegação e operação

- **Câmera:** arraste na cena para orbitar, use a roda do mouse para zoom e selecione vista Perspectiva, Frontal, Lateral ou Superior. Use Redefinir para retornar à posição inicial e Tela cheia para ampliar o viewport.
- **Linha:** Iniciar, Pausar/Retomar e Reiniciar controlam a esteira. A parada de emergência interrompe a operação imediatamente e precisa ser rearmada.
- **Ajustes:** altere velocidade e frequência, escolha alimentação Automática ou Manual e use Inserir para alimentar uma peça manualmente.
- **Cenários:** classificação divergente, obstrução, falha de sensor e contentor cheio podem ser resolvidos pelo cartão de alerta.
- **Sensores:** a classificação conceitual combina respostas óptica, indutiva e capacitiva. O indutivo representa presença metálica e não distingue sozinho metais ferrosos de não ferrosos.

## Validação acadêmica do MVP

A seção **Validação do MVP** contém:

- Experimentos manual e automatizado com a mesma sequência fixa de seis peças, velocidade e frequência configuradas iguais.
- No teste manual, o participante observa cada peça na cena 3D e escolhe o destino; no automatizado, os sensores simulados e o controlador selecionam o recipiente.
- Comparação de tempo total, peças processadas, acertos, erros, precisão, produtividade e variação percentual da produtividade.
- Questionário sem nome ou contato, com identificação anônima do perfil como potencial cliente real ou público-alvo simulado.
- Indicadores calculados a partir das respostas submetidas para proposta de valor (80%), segmento de clientes (70%) e fontes de receita (60%). As porcentagens são metas, não resultados predefinidos. Respostas positivas contam como notas 4 ou 5 nas escalas; para intenção de compra, “Sim” e “Talvez” contam como consideração.
- Histórico local, exportação CSV, relatório imprimível (incluindo Salvar como PDF), captura PNG da cena e opção de apagar resultados com confirmação.

Os dados ficam apenas no armazenamento local do navegador usado para a coleta. Limpar os dados do navegador ou usar outro perfil/dispositivo não transfere nem recupera esses registros. Exporte os CSVs e o relatório para preservar evidências.

## Apresentação

Use **Apresentar · 2 min** para iniciar o roteiro em tela cheia. As etapas percorrem problema, solução, separação manual, sensores e automação, resultados e questionário. O roteiro tem temporizador de dois minutos e permite iniciar os dois experimentos durante a demonstração.

## Desempenho e compatibilidade

A cena limita a densidade de pixels a 2×, usa movimento baseado em delta de tempo e mantém a captura de tela isolada em um render target para evitar manter o buffer WebGL ativo. A aplicação é estática e compatível com publicação em hospedagem HTTPS, incluindo GitHub Pages.
=======
# simulador
>>>>>>> 0ba346d9b72214265dac78fcf62eebc15f8d2e89
