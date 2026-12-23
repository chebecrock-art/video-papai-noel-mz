(function () {
  "use strict";

  const PAYMENT_NUMBER = "870368811";
  const WHATSAPP_NUMBER_INTL = "258870368811";

  const PRICE_SINGLE = 300;
  const PRICE_ADDITIONAL_CHILD = 100;

  const SENDERS = [
    ["Mamãe", "a sua mamãe", "f"],
    ["Papai", "o seu papai", "m"],
    ["Mamãe e papai", "a mamãe e o papai", "p"],
    ["Vovó", "a sua vovó", "f"],
    ["Vovô", "o seu vovô", "m"],
    ["Vovó e vovô", "a vovó e o vovô", "p"],
    ["Madrinha", "a sua madrinha", "f"],
    ["Padrinho", "o seu padrinho", "m"],
    ["Titia", "a sua titia", "f"],
    ["Titio", "o seu titio", "m"],
    ["Bisavó", "a sua bisavó", "f"],
    ["Bisavô", "o seu bisavô", "m"],
    ["A família toda", "a sua família toda", "p"],
  ];

  const PRIDE_REASONS = [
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
  ];

  const AGREEMENTS = [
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
    "usar menos o celular e o tablet",
    "ler um livrinho antes de dormir",
    "ter paciência com os seus irmãos",
    "falar sempre a verdade",
  ];

  const GROUP_NAMES = [
    "Queridos netinhos",
    "Queridos filhos",
    "Queridos sobrinhos",
    "Queridas crianças",
    "Queridos afilhados",
  ];

  const LEGAL_CONTENT = {
    termos: {
      title: "Termos de uso",
      body: `
        <p>O <strong>Vídeo do Papai Noel</strong> é um serviço digital de entretenimento personalizado criado a partir das respostas fornecidas no quiz, utilizando inteligência artificial.</p>
        <p><strong>Valores e pagamento:</strong> Os pagamentos são efectuados em Meticais (MT) via <strong>M-Pesa</strong> ou <strong>e-Mola</strong> para o número <strong>870368811</strong>. O envio do vídeo inicia após a confirmação do comprovativo no WhatsApp.</p>
        <p><strong>Entrega:</strong> O vídeo personalizado é enviado no WhatsApp informado no pedido em dois formatos (horizontal para TV e vertical para telemóvel).</p>
        <p><strong>Atendimento:</strong> Para dúvidas ou suporte, contacte o nosso WhatsApp oficial: <a href="https://wa.me/${WHATSAPP_NUMBER_INTL}" target="_blank" rel="noopener noreferrer" class="wa-inline-link">${PAYMENT_NUMBER}</a>.</p>
      `,
    },
    privacidade: {
      title: "Política de privacidade",
      body: `
        <p>Respeitamos a privacidade da sua família. As informações fornecidas no quiz (nome, idade, remetente, motivo de orgulho e combinado) são utilizadas exclusivamente para produzir o vídeo personalizado encomendado.</p>
        <p>O seu número de WhatsApp é usado apenas para confirmar o comprovativo de pagamento (M-Pesa ou e-Mola) e entregar os ficheiros finais do vídeo.</p>
        <p>Não partilhamos os seus dados pessoais com terceiros para fins comerciais.</p>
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
      if ((qtd ?? 2) >= 4) return grupoNome || "as crianças";
      return nomes.filter((n) => n.trim()).join(" e ");
    }
    return (nomes[0] || "").trim() || "a criança";
  }

  function formatAbracoTarget(senderPhrase) {
    if (!senderPhrase) return "quem te ama";
    return senderPhrase
      .replace(/^a /, "na ")
      .replace(/^o /, "no ")
      .replace(" e a ", " e na ")
      .replace(" e o ", " e no ");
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

  function buildWhatsAppProofUrl() {
    const a = state.answers;
    const isGroup = a.publico === "grupo";
    const price = calculatePriceMT(a.publico ?? "crianca", isGroup ? a.qtd ?? 2 : undefined);
    const methodLabel = state.payMethod === "mpesa" ? "M-Pesa" : "e-Mola";
    const nameLabel = getDisplayName();
    const tipoLabel =
      a.publico === "grupo"
        ? `Grupo (${a.qtd ?? 2} crianças)`
        : a.publico === "adulto"
        ? "Adulto"
        : a.publico === "adolescente"
        ? "Adolescente"
        : "Uma criança";

    const lines = [
      "Olá! Acabei de fazer o pagamento do *Vídeo personalizado do Papai Noel* e estou a enviar o *comprovativo*! 🎅",
      "",
      `*Pagamento:* ${methodLabel}`,
      `*Valor:* ${price} MT`,
      `*Número pago:* ${PAYMENT_NUMBER}`,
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
      lines.push(`• Combinado: ${a.combinado}`);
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

    const name = getDisplayName();
    const isGroup = state.answers.publico === "grupo";
    const senderInfo = SENDERS.find((s) => s[0] === state.answers.remetente);

    quizCard.classList.remove("quiz-step-enter");
    void quizCard.offsetWidth; // trigger reflow for smooth animation
    quizCard.classList.add("quiz-step-enter");

    if (step === "publico") {
      quizCard.innerHTML = `
        ${renderHeaderHtml("Para quem é o vídeo do Papai Noel?", "O Papai Noel fala o nome no começo e no fim do vídeo.")}
        <div class="space-y-3">
          ${renderOptionBtn("👧 Uma criança", { data: { publico: "crianca" } })}
          ${renderOptionBtn("👨‍👧‍👦 Irmãos, primos ou um grupo", { data: { publico: "grupo" } })}
          ${renderOptionBtn("🧑 Um adulto", { data: { publico: "adulto" } })}
          ${renderOptionBtn("🧒 Um adolescente", { data: { publico: "adolescente" } })}
        </div>
      `;
      quizCard.querySelectorAll("[data-publico]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const val = btn.dataset.publico;
          if (val === "grupo") {
            setAnswersAndAdvance({ publico: "grupo" });
          } else {
            setAnswersAndAdvance({ publico: val, qtd: undefined, nomes: [""] });
          }
        });
      });
      return;
    }

    if (step === "qtd") {
      const moreCount = Number(state.moreQtdValue);
      const validMore = Number.isSafeInteger(moreCount) && moreCount >= 4 && moreCount <= 100;
      quizCard.innerHTML = `
        ${renderHeaderHtml("Quantas crianças?", "O Papai Noel fala com todas juntas.")}
        <div class="space-y-3">
          ${renderOptionBtn("2 crianças", { sub: "400 MT · Ele fala os dois nomes", data: { qtd: "2" } })}
          ${renderOptionBtn("3 crianças", { sub: "500 MT · Ele fala os três nomes", data: { qtd: "3" } })}
          ${renderOptionBtn("Mais de 3 crianças", { sub: "Informe a quantidade exata para calcular o preço", data: { qtd: "more" } })}
        </div>
        <div id="more-qtd-box" class="mt-4 ${state.showMoreQtd ? "" : "hidden"}">
          <label for="quantidade-criancas" class="font-bold">Quantidade de crianças</label>
          <input id="quantidade-criancas" type="number" min="4" max="100" step="1" value="${escapeHtml(state.moreQtdValue)}" class="quiz-input mt-2 w-full rounded-2xl border-2 border-border bg-background p-4 font-bold outline-hidden transition" />
          <p id="more-qtd-price" class="mt-2 text-sm">${validMore ? `${moreCount} crianças: <strong>${calculatePriceMT("grupo", moreCount)} MT</strong>. ` : ""}Cada criança adicional: + 100 MT.</p>
          ${renderContinueBtn("qtd-more-btn", !validMore)}
        </div>
      `;

      quizCard.querySelectorAll("[data-qtd]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const val = btn.dataset.qtd;
          if (val === "more") {
            state.showMoreQtd = true;
            document.getElementById("more-qtd-box").classList.remove("hidden");
            document.getElementById("quantidade-criancas").focus();
          } else {
            const count = Number(val);
            setAnswersAndAdvance({ qtd: count, nomes: Array(count).fill("") });
          }
        });
      });

      const moreInput = document.getElementById("quantidade-criancas");
      const moreBtn = document.getElementById("qtd-more-btn");
      const morePrice = document.getElementById("more-qtd-price");

      if (moreInput) {
        moreInput.addEventListener("input", () => {
          state.moreQtdValue = moreInput.value;
          const n = Number(moreInput.value);
          const ok = Number.isSafeInteger(n) && n >= 4 && n <= 100;
          moreBtn.disabled = !ok;
          morePrice.innerHTML = ok
            ? `${n} crianças: <strong>${calculatePriceMT("grupo", n)} MT</strong>. Cada criança adicional: + 100 MT.`
            : "Informe um número válido (4 ou mais). Cada criança adicional: + 100 MT.";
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
      const title =
        count > 1
          ? `Quais são os nomes das ${count} crianças?`
          : state.answers.publico === "adulto"
          ? "Qual é o nome do adulto?"
          : state.answers.publico === "adolescente"
          ? "Qual é o nome do adolescente?"
          : "Qual é o nome da criança?";

      const inputsHtml = state.answers.nomes
        .map(
          (val, idx) => `
          <input
            type="text"
            data-name-idx="${idx}"
            maxlength="24"
            value="${escapeHtml(val)}"
            placeholder="${count > 1 ? `Nome da ${idx + 1}ª criança` : "Nome"}"
            class="quiz-input w-full rounded-2xl border-2 border-border bg-background p-4 text-lg font-bold outline-hidden transition"
          />
        `
        )
        .join("");

      const allValid = state.answers.nomes.every((n) => n.trim().length >= 2);
      quizCard.innerHTML = `
        ${renderHeaderHtml(title, "Digite o nome como ele é chamado em casa.")}
        <div class="space-y-3">${inputsHtml}</div>
        <p id="names-preview" class="mt-3 text-sm font-semibold text-xmas ${allValid ? "" : "hidden"}">
          Perfeito: o Papai Noel vai falar “${escapeHtml(getDisplayName())}”. Pode continuar.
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
            previewEl.textContent = `Perfeito: o Papai Noel vai falar “${getDisplayName()}”. Pode continuar.`;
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
        ${renderHeaderHtml("Como o Papai Noel chama as crianças?", "Ele usa um nome carinhoso para o grupo todo.")}
        <div class="space-y-3">
          ${GROUP_NAMES.map((gn) => renderOptionBtn(gn, { data: { gruponome: gn } })).join("")}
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
      const minAge = state.answers.publico === "adulto" ? 18 : state.answers.publico === "adolescente" ? 13 : 0;
      const maxAge = state.answers.publico === "adulto" ? 105 : state.answers.publico === "adolescente" ? 17 : 12;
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

      const adultExtra =
        state.answers.publico === "adulto"
          ? `<input id="custom-age-input" type="number" min="18" max="105" placeholder="Outra idade (pressione Enter)" class="quiz-input mt-3 w-full rounded-xl border-2 border-border bg-card p-3 font-bold outline-hidden transition" />`
          : "";

      quizCard.innerHTML = `
        ${renderHeaderHtml(`Quantos anos ${name} vai ter neste Natal?`, "O Papai Noel comenta como cresceu.")}
        <div class="grid grid-cols-4 gap-2">${agesHtml}</div>
        ${adultExtra}
      `;

      quizCard.querySelectorAll("[data-age]").forEach((btn) => {
        btn.addEventListener("click", () => {
          setAnswersAndAdvance({ idade: Number(btn.dataset.age) });
        });
      });

      const customAge = document.getElementById("custom-age-input");
      if (customAge) {
        customAge.addEventListener("keydown", (ev) => {
          if (ev.key === "Enter") {
            const val = Number(customAge.value);
            if (val >= 18 && val <= 105) {
              setAnswersAndAdvance({ idade: val });
            }
          }
        });
      }
      return;
    }

    if (step === "remetente") {
      quizCard.innerHTML = `
        ${renderHeaderHtml(
          "Em nome de quem o vídeo vai ser enviado?",
          `O Papai Noel conta que essa pessoa escreveu para ele contando sobre ${name}.`
        )}
        <div class="grid grid-cols-2 gap-2">
          ${SENDERS.map(([label]) => renderOptionBtn(label, { data: { remetente: label } })).join("")}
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
      const phrase = senderInfo ? senderInfo[1] : "quem te ama";
      quizCard.innerHTML = `
        ${renderHeaderHtml("Como o Papai Noel se despede?")}
        <div class="space-y-3">
          ${renderOptionBtn("🤗 Com um abraço", {
            sub: `“Dá um abraço bem apertado ${formatAbracoTarget(senderInfo?.[1])}. O Papai Noel gosta muito de você!”`,
            data: { despedida: "abraco" },
          })}
          ${renderOptionBtn("❤️ Mesmo de longe", {
            sub: `“Saiba que, mesmo de longe, ${phrase} te ama muito e não para de pensar em você.”`,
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
        ${renderHeaderHtml(
          `Qual foi o maior motivo de orgulho que ${name} deu este ano?`,
          "O Papai Noel vai elogiar."
        )}
        <div class="grid grid-cols-2 gap-2">
          ${PRIDE_REASONS.map((r) => renderOptionBtn(r, { data: { orgulho: r } })).join("")}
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
        ${renderHeaderHtml(
          `Que combinado o Papai Noel faz com ${name}?`,
          "“Agora, uma coisa muito importante! No ano que vem…”"
        )}
        <div class="space-y-2">
          ${AGREEMENTS.map((ag) => {
            const cap = ag.charAt(0).toUpperCase() + ag.slice(1);
            return renderOptionBtn(cap, { data: { combinado: ag } });
          }).join("")}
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
    const name = getDisplayName();
    const isGroup = a.publico === "grupo";
    const senderInfo = SENDERS.find((s) => s[0] === a.remetente);
    const senderCap = senderInfo
      ? `${senderInfo[1].charAt(0).toUpperCase()}${senderInfo[1].slice(1)}`
      : "Alguém";
    const wroteVerb = senderInfo?.[2] === "p" ? "escreveram" : "escreveu";
    const price = calculatePriceMT(a.publico ?? "crianca", isGroup ? a.qtd ?? 2 : undefined);
    const priceText = formatMT(price);

    const farewellHtml =
      a.despedida === "longe"
        ? `Saiba que, mesmo de longe, ${escapeHtml(senderInfo?.[1] || "quem te ama")} ${isGroup ? "ama vocês" : "te ama"} muito.`
        : `Dá um abraço bem apertado ${escapeHtml(formatAbracoTarget(senderInfo?.[1]))}. O Papai Noel gosta muito de ${isGroup ? "vocês" : "você"}!`;

    const ageLine =
      a.idade !== undefined
        ? `<p>“Você já está com ${a.idade === 0 ? "quase um aninho" : `${a.idade} anos`}! Como você cresceu!”</p>`
        : "";

    const priceTitle = isGroup
      ? `Para ${a.qtd} crianças, em um vídeo só`
      : a.publico === "crianca"
      ? "Para uma criança"
      : "Para uma pessoa";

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
      ${renderHeaderHtml(`A mensagem de ${name} está pronta para produção!`, "Veja o que o Papai Noel vai dizer:")}

      <div class="space-y-3 rounded-2xl bg-card p-5 text-sm leading-relaxed shadow">
        <p>🎅 “Ho, ho, ho! Olá, <b>${escapeHtml(name)}</b>!”</p>
        ${ageLine}
        <p>“${escapeHtml(senderCap)} me ${wroteVerb} contando muitas coisas sobre ${isGroup ? "vocês" : "você"}.”</p>
        <p>“Eu fiquei sabendo: <b>${escapeHtml((a.orgulho || "").toLowerCase())}</b>. Que orgulho!”</p>
        <p>“Agora, uma coisa muito importante! No ano que vem, ${isGroup ? "vocês vão" : "você vai"} <b>${escapeHtml(a.combinado || "")}</b>. Combinado?”</p>
        <p>“${farewellHtml} Feliz Natal, <b>${escapeHtml(name)}</b>!”</p>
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
            </div>
            <button id="copy-pay-num-btn" type="button" class="copy-pill-btn ${state.copiedNumber ? "is-copied" : ""}">
              ${state.copiedNumber ? "Copiado ✓" : "Copiar"}
            </button>
          </div>

          <ol class="space-y-1.5 text-xs leading-relaxed text-muted-foreground">
            <li><strong>1.</strong> Marque <strong>${ussdCode}</strong> ou abra a app <strong>${methodLabel}</strong>.</li>
            <li><strong>2.</strong> Transfira <strong>${priceText}</strong> para o número <strong>${PAYMENT_NUMBER}</strong>.</li>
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
      // Let browser open WhatsApp link, then update view to confirmation reminder
      setTimeout(() => {
        state.proofSent = true;
        renderSummaryStep();
      }, 250);
    });
  }

  // Hero video unmute interaction (matching original exactly)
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
      // Skip 'montando' when navigating backward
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
