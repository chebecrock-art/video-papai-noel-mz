(function () {
  "use strict";

  const PAYMENT_NUMBER = "870368811";
  const ACCOUNT_HOLDER = "Marta Manuel Chirindza";
  const WHATSAPP_NUMBER_INTL = "258870368811";

  const PRICE_SINGLE = 300;
  const PRICE_ADDITIONAL_CHILD = 100;

  // Audience-specific quiz content (tailored for children, groups, teens & adults)
  const AUDIENCE_DATA = {
    crianca: {
      label: "Uma criança",
      nameTitle: "Qual é o nome da criança?",
      nameSubtitle: "Digite o nome como ela é chamada em casa.",
      namePlaceholder: "Ex.: Alice, Mateus…",
      ageTitle: (name) => `Quantos anos ${name} vai ter neste Natal?`,
      ageSubtitle: "O Pai Natal comenta como cresceu.",
      senderTitle: "Em nome de quem o vídeo vai ser enviado?",
      senderSubtitle: (name) => `O Pai Natal conta que essa pessoa escreveu para ele contando sobre ${name}.`,
      prideTitle: (name) => `Qual foi o maior motivo de orgulho que ${name} deu este ano?`,
      prideSubtitle: "O Pai Natal vai elogiar.",
      agreementTitle: (name) => `Que combinado o Pai Natal faz com ${name}?`,
      agreementSubtitle: "“Agora, uma coisa muito importante! No ano que vem…”",
      senders: [
        ["Mamãe", "a sua mamãe", "f", "na sua mamãe"],
        ["Papai", "o seu papai", "m", "no seu papai"],
        ["Mamãe e papai", "a mamãe e o papai", "p", "na mamãe e no papai"],
        ["Vovó", "a sua vovó", "f", "na sua vovó"],
        ["Vovô", "o seu vovô", "m", "no seu vovô"],
        ["Vovó e vovô", "a vovó e o vovô", "p", "na vovó e no vovô"],
        ["Madrinha", "a sua madrinha", "f", "na sua madrinha"],
        ["Padrinho", "o seu padrinho", "m", "no seu padrinho"],
        ["Titia", "a sua titia", "f", "na sua titia"],
        ["Titio", "o seu titio", "m", "no seu titio"],
        ["Bisavó", "a sua bisavó", "f", "na sua bisavó"],
        ["Bisavô", "o seu bisavô", "m", "no seu bisavô"],
        ["A família toda", "a sua família toda", "p", "em toda a sua família"],
      ],
      pride: [
        "Aprendeu a ler",
        "Escreve o próprio nome",
        "Anda de bicicleta",
        "Tirou as rodinhas",
        "Aprendeu a nadar",
        "Deu tchau para a chupeta",
        "Deu tchau para a fralda",
        "Dorme na própria caminha",
        "Escola nova com coragem",
        "Fez amigos novos",
        "Se esforçou na escola",
        "Ajudou em casa",
        "Dividiu os brinquedos",
        "Recebeu o bebê da família",
        "Passou de ano",
        "Ganhou uma medalha",
        "Coração enorme",
        "Fez todo mundo sorrir",
      ],
      agreements: [
        "escovar os dentes todo dia",
        "guardar os brinquedos depois de brincar",
        "obedecer a mamãe e o papai",
        "dormir na hora certa",
        "comer frutas e verduras",
        "tomar banho sem reclamar",
        "ajudar em casa",
        "pedir por favor e agradecer",
        "fazer a lição de casa com capricho",
        "dividir os seus brinquedos",
        "usar menos o telemóvel e o tablet",
        "ler um livrinho antes de dormir",
        "ter paciência com os seus irmãos",
        "falar sempre a verdade",
      ],
      ageScriptLine: (age) =>
        `Você já está com ${age === 0 ? "quase um aninho" : `${age} anos`}! Como você cresceu!`,
      agreementScriptLine: (text) =>
        `Agora, uma coisa muito importante! No ano que vem, você vai <b>${escapeHtml(text)}</b>. Combinado?`,
    },

    grupo: {
      label: "Grupo / família",
      nameTitle: (count) => `Quais são os nomes das ${count} pessoas?`,
      nameSubtitle: "Digite cada nome como é chamado em casa ou na família.",
      namePlaceholder: (idx) => `Nome da ${idx + 1}ª pessoa`,
      ageTitle: (name) => `Quantos anos ${name} têm?`,
      ageSubtitle: "",
      senderTitle: "Em nome de quem o vídeo vai ser enviado?",
      senderSubtitle: (name) => `O Pai Natal conta que essa pessoa escreveu falando com carinho sobre ${name}.`,
      prideTitle: (name) => `Qual foi o maior motivo de orgulho de ${name} este ano?`,
      prideSubtitle: "O Pai Natal vai elogiar o grupo todo.",
      agreementTitle: (name) => `Que combinado o Pai Natal faz com ${name}?`,
      agreementSubtitle: "“Agora, uma coisa muito importante! No ano que vem…”",
      groupNames: [
        "Querida família",
        "Queridos filhos",
        "Queridos irmãos",
        "Queridos primos",
        "Queridos netinhos",
        "Queridos sobrinhos",
        "Queridas crianças",
        "Queridos afilhados",
      ],
      senders: [
        ["Mamãe", "a mamãe", "f", "na mamãe"],
        ["Papai", "o papai", "m", "no papai"],
        ["Mamãe e papai", "a mamãe e o papai", "p", "na mamãe e no papai"],
        ["Vovó", "a vovó", "f", "na vovó"],
        ["Vovô", "o vovô", "m", "no vovô"],
        ["Vovó e vovô", "a vovó e o vovô", "p", "na vovó e no vovô"],
        ["Filho / Filha", "o seu filho", "m", "no vosso filho"],
        ["Irmão / Irmã", "o irmão ou a irmã", "m", "nos vossos irmãos"],
        ["Madrinha", "a madrinha", "f", "na madrinha"],
        ["Padrinho", "o padrinho", "m", "no padrinho"],
        ["Titia / Titio", "a titia e o titio", "p", "nos tios"],
        ["Alguém especial", "alguém muito especial", "s", "em quem ama vocês"],
        ["A família toda", "toda a família", "p", "em toda a família"],
      ],
      pride: [
        "Se esforçaram na escola",
        "Ajudaram em casa",
        "Dividiram as coisas",
        "Cuidaram uns dos outros",
        "Fizeram amigos novos",
        "Passaram de ano",
        "Tiraram boas notas",
        "Aprenderam coisas novas",
        "Foram muito corajosos",
        "Superaram um ano difícil",
        "Encheram a casa de alegria",
        "Têm um coração enorme",
        "Fizeram a família sorrir",
        "Mantiveram a união",
      ],
      agreements: [
        "ajudar mais em casa",
        "cuidar bem uns dos outros",
        "estudar e correr atrás dos sonhos",
        "respeitar sempre os mais velhos",
        "guardar os brinquedos depois de brincar",
        "dormir na hora certa",
        "comer frutas e verduras",
        "dividir as coisas sem brigar",
        "usar menos o telemóvel",
        "pedir por favor e agradecer",
        "falar sempre a verdade",
        "continuar sendo muito unidos",
      ],
      ageScriptLine: () => "",
      agreementScriptLine: (text) =>
        `Agora, uma coisa muito importante! No ano que vem, vocês vão <b>${escapeHtml(text)}</b>. Combinado?`,
    },

    adolescente: {
      label: "Um adolescente",
      nameTitle: "Qual é o nome do(a) adolescente?",
      nameSubtitle: "Digite o nome como ele(a) é chamado(a) em casa ou pelos amigos.",
      namePlaceholder: "Ex.: Tiago, Sara…",
      ageTitle: (name) => `Quantos anos ${name} faz neste Natal?`,
      ageSubtitle: "O Pai Natal reconhece a nova fase e o amadurecimento.",
      senderTitle: "Em nome de quem o vídeo vai ser enviado?",
      senderSubtitle: (name) => `O Pai Natal conta que essa pessoa escreveu falando sobre ${name}.`,
      prideTitle: (name) => `Qual foi a maior conquista de ${name} este ano?`,
      prideSubtitle: "Escolha o motivo de orgulho que o Pai Natal vai elogiar.",
      agreementTitle: (name) => `Que conselho ou combinado o Pai Natal deixa para ${name}?`,
      agreementSubtitle: "Uma mensagem marcante para o próximo ano.",
      senders: [
        ["Mamãe", "a sua mamãe", "f", "na sua mamãe"],
        ["Papai", "o seu papai", "m", "no seu papai"],
        ["Mamãe e papai", "a mamãe e o papai", "p", "na mamãe e no papai"],
        ["Vovó", "a sua vovó", "f", "na sua vovó"],
        ["Vovô", "o seu vovô", "m", "no seu vovô"],
        ["Vovó e vovô", "a vovó e o vovô", "p", "na vovó e no vovô"],
        ["Irmão / Irmã", "o seu irmão", "m", "em quem cresceu contigo"],
        ["Madrinha", "a sua madrinha", "f", "na sua madrinha"],
        ["Padrinho", "o seu padrinho", "m", "no seu padrinho"],
        ["Titia / Titio", "os seus tios", "p", "nos seus tios"],
        ["Melhor amigo(a)", "uma grande amizade", "f", "nessa amizade especial"],
        ["Namorado(a)", "o seu amor", "m", "no seu amor"],
        ["A família toda", "toda a sua família", "p", "em toda a sua família"],
      ],
      pride: [
        "Passou de ano",
        "Se esforçou nos estudos",
        "Tirou boas notas",
        "Evoluiu no desporto",
        "Fez novos amigos",
        "Ajudou mais em casa",
        "Mostrou mais maturidade",
        "Aprendeu uma habilidade nova",
        "Correu atrás dos sonhos",
        "Teve coragem nos desafios",
        "Conquistou um objetivo",
        "Superou um ano difícil",
        "Apoiou a família",
        "Fez todo mundo sorrir",
        "Tem um coração enorme",
        "Nunca desistiu",
      ],
      agreements: [
        "focar nos estudos e no futuro",
        "usar menos o telemóvel",
        "dormir melhor e mais cedo",
        "ajudar mais em casa sem precisar pedir",
        "ter mais paciência com a família",
        "praticar desporto regularmente",
        "cuidar melhor da saúde",
        "ler mais livros",
        "correr atrás dos teus sonhos",
        "poupar melhor o dinheiro",
        "ser mais organizado(a)",
        "manter sempre as boas amizades",
      ],
      ageScriptLine: (age) =>
        `Você já está com ${age} anos! Está se tornando uma pessoa incrível!`,
      agreementScriptLine: (text) =>
        `No ano que vem, lembre-se deste combinado especial: <b>${escapeHtml(text)}</b>. Combinado?`,
    },

    adulto: {
      label: "Um adulto",
      nameTitle: "Qual é o nome da pessoa?",
      nameSubtitle: "Digite o nome ou apelido como quer que o Pai Natal chame (ex.: Carlos, Mariana, Tia Rosa).",
      namePlaceholder: "Ex.: Carlos, Mariana…",
      ageTitle: (name) => `Qual é a idade de ${name}?`,
      ageSubtitle: "O Pai Natal adapta o tom da mensagem para a idade real.",
      senderTitle: "Quem está enviando esta homenagem?",
      senderSubtitle: (name) => `O Pai Natal dirá que essa pessoa escreveu contando sobre ${name}.`,
      prideTitle: (name) => `O que mais te orgulha em ${name} este ano?`,
      prideSubtitle: "Escolha uma conquista ou qualidade real para o Pai Natal destacar.",
      agreementTitle: (name) => `Que desejo ou desafio de ano novo o Pai Natal deixa para ${name}?`,
      agreementSubtitle: "Um conselho leve, carinhoso e à altura de um adulto.",
      senders: [
        ["Esposo / Marido", "o seu marido", "m", "no seu marido"],
        ["Esposa / Mulher", "a sua esposa", "f", "na sua esposa"],
        ["Namorado(a)", "o seu amor", "m", "no seu amor"],
        ["Filho(a)", "o seu filho", "m", "no seu filho"],
        ["Os filhos", "os seus filhos", "p", "nos seus filhos"],
        ["Mãe", "a sua mãe", "f", "na sua mãe"],
        ["Pai", "o seu pai", "m", "no seu pai"],
        ["Os pais", "os seus pais", "p", "nos seus pais"],
        ["Irmão / Irmã", "o seu irmão ou irmã", "m", "no seu irmão ou irmã"],
        ["Amigo(a)", "um grande amigo", "m", "nessa grande amizade"],
        ["Prima(o)", "a família", "f", "em quem te estima tanto"],
        ["Colegas de trabalho", "os seus colegas", "p", "nos seus colegas"],
        ["Toda a família", "toda a sua família", "p", "em toda a sua família"],
        ["Alguém especial", "alguém muito especial", "s", "em alguém muito especial"],
      ],
      pride: [
        "Trabalhou duro o ano todo",
        "Cuidou muito bem da família",
        "Superou grandes desafios",
        "Conquistou um novo emprego",
        "Fez o negócio crescer",
        "Realizou um grande sonho",
        "Concluiu os estudos",
        "Evoluiu na carreira",
        "Nunca desistiu dos objetivos",
        "Sempre esteve presente",
        "Espalhou alegria por onde passou",
        "Cuidou de quem ama",
        "Teve muita fé e coragem",
        "Ajudou muita gente",
        "Fez a diferença neste ano",
        "Tem um coração gigante",
      ],
      agreements: [
        "descansar mais e cuidar da saúde",
        "separar mais tempo para a família",
        "celebrar mais as próprias conquistas",
        "realizar aquela viagem planeada",
        "avançar naquele grande projecto",
        "poupar e investir no futuro",
        "sorrir mais e stressar menos",
        "praticar mais exercício físico",
        "aproveitar os pequenos momentos",
        "continuar espalhando bondade",
        "dizer mais vezes “eu te amo”",
        "priorizar a própria paz e felicidade",
      ],
      ageScriptLine: (age) =>
        `Com ${age} anos, quanta história bonita e quanta força você já construiu!`,
      agreementScriptLine: (text) =>
        `Para o novo ano, deixo um pedido especial: lembre-se de <b>${escapeHtml(text)}</b>. Combinado?`,
    },
  };

  const LEGAL_CONTENT = {
    termos: {
      title: "Termos de uso",
      body: `
        <p>O <strong>Vídeo do Pai Natal</strong> é um serviço digital de entretenimento personalizado criado a partir das respostas fornecidas no quiz, utilizando inteligência artificial.</p>
        <p><strong>Valores e pagamento:</strong> Os pagamentos são efectuados em Meticais (MT) via <strong>M-Pesa</strong> ou <strong>e-Mola</strong> para o número <strong>870368811</strong> (Titular: <strong>${ACCOUNT_HOLDER}</strong>). O envio do vídeo inicia após a confirmação do comprovativo no WhatsApp.</p>
        <p><strong>Entrega:</strong> O vídeo personalizado é enviado no WhatsApp informado no pedido em dois formatos (horizontal para TV e vertical para telemóvel).</p>
        <p><strong>Atendimento:</strong> Para dúvidas ou suporte, contacte o nosso WhatsApp oficial: <a href="https://wa.me/${WHATSAPP_NUMBER_INTL}" target="_blank" rel="noopener noreferrer" class="wa-inline-link">${PAYMENT_NUMBER}</a>.</p>
      `,
    },
    privacidade: {
      title: "Política de privacidade",
      body: `
        <p>Respeitamos a privacidade da sua família. As informações fornecidas no quiz (nome, idade, remetente, motivo de orgulho e combinado) são utilizadas exclusivamente para produzir o vídeo personalizado encomendado.</p>
        <p>O seu número de WhatsApp é usado apenas para confirmar o comprovativo de pagamento (M-Pesa ou e-Mola) e entregar os ficheiros finais do vídeo.</p>
        <p>Não partilhamos os seus dados pessoais com terceiros para fins comerciais. Utilizamos o Pixel da Meta para medir visitas e o desempenho dos nossos anúncios (sem enviar nomes ou respostas pessoais do quiz).</p>
        <p>Para solicitar suporte ou remoção dos seus dados, fale connosco pelo WhatsApp <a href="https://wa.me/${WHATSAPP_NUMBER_INTL}" target="_blank" rel="noopener noreferrer" class="wa-inline-link">${PAYMENT_NUMBER}</a>.</p>
      `,
    },
  };

  // DOM references
  const landingView = document.getElementById("landing-view");
  const quizView = document.getElementById("quiz-view");
  const quizCard = document.getElementById("quiz-card");
  const quizProgressBar = document.getElementById("quiz-progress-bar");
  const quizBackBtn = document.getElementById("quiz-back-btn");
  const heroVideo = document.getElementById("hero-video");
  const heroUnmuteBtn = document.getElementById("hero-unmute-btn");
  const legalModal = document.getElementById("legal-modal");
  const legalModalTitle = document.getElementById("legal-modal-title");
  const legalModalBody = document.getElementById("legal-modal-body");
  const legalModalClose = document.getElementById("legal-modal-close");

  // State
  const state = {
    stepIndex: 0,
    showMoreQtd: false,
    moreQtdValue: "4",
    customAgeValue: "",
    payMethod: "mpesa", // "mpesa" | "emola"
    buyerName: "",
    txRef: "",
    copiedNumber: false,
    proofSent: false,
    answers: {
      publico: undefined,
      qtd: undefined,
      nomes: [""],
      grupoNome: undefined,
      idade: undefined,
      remetente: undefined,
      despedida: undefined,
      orgulho: undefined,
      combinado: undefined,
      whatsapp: "",
    },
  };

  let assemblingTimer = null;

  // Helpers
  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getAudienceKey() {
    return state.answers.publico && AUDIENCE_DATA[state.answers.publico]
      ? state.answers.publico
      : "crianca";
  }

  function getCfg() {
    return AUDIENCE_DATA[getAudienceKey()];
  }

  function findSenderInfo(label) {
    const cfg = getCfg();
    return cfg.senders.find((s) => s[0] === label) || null;
  }

  function calculatePriceMT(publico, qtd) {
    if (publico === "grupo") {
      const count = Number.isInteger(qtd) && qtd >= 2 ? qtd : 2;
      return PRICE_SINGLE + (count - 1) * PRICE_ADDITIONAL_CHILD;
    }
    return PRICE_SINGLE;
  }

  function formatMT(amount) {
    return `${amount} MT`;
  }

  function getSteps() {
    const steps = ["publico"];
    if (state.answers.publico === "grupo") {
      steps.push("qtd");
      steps.push((state.answers.qtd ?? 2) >= 4 ? "grupoNome" : "nomes");
    } else {
      steps.push("nomes", "idade");
    }
    steps.push("remetente", "despedida", "orgulho", "combinado", "whatsapp", "montando", "resumo");
    return steps;
  }

  function getDisplayName() {
    const { publico, qtd, grupoNome, nomes } = state.answers;
    if (publico === "grupo") {
      if ((qtd ?? 2) >= 4) return grupoNome || "a família";
      return nomes.filter((n) => n.trim()).join(" e ");
    }
    return (nomes[0] || "").trim() || (publico === "adulto" ? "essa pessoa especial" : "a criança");
  }

  function formatMozPhone(raw) {
    const digits = raw.replace(/\D/g, "").slice(0, 12);
    if (digits.startsWith("258")) {
      const local = digits.slice(3, 12);
      if (!local) return "+258";
      if (local.length <= 2) return `+258 ${local}`;
      if (local.length <= 5) return `+258 ${local.slice(0, 2)} ${local.slice(2)}`;
      return `+258 ${local.slice(0, 2)} ${local.slice(2, 5)} ${local.slice(5)}`;
    }
    const local = digits.slice(0, 9);
    if (local.length <= 2) return local;
    if (local.length <= 5) return `${local.slice(0, 2)} ${local.slice(2)}`;
    return `${local.slice(0, 2)} ${local.slice(2, 5)} ${local.slice(5)}`;
  }

  function isValidMozPhone(formatted) {
    const digits = formatted.replace(/\D/g, "");
    return digits.length >= 9;
  }

  function getFarewellAbraco(senderInfo, isGroup, isAdult) {
    const target = senderInfo ? senderInfo[3] : isGroup ? "em quem ama vocês" : "em quem te ama";
    if (isAdult) {
      return `Mande um abraço bem forte ${target} por mim. O Pai Natal admira muito você!`;
    }
    return `Dá um abraço bem apertado ${target}. O Pai Natal gosta muito de ${isGroup ? "vocês" : "você"}!`;
  }

  function getFarewellLonge(senderInfo, isGroup, isAdult) {
    const who = senderInfo ? senderInfo[1] : "quem te ama";
    const pluralSender = senderInfo?.[2] === "p";
    const lovesVerb = pluralSender ? "amam" : "ama";
    const targetPronoun = isGroup ? "vocês" : "você";
    if (isAdult) {
      return `Saiba que, mesmo de longe, ${who} ${lovesVerb} muito ${targetPronoun} e tem um carinho enorme por tudo o que você é.`;
    }
    return `Saiba que, mesmo de longe, ${who} ${lovesVerb} muito ${targetPronoun} e não ${pluralSender ? "param" : "para"} de pensar em ${targetPronoun}.`;
  }

  function buildWhatsAppProofUrl() {
    const a = state.answers;
    const isGroup = a.publico === "grupo";
    const price = calculatePriceMT(a.publico ?? "crianca", isGroup ? a.qtd ?? 2 : undefined);
    const methodLabel = state.payMethod === "mpesa" ? "M-Pesa" : "e-Mola";
    const nameLabel = getDisplayName();
    const tipoLabel =
      a.publico === "grupo"
        ? `Grupo / Família (${a.qtd ?? 2} pessoas)`
        : a.publico === "adulto"
        ? "Adulto"
        : a.publico === "adolescente"
        ? "Adolescente"
        : "Uma criança";

    const lines = [
      "Olá! Acabei de fazer o pagamento do *Vídeo personalizado do Pai Natal* e estou a enviar o *comprovativo*! 🎅",
      "",
      `*Pagamento:* ${methodLabel}`,
      `*Valor:* ${price} MT`,
      `*Número pago:* ${PAYMENT_NUMBER} (${ACCOUNT_HOLDER})`,
    ];

    if (state.txRef.trim()) {
      lines.push(`*Ref./ID da transação:* ${state.txRef.trim()}`);
    }
    if (state.buyerName.trim()) {
      lines.push(`*Nome do comprador:* ${state.buyerName.trim()}`);
    }

    lines.push(
      `*WhatsApp para receber o vídeo:* ${a.whatsapp}`,
      "",
      "*Detalhes da personalização:*",
      `• Tipo: ${tipoLabel}`,
      `• Nome(s) no vídeo: ${nameLabel}`
    );

    if (a.idade !== undefined) {
      lines.push(`• Idade: ${a.idade === 0 ? "Menos de 1 ano" : `${a.idade} anos`}`);
    }
    if (a.remetente) {
      lines.push(`• Enviado por: ${a.remetente}`);
    }
    if (a.despedida) {
      lines.push(`• Despedida: ${a.despedida === "longe" ? "Mesmo de longe" : "Com um abraço"}`);
    }
    if (a.orgulho) {
      lines.push(`• Motivo de orgulho: ${a.orgulho}`);
    }
    if (a.combinado) {
      lines.push(`• Combinado / Desejo: ${a.combinado}`);
    }

    lines.push("", "(Vou anexar o comprovativo de pagamento logo abaixo.)");

    const text = encodeURIComponent(lines.join("\n"));
    return `https://wa.me/${WHATSAPP_NUMBER_INTL}?text=${text}`;
  }

  function copyToClipboard(text, onDone) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(onDone)
        .catch(() => fallbackCopy(text, onDone));
    } else {
      fallbackCopy(text, onDone);
    }
  }

  function fallbackCopy(text, onDone) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    try {
      document.execCommand("copy");
    } catch (_) {
      // ignore
    }
    document.body.removeChild(ta);
    onDone();
  }

  // Meta Pixel helper (safe when ad blockers prevent fbq from loading)
  let checkoutPixelSent = false;
  function trackPixel(eventName, params) {
    try {
      if (typeof window.fbq === "function") {
        window.fbq("track", eventName, params || {});
      }
    } catch (_) {
      // ignore pixel errors
    }
  }

  // View Switching
  function openQuiz() {
    landingView.classList.add("hidden");
    quizView.classList.remove("hidden");
    if (heroVideo && !heroVideo.paused) {
      heroVideo.muted = true;
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    if (window.location.hash !== "#quiz") {
      history.pushState({ view: "quiz" }, "", "#quiz");
    }
    checkoutPixelSent = false;
    trackPixel("ViewContent", { content_name: "Quiz Video Pai Natal", currency: "MZN" });
    renderQuizStep();
  }

  function closeQuiz() {
    if (assemblingTimer) {
      clearTimeout(assemblingTimer);
      assemblingTimer = null;
    }
    quizView.classList.add("hidden");
    landingView.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "instant" });
    if (window.location.hash === "#quiz") {
      history.pushState({ view: "landing" }, "", window.location.pathname + window.location.search);
    }
  }

  // Step Helpers
  function setAnswersAndAdvance(patch, advance = true) {
    state.answers = { ...state.answers, ...patch };
    if (advance) {
      state.stepIndex += 1;
      state.proofSent = false;
      window.scrollTo({ top: 0, behavior: "smooth" });
      renderQuizStep();
    }
  }

  function renderHeaderHtml(title, subtitle) {
    return `
      <div class="mb-6 text-center">
        <p aria-hidden="true" class="mb-2 text-2xl">🎄</p>
        <h1 class="text-2xl font-black leading-tight text-xmas-dark sm:text-[1.7rem]">${escapeHtml(title)}</h1>
        ${subtitle ? `<p class="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">${escapeHtml(subtitle)}</p>` : ""}
      </div>
    `;
  }

  function renderOptionBtn(label, opts = {}) {
    const subHtml = opts.sub
      ? `<span class="mt-0.5 block text-sm font-medium leading-snug text-muted-foreground">${escapeHtml(opts.sub)}</span>`
      : "";
    const activeCls = opts.active ? "border-xmas bg-xmas/5" : "border-border";
    const attrs = Object.entries(opts.data || {})
      .map(([k, v]) => `data-${k}="${escapeHtml(v)}"`)
      .join(" ");
    return `
      <button type="button" ${attrs} class="quiz-option-btn flex w-full items-center gap-3 rounded-2xl border-2 bg-card px-4 py-3.5 text-left font-extrabold ${activeCls}">
        <span class="min-w-0 flex-1">${escapeHtml(label)}${subHtml}</span>
        <span aria-hidden="true" class="quiz-option-chevron grid size-7 shrink-0 place-items-center rounded-full bg-cream text-xmas transition-colors">›</span>
      </button>
    `;
  }

  function renderContinueBtn(id, disabled, label = "Continuar") {
    return `
      <button id="${id}" type="button" ${disabled ? "disabled" : ""} class="btn-santa-3d mt-6 w-full rounded-2xl bg-santa py-4 text-lg font-extrabold text-primary-foreground disabled:opacity-40 disabled:shadow-none">
        ${escapeHtml(label)} →
      </button>
    `;
  }

  // Main Quiz Renderer
  function renderQuizStep() {
    if (assemblingTimer) {
      clearTimeout(assemblingTimer);
      assemblingTimer = null;
    }

    const steps = getSteps();
    if (state.stepIndex >= steps.length) state.stepIndex = steps.length - 1;
    if (state.stepIndex < 0) state.stepIndex = 0;

    const step = steps[state.stepIndex];
    const progressDenom = Math.max(1, steps.length - 2);
    const pct = Math.min(100, Math.round((state.stepIndex / progressDenom) * 100));
    quizProgressBar.style.width = `${pct}%`;

    quizBackBtn.classList.toggle("invisible", step === "montando");

    const cfg = getCfg();
    const audienceKey = getAudienceKey();
    const name = getDisplayName();
    const isGroup = audienceKey === "grupo";
    const isAdult = audienceKey === "adulto";
    const senderInfo = findSenderInfo(state.answers.remetente);

    quizCard.classList.remove("quiz-step-enter");
    void quizCard.offsetWidth; // trigger reflow for smooth animation
    quizCard.classList.add("quiz-step-enter");

    if (step === "publico") {
      quizCard.innerHTML = `
        ${renderHeaderHtml("Para quem é o vídeo do Pai Natal?", "O vídeo é totalmente adaptado para a idade e o perfil de quem vai receber.")}
        <div class="space-y-3">
          ${renderOptionBtn("👧 Uma criança", { sub: "Mensagem mágica e divertida (0 a 12 anos)", data: { publico: "crianca" } })}
          ${renderOptionBtn("👨‍👧‍👦 Irmãos, primos ou família", { sub: "Um vídeo especial para várias pessoas juntas", data: { publico: "grupo" } })}
          ${renderOptionBtn("🧑 Um adulto", { sub: "Opções e mensagens pensadas para adultos (18+)", data: { publico: "adulto" } })}
          ${renderOptionBtn("🧒 Um adolescente", { sub: "Tom jovem, conquistas e metas reais (13 a 17 anos)", data: { publico: "adolescente" } })}
        </div>
      `;
      quizCard.querySelectorAll("[data-publico]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const val = btn.dataset.publico;
          const prev = state.answers.publico;
          // Reset incompatible fields if audience changed
          const resetPatch =
            prev && prev !== val
              ? {
                  qtd: undefined,
                  grupoNome: undefined,
                  idade: undefined,
                  remetente: undefined,
                  despedida: undefined,
                  orgulho: undefined,
                  combinado: undefined,
                }
              : {};
          state.customAgeValue = "";
          if (val === "grupo") {
            setAnswersAndAdvance({ ...resetPatch, publico: "grupo" });
          } else {
            setAnswersAndAdvance({ ...resetPatch, publico: val, qtd: undefined, nomes: prev === val ? state.answers.nomes : [""] });
          }
        });
      });
      return;
    }

    if (step === "qtd") {
      const moreCount = Number(state.moreQtdValue);
      const validMore = Number.isSafeInteger(moreCount) && moreCount >= 4 && moreCount <= 100;
      quizCard.innerHTML = `
        ${renderHeaderHtml("Quantas pessoas vão participar do vídeo?", "O Pai Natal fala com todas juntas.")}
        <div class="space-y-3">
          ${renderOptionBtn("2 pessoas", { sub: "400 MT · Ele fala os dois nomes", data: { qtd: "2" } })}
          ${renderOptionBtn("3 pessoas", { sub: "500 MT · Ele fala os três nomes", data: { qtd: "3" } })}
          ${renderOptionBtn("Mais de 3 pessoas", { sub: "Informe a quantidade exata para calcular o preço", data: { qtd: "more" } })}
        </div>
        <div id="more-qtd-box" class="mt-4 ${state.showMoreQtd ? "" : "hidden"}">
          <label for="quantidade-pessoas" class="font-bold">Quantidade de pessoas</label>
          <input id="quantidade-pessoas" type="number" min="4" max="100" step="1" value="${escapeHtml(state.moreQtdValue)}" class="quiz-input mt-2 w-full rounded-2xl border-2 border-border bg-background p-4 font-bold outline-hidden transition" />
          <p id="more-qtd-price" class="mt-2 text-sm">${validMore ? `${moreCount} pessoas: <strong>${calculatePriceMT("grupo", moreCount)} MT</strong>. ` : ""}Cada pessoa adicional: + 100 MT.</p>
          ${renderContinueBtn("qtd-more-btn", !validMore)}
        </div>
      `;

      quizCard.querySelectorAll("[data-qtd]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const val = btn.dataset.qtd;
          if (val === "more") {
            state.showMoreQtd = true;
            document.getElementById("more-qtd-box").classList.remove("hidden");
            document.getElementById("quantidade-pessoas").focus();
          } else {
            const count = Number(val);
            setAnswersAndAdvance({ qtd: count, nomes: Array(count).fill("") });
          }
        });
      });

      const moreInput = document.getElementById("quantidade-pessoas");
      const moreBtn = document.getElementById("qtd-more-btn");
      const morePrice = document.getElementById("more-qtd-price");

      if (moreInput) {
        moreInput.addEventListener("input", () => {
          state.moreQtdValue = moreInput.value;
          const n = Number(moreInput.value);
          const ok = Number.isSafeInteger(n) && n >= 4 && n <= 100;
          moreBtn.disabled = !ok;
          morePrice.innerHTML = ok
            ? `${n} pessoas: <strong>${calculatePriceMT("grupo", n)} MT</strong>. Cada pessoa adicional: + 100 MT.`
            : "Informe um número válido (4 ou mais). Cada pessoa adicional: + 100 MT.";
        });
      }
      if (moreBtn) {
        moreBtn.addEventListener("click", () => {
          const n = Number(state.moreQtdValue);
          if (Number.isSafeInteger(n) && n >= 4 && n <= 100) {
            setAnswersAndAdvance({ qtd: n, nomes: [] });
          }
        });
      }
      return;
    }

    if (step === "nomes") {
      const count = state.answers.nomes.length;
      const title = isGroup ? cfg.nameTitle(count) : cfg.nameTitle;
      const subtitle = cfg.nameSubtitle;

      const inputsHtml = state.answers.nomes
        .map((val, idx) => {
          const ph = isGroup ? cfg.namePlaceholder(idx) : cfg.namePlaceholder;
          return `
            <input
              type="text"
              data-name-idx="${idx}"
              maxlength="24"
              value="${escapeHtml(val)}"
              placeholder="${escapeHtml(ph)}"
              class="quiz-input w-full rounded-2xl border-2 border-border bg-background p-4 text-lg font-bold outline-hidden transition"
            />
          `;
        })
        .join("");

      const allValid = state.answers.nomes.every((n) => n.trim().length >= 2);
      quizCard.innerHTML = `
        ${renderHeaderHtml(title, subtitle)}
        <div class="space-y-3">${inputsHtml}</div>
        <p id="names-preview" class="mt-3 text-sm font-semibold text-xmas ${allValid ? "" : "hidden"}">
          Perfeito: o Pai Natal vai falar “${escapeHtml(getDisplayName())}”. Pode continuar.
        </p>
        ${renderContinueBtn("nomes-next-btn", !allValid)}
      `;

      const previewEl = document.getElementById("names-preview");
      const nextBtn = document.getElementById("nomes-next-btn");

      quizCard.querySelectorAll("[data-name-idx]").forEach((input) => {
        input.addEventListener("input", () => {
          const idx = Number(input.dataset.nameIdx);
          const cleaned = input.value.replace(/[^\p{L} '-]/gu, "");
          if (cleaned !== input.value) input.value = cleaned;
          state.answers.nomes[idx] = cleaned;
          const ok = state.answers.nomes.every((n) => n.trim().length >= 2);
          nextBtn.disabled = !ok;
          if (ok) {
            previewEl.textContent = `Perfeito: o Pai Natal vai falar “${getDisplayName()}”. Pode continuar.`;
            previewEl.classList.remove("hidden");
          } else {
            previewEl.classList.add("hidden");
          }
        });
        input.addEventListener("keydown", (ev) => {
          if (ev.key === "Enter" && !nextBtn.disabled) {
            nextBtn.click();
          }
        });
      });

      nextBtn.addEventListener("click", () => {
        if (state.answers.nomes.every((n) => n.trim().length >= 2)) {
          state.stepIndex += 1;
          window.scrollTo({ top: 0, behavior: "smooth" });
          renderQuizStep();
        }
      });

      const firstInput = quizCard.querySelector("[data-name-idx='0']");
      if (firstInput) setTimeout(() => firstInput.focus(), 60);
      return;
    }

    if (step === "grupoNome") {
      quizCard.innerHTML = `
        ${renderHeaderHtml("Como o Pai Natal chama o grupo?", "Ele usa uma saudação carinhosa para todo mundo junto.")}
        <div class="space-y-3">
          ${AUDIENCE_DATA.grupo.groupNames.map((gn) => renderOptionBtn(gn, { data: { gruponome: gn } })).join("")}
        </div>
      `;
      quizCard.querySelectorAll("[data-gruponome]").forEach((btn) => {
        btn.addEventListener("click", () => {
          setAnswersAndAdvance({ grupoNome: btn.dataset.gruponome });
        });
      });
      return;
    }

    if (step === "idade") {
      const minAge = isAdult ? 18 : audienceKey === "adolescente" ? 13 : 0;
      const maxAge = isAdult ? 105 : audienceKey === "adolescente" ? 17 : 12;
      const gridLen = Math.min(maxAge - minAge + 1, 20);
      const agesHtml = Array.from({ length: gridLen }, (_, i) => minAge + i)
        .map(
          (age) => `
          <button type="button" data-age="${age}" class="quiz-age-btn aspect-square rounded-2xl border-2 border-border bg-background text-lg font-black">
            ${age === 0 ? "&lt;1" : age}
          </button>
        `
        )
        .join("");

      const customAgeNum = Number(state.customAgeValue);
      const validCustomAge = Number.isInteger(customAgeNum) && customAgeNum >= 18 && customAgeNum <= 105;

      const adultExtra = isAdult
        ? `
          <div class="mt-4 space-y-2 rounded-2xl bg-cream p-3">
            <label for="custom-age-input" class="block text-sm font-bold text-xmas-dark">Outra idade (18 a 105 anos)</label>
            <input id="custom-age-input" type="number" min="18" max="105" value="${escapeHtml(state.customAgeValue)}" placeholder="Ex.: 42" class="quiz-input w-full rounded-xl border-2 border-border bg-background p-3 font-bold outline-hidden transition" />
            <button id="custom-age-next-btn" type="button" ${validCustomAge ? "" : "disabled"} class="btn-santa-3d w-full rounded-xl bg-santa py-3 text-base font-extrabold text-primary-foreground disabled:opacity-40 disabled:shadow-none">
              Continuar com essa idade →
            </button>
          </div>
        `
        : "";

      quizCard.innerHTML = `
        ${renderHeaderHtml(cfg.ageTitle(name), cfg.ageSubtitle)}
        <div class="grid grid-cols-4 gap-2">${agesHtml}</div>
        ${adultExtra}
      `;

      quizCard.querySelectorAll("[data-age]").forEach((btn) => {
        btn.addEventListener("click", () => {
          setAnswersAndAdvance({ idade: Number(btn.dataset.age) });
        });
      });

      const customAge = document.getElementById("custom-age-input");
      const customAgeBtn = document.getElementById("custom-age-next-btn");
      if (customAge && customAgeBtn) {
        customAge.addEventListener("input", () => {
          state.customAgeValue = customAge.value;
          const val = Number(customAge.value);
          customAgeBtn.disabled = !(Number.isInteger(val) && val >= 18 && val <= 105);
        });
        customAge.addEventListener("keydown", (ev) => {
          if (ev.key === "Enter" && !customAgeBtn.disabled) {
            customAgeBtn.click();
          }
        });
        customAgeBtn.addEventListener("click", () => {
          const val = Number(state.customAgeValue);
          if (Number.isInteger(val) && val >= 18 && val <= 105) {
            setAnswersAndAdvance({ idade: val });
          }
        });
      }
      return;
    }

    if (step === "remetente") {
      quizCard.innerHTML = `
        ${renderHeaderHtml(cfg.senderTitle, cfg.senderSubtitle(name))}
        <div class="grid grid-cols-2 gap-2">
          ${cfg.senders.map(([label]) => renderOptionBtn(label, { data: { remetente: label } })).join("")}
        </div>
      `;
      quizCard.querySelectorAll("[data-remetente]").forEach((btn) => {
        btn.addEventListener("click", () => {
          setAnswersAndAdvance({ remetente: btn.dataset.remetente });
        });
      });
      return;
    }

    if (step === "despedida") {
      const abracoPreview = getFarewellAbraco(senderInfo, isGroup, isAdult);
      const longePreview = getFarewellLonge(senderInfo, isGroup, isAdult);
      quizCard.innerHTML = `
        ${renderHeaderHtml("Como o Pai Natal se despede?")}
        <div class="space-y-3">
          ${renderOptionBtn("🤗 Com um abraço", {
            sub: `“${abracoPreview}”`,
            data: { despedida: "abraco" },
          })}
          ${renderOptionBtn("❤️ Mesmo de longe", {
            sub: `“${longePreview}”`,
            data: { despedida: "longe" },
          })}
        </div>
      `;
      quizCard.querySelectorAll("[data-despedida]").forEach((btn) => {
        btn.addEventListener("click", () => {
          setAnswersAndAdvance({ despedida: btn.dataset.despedida });
        });
      });
      return;
    }

    if (step === "orgulho") {
      quizCard.innerHTML = `
        ${renderHeaderHtml(cfg.prideTitle(name), cfg.prideSubtitle)}
        <div class="grid grid-cols-2 gap-2">
          ${cfg.pride.map((r) => renderOptionBtn(r, { data: { orgulho: r } })).join("")}
        </div>
      `;
      quizCard.querySelectorAll("[data-orgulho]").forEach((btn) => {
        btn.addEventListener("click", () => {
          setAnswersAndAdvance({ orgulho: btn.dataset.orgulho });
        });
      });
      return;
    }

    if (step === "combinado") {
      quizCard.innerHTML = `
        ${renderHeaderHtml(cfg.agreementTitle(name), cfg.agreementSubtitle)}
        <div class="space-y-2">
          ${cfg.agreements
            .map((ag) => {
              const cap = ag.charAt(0).toUpperCase() + ag.slice(1);
              return renderOptionBtn(cap, { data: { combinado: ag } });
            })
            .join("")}
        </div>
      `;
      quizCard.querySelectorAll("[data-combinado]").forEach((btn) => {
        btn.addEventListener("click", () => {
          setAnswersAndAdvance({ combinado: btn.dataset.combinado });
        });
      });
      return;
    }

    if (step === "whatsapp") {
      const valid = isValidMozPhone(state.answers.whatsapp);
      quizCard.innerHTML = `
        ${renderHeaderHtml("Qual é o seu WhatsApp?", "É para onde enviamos o vídeo pronto.")}
        <input
          id="wa-input"
          type="tel"
          inputmode="tel"
          autocomplete="tel"
          placeholder="84 / 85 / 86 / 87 XXX XXXX"
          value="${escapeHtml(state.answers.whatsapp)}"
          class="quiz-input w-full rounded-2xl border-2 border-border bg-background p-4 text-lg font-bold outline-hidden transition"
        />
        <p class="mt-2 text-xs text-muted-foreground">Ex.: 87 036 8811 (Moçambique +258)</p>
        ${renderContinueBtn("wa-next-btn", !valid)}
      `;

      const waInput = document.getElementById("wa-input");
      const waNextBtn = document.getElementById("wa-next-btn");

      waInput.addEventListener("input", () => {
        const formatted = formatMozPhone(waInput.value);
        waInput.value = formatted;
        state.answers.whatsapp = formatted;
        waNextBtn.disabled = !isValidMozPhone(formatted);
      });
      waInput.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" && !waNextBtn.disabled) {
          waNextBtn.click();
        }
      });
      waNextBtn.addEventListener("click", () => {
        if (isValidMozPhone(state.answers.whatsapp)) {
          state.stepIndex += 1;
          window.scrollTo({ top: 0, behavior: "smooth" });
          renderQuizStep();
        }
      });
      setTimeout(() => waInput.focus(), 60);
      return;
    }

    if (step === "montando") {
      quizCard.innerHTML = `
        <div class="py-16 text-center">
          <div class="quiz-spinner mx-auto size-20 rounded-full border-8 border-xmas/20 border-t-santa"></div>
          <h1 class="mt-6 text-2xl font-black">Preparando seu pedido...</h1>
          <p class="mt-2 text-muted-foreground">Organizando as informações para personalizar seu vídeo 🎅</p>
        </div>
      `;
      assemblingTimer = setTimeout(() => {
        state.stepIndex += 1;
        window.scrollTo({ top: 0, behavior: "smooth" });
        renderQuizStep();
      }, 2800);
      return;
    }

    if (step === "resumo") {
      renderSummaryStep();
    }
  }

  function renderSummaryStep() {
    const a = state.answers;
    const cfg = getCfg();
    const audienceKey = getAudienceKey();
    const name = getDisplayName();
    const isGroup = audienceKey === "grupo";
    const isAdult = audienceKey === "adulto";
    const senderInfo = findSenderInfo(a.remetente);
    const senderCap = senderInfo
      ? `${senderInfo[1].charAt(0).toUpperCase()}${senderInfo[1].slice(1)}`
      : "Alguém";
    const wroteVerb = senderInfo?.[2] === "p" ? "escreveram" : "escreveu";
    const price = calculatePriceMT(audienceKey, isGroup ? a.qtd ?? 2 : undefined);
    const priceText = formatMT(price);

    if (!checkoutPixelSent && !state.proofSent) {
      checkoutPixelSent = true;
      trackPixel("InitiateCheckout", {
        value: price,
        currency: "MZN",
        content_name: "Video Personalizado Pai Natal",
      });
    }

    const farewellText =
      a.despedida === "longe"
        ? getFarewellLonge(senderInfo, isGroup, isAdult)
        : getFarewellAbraco(senderInfo, isGroup, isAdult);

    const ageScript = a.idade !== undefined ? cfg.ageScriptLine(a.idade) : "";
    const ageLine = ageScript ? `<p>“${escapeHtml(ageScript)}”</p>` : "";

    const prideDisplay = (a.orgulho || "").toLowerCase();
    const prideLine = isAdult
      ? `“Eu fiquei sabendo que você <b>${escapeHtml(prideDisplay)}</b>. Que orgulho!”`
      : isGroup
      ? `“Eu fiquei sabendo que vocês <b>${escapeHtml(prideDisplay)}</b>. Que orgulho!”`
      : `“Eu fiquei sabendo: <b>${escapeHtml(prideDisplay)}</b>. Que orgulho!”`;

    const agreementLine = `“${cfg.agreementScriptLine(a.combinado || "")}”`;

    const priceTitle = isGroup
      ? `Para ${a.qtd} pessoas, em um vídeo só`
      : audienceKey === "adulto"
      ? "Para um adulto"
      : audienceKey === "adolescente"
      ? "Para um adolescente"
      : "Para uma criança";

    const isMpesa = state.payMethod === "mpesa";
    const methodLabel = isMpesa ? "M-Pesa" : "e-Mola";
    const ussdCode = isMpesa ? "*150#" : "*898#";
    const networkName = isMpesa ? "Vodacom" : "Movitel";
    const waUrl = buildWhatsAppProofUrl();

    if (state.proofSent) {
      quizCard.innerHTML = `
        <div class="rounded-2xl border-2 border-xmas bg-xmas/5 p-6 text-center">
          <p class="text-4xl">🎉</p>
          <p class="mt-2 text-xl font-black text-xmas">Quase pronto!</p>
          <p class="mt-2 font-bold">Envie o seu comprovativo no WhatsApp 🎅</p>
          <p class="mt-2 text-sm text-muted-foreground">
            Abrimos o WhatsApp para o número <strong>${PAYMENT_NUMBER}</strong> com todos os detalhes do pedido (<strong>${methodLabel} · ${priceText}</strong>).
            Basta <strong>anexar o comprovativo de pagamento</strong> e enviar a mensagem!
          </p>
          <p class="mt-2 text-xs text-muted-foreground">
            Assim que confirmarmos o pagamento, enviaremos o vídeo personalizado para o seu WhatsApp <strong>${escapeHtml(a.whatsapp)}</strong>.
          </p>
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn-whatsapp-3d mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl py-4 text-base font-extrabold">
            Abrir WhatsApp (${PAYMENT_NUMBER}) →
          </a>
          <button id="back-to-payment-btn" type="button" class="mt-3 text-xs font-bold text-muted-foreground underline">
            Rever dados de pagamento (${methodLabel})
          </button>
        </div>
      `;
      document.getElementById("back-to-payment-btn").addEventListener("click", () => {
        state.proofSent = false;
        renderSummaryStep();
      });
      return;
    }

    quizCard.innerHTML = `
      ${renderHeaderHtml(`A mensagem de ${name} está pronta para produção!`, "Veja o que o Pai Natal vai dizer:")}

      <div class="space-y-3 rounded-2xl bg-card p-5 text-sm leading-relaxed shadow">
        <p>🎅 “Ho, ho, ho! Olá, <b>${escapeHtml(name)}</b>!”</p>
        ${ageLine}
        <p>“${escapeHtml(senderCap)} me ${wroteVerb} contando muitas coisas especiais sobre ${isGroup ? "vocês" : "você"}.”</p>
        <p>${prideLine}</p>
        <p>${agreementLine}</p>
        <p>“${escapeHtml(farewellText)} Feliz Natal, <b>${escapeHtml(name)}</b>!”</p>
      </div>

      <div class="mt-5 rounded-2xl border-2 border-xmas bg-xmas/5 p-5 text-center">
        <p class="font-extrabold">${escapeHtml(priceTitle)}</p>
        <p class="text-3xl font-black text-xmas">${priceText}</p>
        <p class="text-sm text-muted-foreground">Pagamento por M-Pesa ou e-Mola</p>
        <p class="mt-2 text-xs text-muted-foreground">Envio para o WhatsApp <strong>${escapeHtml(a.whatsapp)}</strong> após envio do comprovativo</p>
      </div>

      <div class="mt-5 space-y-3">
        <p class="pt-1 text-center font-black">Escolha como quer pagar</p>

        <div class="grid grid-cols-2 gap-2">
          <button type="button" data-pay-method="mpesa" class="pay-method-btn ${isMpesa ? "is-mpesa-active" : ""}">
            <span class="pay-badge-mpesa">M-PESA</span>
            <span class="text-xs text-muted-foreground">Vodacom · *150#</span>
          </button>
          <button type="button" data-pay-method="emola" class="pay-method-btn ${!isMpesa ? "is-emola-active" : ""}">
            <span class="pay-badge-emola">e-MOLA</span>
            <span class="text-xs text-muted-foreground">Movitel · *898#</span>
          </button>
        </div>

        <div class="pay-instructions-card ${isMpesa ? "is-mpesa" : "is-emola"} space-y-3">
          <div class="flex items-center justify-between gap-2">
            <span class="text-sm font-black">Pagar com ${methodLabel} (${networkName})</span>
            <span class="text-sm font-black text-xmas">${priceText}</span>
          </div>

          <div class="pay-number-box">
            <div>
              <p class="text-[11px] font-bold uppercase text-muted-foreground">Número ${methodLabel}</p>
              <p class="text-xl font-black tracking-wide text-foreground">${PAYMENT_NUMBER}</p>
              <p class="text-xs font-bold text-xmas-dark">Titular: ${ACCOUNT_HOLDER}</p>
            </div>
            <button id="copy-pay-num-btn" type="button" class="copy-pill-btn ${state.copiedNumber ? "is-copied" : ""}">
              ${state.copiedNumber ? "Copiado ✓" : "Copiar"}
            </button>
          </div>

          <ol class="space-y-1.5 text-xs leading-relaxed text-muted-foreground">
            <li><strong>1.</strong> Marque <strong>${ussdCode}</strong> ou abra a app <strong>${methodLabel}</strong>.</li>
            <li><strong>2.</strong> Transfira <strong>${priceText}</strong> para o número <strong>${PAYMENT_NUMBER}</strong> (confirme o nome: <strong>${ACCOUNT_HOLDER}</strong>).</li>
            <li><strong>3.</strong> Tire print ou guarde o SMS de confirmação e clique no botão abaixo para enviar o <strong>comprovativo no WhatsApp</strong>.</li>
          </ol>
        </div>

        <input
          id="buyer-name-input"
          type="text"
          autocomplete="name"
          placeholder="Seu nome completo"
          value="${escapeHtml(state.buyerName)}"
          class="quiz-input w-full rounded-2xl border-2 border-border bg-background p-3.5 font-bold outline-hidden transition"
        />

        <input
          id="tx-ref-input"
          type="text"
          placeholder="ID / Referência da transação (opcional)"
          value="${escapeHtml(state.txRef)}"
          class="quiz-input w-full rounded-2xl border-2 border-border bg-background p-3.5 font-bold outline-hidden transition"
        />

        <a
          id="send-proof-wa-btn"
          href="${waUrl}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn-whatsapp-3d mt-2 inline-flex w-full items-center justify-center gap-2 rounded-2xl py-4 text-center text-base font-extrabold"
        >
          📲 Enviar comprovativo no WhatsApp →
        </a>

        <p class="text-center text-xs text-muted-foreground">
          🔒 Pagamento seguro via ${methodLabel} · WhatsApp oficial:
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="wa-inline-link">${PAYMENT_NUMBER}</a>
        </p>
      </div>
    `;

    // Bind events
    quizCard.querySelectorAll("[data-pay-method]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.payMethod = btn.dataset.payMethod;
        state.copiedNumber = false;
        renderSummaryStep();
      });
    });

    const copyBtn = document.getElementById("copy-pay-num-btn");
    copyBtn.addEventListener("click", () => {
      copyToClipboard(PAYMENT_NUMBER, () => {
        state.copiedNumber = true;
        copyBtn.textContent = "Copiado ✓";
        copyBtn.classList.add("is-copied");
        setTimeout(() => {
          state.copiedNumber = false;
          const b = document.getElementById("copy-pay-num-btn");
          if (b) {
            b.textContent = "Copiar";
            b.classList.remove("is-copied");
          }
        }, 2500);
      });
    });

    const sendBtn = document.getElementById("send-proof-wa-btn");
    const buyerInput = document.getElementById("buyer-name-input");
    const txInput = document.getElementById("tx-ref-input");

    function refreshWaHref() {
      sendBtn.href = buildWhatsAppProofUrl();
    }

    buyerInput.addEventListener("input", () => {
      state.buyerName = buyerInput.value;
      refreshWaHref();
    });

    txInput.addEventListener("input", () => {
      state.txRef = txInput.value;
      refreshWaHref();
    });

    sendBtn.addEventListener("click", () => {
      refreshWaHref();
      trackPixel("Lead", {
        value: price,
        currency: "MZN",
        content_name: `Comprovativo ${methodLabel}`,
      });
      setTimeout(() => {
        state.proofSent = true;
        renderSummaryStep();
      }, 250);
    });
  }

  // Hero video unmute interaction
  if (heroUnmuteBtn && heroVideo) {
    heroUnmuteBtn.addEventListener("click", () => {
      heroUnmuteBtn.classList.add("hidden");
      heroVideo.currentTime = 0;
      heroVideo.muted = false;
      heroVideo.controls = true;
      heroVideo.play().catch(() => {});
    });
  }

  // Quiz trigger buttons
  document.querySelectorAll("[data-start-quiz]").forEach((el) => {
    el.addEventListener("click", (ev) => {
      ev.preventDefault();
      openQuiz();
    });
  });

  // Quiz header back button
  quizBackBtn.addEventListener("click", () => {
    if (state.proofSent) {
      state.proofSent = false;
      renderSummaryStep();
      return;
    }
    if (state.stepIndex > 0) {
      const steps = getSteps();
      state.stepIndex -= 1;
      if (steps[state.stepIndex] === "montando" && state.stepIndex > 0) {
        state.stepIndex -= 1;
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
      renderQuizStep();
    } else {
      closeQuiz();
    }
  });

  // Legal Modals
  document.querySelectorAll("[data-open-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.openModal;
      const content = LEGAL_CONTENT[key];
      if (!content) return;
      legalModalTitle.textContent = content.title;
      legalModalBody.innerHTML = content.body;
      legalModal.classList.remove("hidden");
    });
  });

  function closeModal() {
    legalModal.classList.add("hidden");
  }

  legalModalClose.addEventListener("click", closeModal);
  legalModal.addEventListener("click", (ev) => {
    if (ev.target === legalModal) closeModal();
  });
  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape" && !legalModal.classList.contains("hidden")) {
      closeModal();
    }
  });

  // Handle browser hash navigation (#quiz)
  window.addEventListener("popstate", () => {
    if (window.location.hash === "#quiz") {
      openQuiz();
    } else {
      closeQuiz();
    }
  });

  if (window.location.hash === "#quiz") {
    openQuiz();
  }
})();
