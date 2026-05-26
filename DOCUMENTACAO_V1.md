# Documentação Funcional e de Regras de Negócio — Marketing OS (V1)

Bem-vindo à documentação oficial da **Versão 1 (V1)** do Marketing OS, uma plataforma leve, visual e focada na eficiência para a gestão e acompanhamento de projetos e tarefas de marketing.

Este documento consolida as decisões tomadas, a listagem de páginas finais mantidas para esta fase e todas as regras de negócio implementadas.

---

## 1. Visão Geral e Objetivos do Projeto (V1)
Visando colocar no ar uma **versão enxuta (V1)**, robusta e perfeitamente operacional antes de escalar com novos recursos complementares, o Marketing OS foi otimizado para focar essencialmente na gestão ágil de projetos e na visualização individualizada de tarefas.

### Principais Objetivos da V1:
* **Foco no Essencial**: Redução do ruído visual e de ferramentas adicionais desnecessárias para este momento.
* **Autonomia e Clareza**: Permitir que cada colaborador do time veja suas metas de forma rápida e clara.
* **Simulação de Multiusuário**: Um ambiente simulado que simula a experiência de login personalizado de forma fluida.
* **Redução de Ruído Visual**: Foco total na usabilidade, tipografia nítida e design limpo.

---

## 2. Estrutura de Páginas Ativas
A V1 é estruturada em **3 visões principais**, mapeadas dinamicamente no menu lateral (`MainLayout`):

1. **Dashboard (Página Inicial `["/"]`)**: Central de inteligência de alta performance individualizada.
2. **Projetos (`["/projects"]`)**: Catálogo visual de projetos categorizados por áreas, com acompanhamento de progresso e detalhamento de metas individuais `/projects/:id`.
3. **Tarefas (`["/tasks"]`)**: Quadro operacional de tarefas no formato de lista e visão Kanban integrada.

---

## 3. Diretrizes de Personalização e Multiusuário (Simulado)
Para suportar o requisito de múltiplos colaboradores visualizarem seus painéis personalizados, a V1 implementa uma infraestrutura intuitiva de autenticação simulada:

### Regras de Negócio e Comportamento:
* **Usuário Ativo de Teste**: O aplicativo conta com o State Manager (`AppContext`) que rastreia dinamicamente o `currentUser` logado.
* **Troca Rápida de Perfil (Sandbox)**:
  * No rodapé do menu lateral, é exibido o avatar e nome do usuário ativo.
  * **Clique para Alternar**: O usuário pode clicar diretamente em seu perfil no rodapé do menu lateral. Esta ação circula dinamicamente pelos colaboradores simulados (`MOCK_USERS`), operando a re-renderização instantânea e personalizada do aplicativo.
* **Sincronismo Operacional**: Ao trocar de perfil, as páginas de **Dashboard**, **Planejamento Diário** e **Painéis Operacionais** mostram estritamente os dados relacionados àquele colaborador selecionado.

---

## 4. Regras de Negócio do Dashboard (Preenchimento Automático)
O Dashboard foi totalmente reestruturado para atuar como o cockpit individual do colaborador. Todas as informações contidas nele são calculadas e preenchidas de forma 100% automática a partir do banco de dados compartilhado.

```
+-------------------------------------------------------------+
|               "Bom dia, [Nome]!" + Frase de Ação            |
+------------------------------+------------------------------+
|     PRIORIDADES DO DIA       |     PONTOS DE ATENÇÃO        |
|  (Atribuídas a mim e hoje)   |  (Atribuídas a mim atrasadas)|
|                              |                              |
+------------------------------+------------------------------+
|                MARCOS PRÓXIMOS (ROADMAP)                    |
|             (Visão geral coletiva do time)                  |
+-------------------------------------------------------------+
```

