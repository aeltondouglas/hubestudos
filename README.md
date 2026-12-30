# 🧬 Mesa de Estudos

![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-publicado-38BDF8?style=for-the-badge)
![PWA](https://img.shields.io/badge/PWA-instalável-10B981?style=for-the-badge)
![Firebase](https://img.shields.io/badge/Firebase-Auth%20%2B%20Firestore-F59E0B?style=for-the-badge)
![Status](https://img.shields.io/badge/status-em%20uso%20ativo-818CF8?style=for-the-badge)

Hub pessoal de estudos para concursos públicos de professor, reunindo em uma única página os editais, o acompanhamento de progresso, questões, flashcards e revisões — no celular, no tablet e no computador.

🌐 **App publicado:** <https://aeltondouglas.github.io/hubestudos/>

> Projeto pessoal e independente, **sem vínculo oficial** com secretarias de educação, bancas organizadoras ou órgãos públicos. Em caso de divergência, vale sempre o edital oficial do concurso.

---

## 📑 Índice

- [Objetivos](#-objetivos)
- [Editais contemplados](#-editais-contemplados)
- [Funcionalidades](#-funcionalidades)
- [Método de estudo incorporado](#-método-de-estudo-incorporado)
- [Como os dados são salvos (e protegidos)](#-como-os-dados-são-salvos-e-protegidos)
- [Acesso rápido](#-acesso-rápido)
- [Publicar a sua cópia](#-publicar-a-sua-cópia)
- [Estrutura do projeto](#-estrutura-do-projeto)
- [Roadmap](#-roadmap)

---

## 🎯 Objetivos

Estudar para concurso com vários editais ao mesmo tempo gera três problemas clássicos: **perder o fio do que já foi feito**, **estudar sem ordem de prioridade** e **repetir os mesmos erros**. A Mesa de Estudos nasceu para resolver exatamente isso:

1. **Transformar editais extensos em roteiros acionáveis** — cada edital vira uma sequência de tópicos com progresso próprio, busca, filtros e um roteiro *"por onde começar"*.
2. **Fechar o ciclo de aprendizagem** — teoria → questões cronometradas → registro do erro e da causa → flashcards dos erros → revisão espaçada, tudo conectado no mesmo lugar.
3. **Priorizar pelo que realmente cai** — frequências reais de provas anteriores (quando existem) e incidência verificada em bancas grandes orientam a ordem de estudo, sem inventar estatísticas.
4. **Não perder progresso nunca mais** — o andamento fica salvo no aparelho e sincronizado na nuvem com login Google, com backup automático diário e exportação manual. Aparelho novo, navegador novo ou troca de celular não apagam nada.
5. **Baixo custo e simplicidade** — uma única página HTML servida pelo GitHub Pages, sem servidor próprio, com PWA instalável para usar como aplicativo.

## 📚 Editais contemplados

O seletor no topo troca entre três frentes, cada uma com checklist, questões, flashcards e progresso **totalmente separados**:

| Frente | Base utilizada | Tópicos |
|---|---|---:|
| **Professor Biologia — SEE/PE** | Cebraspe, Edital nº 1/2021 (prova 2022), com mesclagem genérica da SEE/PB 2025 (sem nenhum aspecto da Paraíba — só Pernambuco) | 136 |
| **Professor Ciências — Vitória de Santo Antão/PE** | Caruaru/PE 2023 (IBAM), adaptado para Vitória: aspectos municipais/regionais e legislação local trocados pela realidade vitoriense, mesclado com editais recentes da área | 63 |
| **Professor Química — SEE/PE** | Cebraspe, Edital nº 1/2021, com mesclagem genérica da SEE/PB 2025 (sem Paraíba) | 93 |

> Itens foram conferidos contra os textos integrais dos editais. Estatísticas de frequência exibidas no app são **reais da prova SEE/PE 2022** onde a banca publicou contagem; o restante é rotulado como incidência/incidência verificada ou recomendação — nunca como fato.

## ✨ Funcionalidades

- **Painel Geral** — percentual do edital, questões feitas, taxa de acerto, ciclos Pomodoro, calendário de dias estudados e gráfico de acertos/erros;
- **Por onde começar** — roteiro ordenado por edital, com o selo "Comece por aqui" e sincronia total com o checklist;
- **Central de Revisão** — fila do dia montada do seu desempenho: flashcards vencidos (repetição espaçada), tópicos concluídos há 14+ dias e erros recentes;
- **Frequência dos Assuntos** — gráficos de Pareto com a incidência real dos assuntos;
- **Acompanhar Edital** — checklist completo com busca, filtro, contador por bloco e painel por tópico (anotação, link e última revisão);
- **Registro de Questões** — desempenho por disciplina no padrão da banca (no Cebraspe, o erro desconta do saldo; ver o resumo na própria aba);
- **Caderno de Erros** — registro com causa do erro (pare vizinho, pegadinha do enunciado, lei/número/ano etc.), Pareto das causas e revisão dos erros abertos;
- **Perguntas Rápidas A–E** — treino relâmpago com dificuldade (fácil/médio/difícil), feedback imediato e explicação; importa pacotes nos mesmos formatos dos flashcards;
- **Flashcards** — criação manual e importação de pacotes prontos (JSON, CSV/TSV, TXT e texto livre), vínculo a tópicos do edital e revisão espaçada (SRS);
- **Simulado Cronometrado** — prova relâmpago montada dos seus flashcards, com correção no padrão da banca do edital e histórico;
- **Laboratório de Redação** — temas do edital, cronômetro, contagem estimada de linhas e rascunhos salvos por edital;
- **Pomodoro** — foco/pausa vinculados a um tópico, com registro dos ciclos;
- **Dicas e Truques** — distratores e pegadinhas das bancas (Cebraspe, IDECAN, FGV, IBAM, ADM&TEC...), incluindo um catálogo de 12 tipos de distrator;
- **Backup completo** — exportar/importar todo o progresso dos três editais em um arquivo JSON, além dos backups automáticos na nuvem.

A interface é responsiva: no celular vira um layout próprio (tabelas em cards, timer e gráficos adaptados); no computador, a lateral desliza com barra de rolagem fina combinando com o tema.

## 🧭 Método de estudo incorporado

O app foi desenhado para um ciclo simples e repetível:

> Teoria (25 min) → resumo de memória fechado (5 min) → 20–25 questões da banca cronometradas → correção procurando **a causa** do erro → flashcards só dos erros → revisão amanhã e em 3–7 dias.

O **Por onde começar** cuida da ordem; o **Caderno de Erros** nomeia a causa; a **Central de Revisão** agenda o retorno. Você só precisa seguir o roteiro do dia.

## ☁️ Como os dados são salvos (e protegidos)

- **No aparelho:** `localStorage` guarda o progresso imediatamente (funciona offline, sem login);
- **Na nuvem (opcional):** com login Google, uma cópia completa dos três editais fica no **Firestore**, no documento `hubProgress/{uid}` — ou seja, **cada conta Google tem seus dados isolados**; compartilhar o app não mistura o progresso de ninguém;
- **Backups automáticos:** uma cópia por dia na subcoleção `backups` (máx. 10), além de backups manuais e backups de segurança criados antes de qualquer restauração/importação;
- **Proteção de primeira sincronização:** em aparelho novo, o app **baixa e confronta a nuvem antes de enviar qualquer coisa**; progresso vazio nunca sobrescreve a nuvem, e a nuvem vazia nunca apaga um aparelho com progresso. Em conflitos, o app mostra as contagens dos dois lados antes de decidir — e guarda a versão substituída em backup;
- **Portabilidade:** o botão **Exportar Backup** baixa um JSON com tudo (os três editais), e **Importar Backup** restaura com conferência das contagens antes de confirmar.

## 🚀 Acesso rápido

1. Abra o app publicado e escolha o edital no topo (Biologia, Ciências ou Química);
2. Comece pela aba **Por onde começar**;
3. Toque em **Entrar com Google** para sincronizar entre aparelhos — ou apenas exporte backups de tempos em tempos;
4. Para instalar como app: menu do navegador → **Instalar aplicativo** (PWA).

## 🛠️ Publicar a sua cópia

O projeto é um site estático: basta publicar os arquivos da raiz no **GitHub Pages**.

1. Crie/forque um repositório e publique: `index.html`, `manifest.webmanifest`, `sw.js`, `icons/`, `.well-known/assetlinks.json` e `.nojekyll`;
2. Crie um projeto grátis no [Firebase](https://firebase.google.com/): ative **Authentication** (provedor Google) e **Firestore Database**;
3. Em `index.html`, substitua a constante `FIREBASE_CONFIG` pelos dados do seu app web;
4. Publique as regras do Firestore abaixo;
5. Em **Authentication → Configurações → Domínios autorizados**, adicione o seu domínio do GitHub Pages (`seu-usuario.github.io`);
6. No Google Cloud Console (APIs e serviços → Credenciais → sua chave de API), em **Restrições do aplicativo → Sites (referenciadores HTTP)**, libere também os domínios do próprio Firebase — `https://SEU_PROJETO.firebaseapp.com/*` e `https://SEU_PROJETO.web.app/*` — além do seu domínio. Sem o `firebaseapp.com`, o retorno do login do Google falha com *"The requested action is invalid"* (já passamos por isso!).

Regras do Firestore utilizadas:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /hubProgress/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
      match /backups/{backupId} {
        allow read, write: if request.auth != null && request.auth.uid == uid;
      }
    }
    match /{document=**} { allow read, write: if false; }
  }
}
```

> ⚠️ A `apiKey` de app web do Firebase é pública por design (ela já está no código publicado) — quem protege os dados são o login Google + as regras acima + a restrição por referenciador. Nunca publique chaves de conta de serviço, senhas ou dados pessoais no repositório.

Para testar localmente, sirva a pasta com qualquer servidor estático (ex.: `python3 -m http.server 8000`) e acesse `http://localhost:8000` — o `localhost` já é domínio autorizado padrão no Firebase.

## 📁 Estrutura do projeto

```
hubestudos/
├── index.html                  # o app completo (HTML + CSS + JS em arquivo único)
├── manifest.webmanifest        # metadados do PWA instalável
├── sw.js                       # service worker (cache do app shell; HTML sempre busca na rede)
├── icons/                      # ícones 192 / 512 / maskable do PWA
├── .well-known/assetlinks.json # vínculo do app Android (TWA) — ver roadmap
└── .nojekyll                   # publicado como está, sem processamento do Jekyll
```

## 🗺️ Roadmap

- [x] Três hubs de edital com progresso independente e mesclagens conferidas item a item;
- [x] Login Google + sincronização Firestore com trava contra sobrescrita em aparelho novo;
- [x] Backups automáticos diários na nuvem + exportação/importação em JSON;
- [x] Flashcards com importação e repetição espaçada; Perguntas Rápidas A–E;
- [x] Roteiro "Por onde começar", Caderno de Erros, Central de Revisão e simulado cronometrado;
- [x] Interface completa para celular e desktop; PWA instalável;
- [ ] APK instalável via TWA (mesmo app publicado, atualizado sozinho) para compartilhar com quem estuda junto; (trabalhando nisso)
- [ ] Novos concursos/editais como hubs adicionais, mantendo o progresso dos atuais. (trabalhando nisso)

---

Feito para estudar melhor, com menos energia gasta procurando onde parei. Projeto pessoal que pode ser adaptado à sua realidade. Bons estudos! 🧬
