(function () {
  var T = {
    pt: {
      navLabel: "Secções", langLabel: "Língua", dateLabel: "Domingo, 12 de setembro de 2027, às 12h30",
      navDay: "O dia", navStory: "A nossa história", navTravel: "Viagem", navRsvp: "Confirmar", navFaq: "Perguntas",
      kindly: "Temos o prazer de vos convidar<br>para o casamento de",
      sunday: "Domingo", at: "Às 12:30h", month: "Setembro 2027",
      days: "dias", hours: "horas", minutes: "minutos", cta: "Confirmar presença",
      dayEyebrow: "12 · 09 · 2027", dayTitle: "O dia", ceremony: "Cerimónia", ceremonyNote: "Com o Coro Caminhada.",
      map: "Ver no mapa", after: "A seguir", reception: "Copo-d'água", receptionNote: "Almoço, jantar e festa até ao fim da noite.",
      dayNote: "A igreja e a quinta ficam a cerca de 25 minutos de carro. Vamos juntar tradições portuguesas e moldavas ao longo do dia.",
      storyTitle: "A nossa história", storyTbd: "Texto e fotografias a acrescentar pelos noivos.",
      travelTitle: "Viagem e estadia", travelLead: "Para quem vem de longe, sobretudo da Moldávia e da Roménia.",
      flyTitle: "Chegar", flyText: "O aeroporto mais próximo é o de Lisboa (LIS). De lá até Palmela são cerca de 40 km, pela Ponte Vasco da Gama.",
      stayTitle: "Onde ficar", stayText: "Sugestões de alojamento em Palmela, Setúbal e no Barreiro em breve. Se precisarem de ajuda, falem connosco.",
      moveTitle: "Deslocações no dia", moveText: "Estamos a ver se faz sentido um autocarro entre a igreja e a quinta. Daremos notícias aqui.",
      rsvpEyebrow: "RSVP", rsvpTitle: "Confirmar presença", hello: "Olá,",
      deadline: "Pedimos resposta até 31 de julho de 2027", rsvpBtn: "Responder ao convite",
      rsvpSmall: "Perguntamos o vosso nome, acompanhante, filhos e restrições alimentares. Demora um minuto.",
      faqTitle: "Perguntas",
      q1: "Posso levar acompanhante?", a1: "Sim, se o convite for para os dois. Indiquem o nome do acompanhante no formulário.",
      q2: "As crianças são bem-vindas?", a2: "Sim. Indiquem no formulário os nomes e as idades das crianças, para prepararmos menus e cadeiras.",
      q3: "Tenho uma alergia ou restrição alimentar.", a3: "Indiquem-na no formulário, com o nome de quem a tem. Passamos a informação à cozinha.",
      q4: "Até quando posso responder?", a4: "Até 31 de julho de 2027. Se os vossos planos mudarem, podem voltar a responder pelo site.",
      q5: "Há estacionamento?", a5: "Sim, junto à igreja e na quinta."
    },
    ro: {
      navLabel: "Secțiuni", langLabel: "Limba", dateLabel: "Duminică, 12 septembrie 2027, ora 12:30",
      navDay: "Ziua", navStory: "Povestea noastră", navTravel: "Călătorie", navRsvp: "Confirmare", navFaq: "Întrebări",
      kindly: "Avem bucuria să vă invităm<br>la nunta lui",
      sunday: "Duminică", at: "Ora 12:30", month: "Septembrie 2027",
      days: "zile", hours: "ore", minutes: "minute", cta: "Confirmați prezența",
      dayEyebrow: "12 · 09 · 2027", dayTitle: "Ziua", ceremony: "Cununia religioasă", ceremonyNote: "Cu Corul Caminhada.",
      map: "Vezi pe hartă", after: "Apoi", reception: "Petrecerea", receptionNote: "Prânz, cină și petrecere până seara târziu.",
      dayNote: "Biserica și Quinta se află la aproximativ 25 de minute cu mașina. Vom îmbina tradiții portugheze și moldovenești pe parcursul zilei.",
      storyTitle: "Povestea noastră", storyTbd: "Text și fotografii de adăugat de miri.",
      travelTitle: "Călătorie și cazare", travelLead: "Pentru cei care vin de departe, mai ales din Moldova și România.",
      flyTitle: "Sosirea", flyText: "Cel mai apropiat aeroport este Lisabona (LIS). De acolo până la Palmela sunt aproximativ 40 km, peste Podul Vasco da Gama.",
      stayTitle: "Cazare", stayText: "În curând vom pune sugestii de cazare în Palmela, Setúbal și Barreiro. Dacă aveți nevoie de ajutor, scrieți-ne.",
      moveTitle: "Transport în ziua nunții", moveText: "Ne gândim la un autobuz între biserică și Quinta. Vă vom anunța aici.",
      rsvpEyebrow: "RSVP", rsvpTitle: "Confirmați prezența", hello: "Bună,",
      deadline: "Vă rugăm să răspundeți până la 31 iulie 2027", rsvpBtn: "Răspundeți la invitație",
      rsvpSmall: "Vă întrebăm numele, însoțitorul, copiii și restricțiile alimentare. Durează un minut.",
      faqTitle: "Întrebări",
      q1: "Pot veni cu un însoțitor?", a1: "Da, dacă invitația este pentru doi. Scrieți numele însoțitorului în formular.",
      q2: "Sunt copiii bineveniți?", a2: "Da. Scrieți în formular numele și vârsta copiilor, ca să pregătim meniuri și scaune.",
      q3: "Am o alergie sau o restricție alimentară.", a3: "Menționați-o în formular, cu numele persoanei. Transmitem informația bucătăriei.",
      q4: "Până când pot răspunde?", a4: "Până la 31 iulie 2027. Dacă planurile se schimbă, puteți răspunde din nou pe site.",
      q5: "Există parcare?", a5: "Da, lângă biserică și la Quinta."
    }
  };

  var lang = "pt";
  try { lang = localStorage.getItem("lv-lang") || (navigator.language || "").slice(0, 2) === "ro" && "ro" || "pt"; } catch (e) {}
  if (!T[lang]) lang = "pt";

  // RSVP forms on Tally, one per language; the language also goes along as a hidden field.
  var TALLY = { pt: "https://tally.so/r/VppEMg", ro: "https://tally.so/r/4aaXY5" };

  function render() {
    var t = T[lang];
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-t]").forEach(function (el) {
      var v = t[el.getAttribute("data-t")];
      if (typeof v === "string") el.innerHTML = v;
    });
    document.querySelectorAll("[data-t-label]").forEach(function (el) {
      var v = t[el.getAttribute("data-t-label")];
      if (typeof v === "string") el.setAttribute("aria-label", v);
    });
    document.getElementById("lang-pt").setAttribute("aria-pressed", lang === "pt");
    document.getElementById("lang-ro").setAttribute("aria-pressed", lang === "ro");
    var q = new URLSearchParams({ lang: lang.toUpperCase() });
    document.getElementById("rsvpBtn").href = TALLY[lang] + "?" + q.toString();
  }

  function setLang(l) { lang = l; try { localStorage.setItem("lv-lang", l); } catch (e) {} render(); }
  document.getElementById("lang-pt").addEventListener("click", function () { setLang("pt"); });
  document.getElementById("lang-ro").addEventListener("click", function () { setLang("ro"); });

  // Countdown to 12 Sept 2027, 12:30 Lisbon (WEST, UTC+1).
  var target = Date.parse("2027-09-12T12:30:00+01:00");
  function tick() {
    var ms = Math.max(0, target - Date.now());
    document.getElementById("cd-d").textContent = Math.floor(ms / 864e5);
    document.getElementById("cd-h").textContent = Math.floor(ms / 36e5) % 24;
    document.getElementById("cd-m").textContent = Math.floor(ms / 6e4) % 60;
  }
  tick(); setInterval(tick, 30000);
  render();
})();