### 1ª Seção: Saudação Dinâmica
* **Mensagem**: `Bom dia, [Nome Primeiro Usuário] + Frase de Ação`.
* **Frase de Ação**: Uma seleção rotativa e dinâmica de gatilhos motivacionais de alta performance para inspirar o time. Ex: *"Vamos conquistar o dia!"* ou *"Dia de alta performance pela frente."*

### 2ª Seção: Prioridades de Hoje (Individual)
* **Preenchimento Automático**: Filtra as tarefas registradas cujo prazo de conclusão (`dueDate`) coincide exatamente com a data operacional do dia (`2026-04-17`) **E** que estejam atribuídas ao usuário logado (`task.assignedTo` inclui `currentUser.id`) **E** que não estejam concluídas (`status !== 'done'`).
* **Limite**: Exibe até as 3 primeiras prioridades mapeadas para o dia corrente.
* **Estado Vazio**: Se o colaborador não tiver tarefas para o dia atual, um estado de sucesso visual é exibido informando que tudo foi concluído.

### 3ª Seção: Pontos de Atenção (Individual)
* **Preenchimento Automático**: Mapeia todas as tarefas da base que foram designadas àquele colaborador logado (`assignedTo` ativo), cujo status de conclusão não seja "done", e que a data de vencimento (`dueDate`) seja **menor/anterior** à data atual de referência.
* **Fórmula de Atraso**: `dueDate < DATA_ATUAL`.
* **Comportamento**: Alerta de forma destacada, com tags em vermelho, as pendências prioritárias do usuário para impedir gargalos operacionais no time.

### 4ª Seção: Eventos Próximos (Coletivo do Roadmap)
* **Preenchimento Automático (Visão Coletiva)**: Mostra as datas e entregas finais dos projetos gerais da equipe que estão pendentes.
* **Comportamento**: Filtra os projetos cuja data final (`endDate`) seja maior ou igual à data operacional corrente, ordenando-os de forma crescente do prazo mais próximo ao mais distante.
* **Exibição**: Apresenta de forma compacta e direta os dias restantes para o prazo limite de cada entrega principal da empresa, promovendo o alinhamento de roadmap macro.

---

## 5. Regras de Negócio de Projetos
* **Mapeamento de Cores e Estilos**: Cada projeto obedece à cor de sua respectiva Área (Social Media, Performance, Design, Conteúdo).
* **Progresso Dinâmico**: Barra de percentual visível de `0` a `100%`, calculando dinamicamente o status da entrega.
* **Acompanhamento de Metas**: O detalhe do projeto (`/projects/:id`) fornece a listagem das tarefas associadas, permitindo monitoramento focal pelo coordenador.

---

## 6. Regras de Negócio de Tarefas
* **Gerenciamento Unificado**: Oferece visões intercambiáveis entre Lista (limpa e densa para auditoria rápida) e Kanban (organização drag-and-drop dinâmica baseada nas raias operacionais).
* **Filtros e Mecanismo de Busca**: Filtra tarefas em tempo real por termos de digitação livre ou filtros refinados de status.
* **Adição Facilitada**: Formulário de inclusão inline de novas tarefas no topo da página, minimizando o atrito de usabilidade e registrando o criador automaticamente no escopo do usuário ativo.

---

## 7. Próximos Passos (Próximas Sprints definidas para V2)
Após a homologação e validação de usabilidade da V1, as seguintes ferramentas poderão ser progressivamente reintroduzidas ao painel:
1. **Ritual de Planejamento Diário e Semanal**: Módulo focado na delegação de prioridades, adiações com um clique ("Adiar para amanhã") e criação detalhada de rotinas diárias por área.
2. **Módulo de Métricas e Performance**: Dashboard analítico contendo relatórios, gráficos gerenciais baseados em dados reais do time, análise de sprints e taxas de conclusão por colaborador.
3. **Persistência em Banco de Dados**: Conectores para persistência durável de estados em banco de dados ou backend, garantindo que as modificações e inclusões sejam gravadas além do escopo da sessão local do navegador.
