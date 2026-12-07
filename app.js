{
  'use strict';
  const root = document.getElementById('lernseite');
  const get = s => root.querySelector(s);
  const esc = v => String(v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const pad = n => String(n).padStart(2, '0');

  /* ---------- Arbeitsblätter ---------- */
  const catalog = [
    [1,'Gerechtigkeit und Rache','Sammelt erste Ideen und spielt eine kurze Szene.'],
    [1,'Die verarmte Stadt Güllen','Untersuche die Stadt und ihre Einwohner.'],
    [1,'Wie die Güllener ihre Not erklären','Kläre die Begriffe und prüfe die Erklärungen der Güllener.'],
    [1,'Claires Ankunft','Vergleiche die Erwartungen der Stadt mit Claires Auftreten.'],
    [1,'Ein Zeitungsbericht aus Güllen','Schreibe als Reporter über Claires Ankunft.'],
    [1,'Claire kennenlernen','Sammle Eigenschaften und passende Stellen im Buch.'],
    [1,'Claire charakterisieren','Schreibe eine Charakterisierung. Nutze die Methodenblätter.'],
    [1,'Claire und Ill im Wald','Untersuche das Gespräch zwischen Claire und Ill.'],
    [1,'Die Begrüßungsrede aufteilen','Finde Abschnitte und passende Überschriften.'],
    [1,'Das Ziel der Rede','Was will der Bürgermeister erreichen?'],
    [1,'Die Sprache der Rede','Untersuche Wörter, sprachliche Mittel und ihre Wirkung.'],
    [1,'Eine Redeanalyse schreiben','Schreibe deine Untersuchung als zusammenhängenden Text.'],
    [1,'Claires Angebot und eine eigene Rede','Bearbeite den Comic und schreibe als Bürgermeister.'],
    [1,'Claire: Opfer oder Täterin?','Untersuche ihr früheres Leid und ihr heutiges Handeln.'],
    [1,'Gerechtigkeit für eine Milliarde?','Untersuche Claires Forderung und die Reaktion der Stadt.'],
    [2,'Die Stadt verändert sich','Untersucht die Reaktionen in Gruppen und erstellt Standbilder.'],
    [2,'Das Verhalten des Pfarrers','Wie geht er mit Ills Angst um?'],
    [2,'Eine Rede des Pfarrers schreiben','Schreibe aus der Sicht des Pfarrers.'],
    [2,'Rückmeldung zur Rede geben','Höre zu und begründe deine Rückmeldung.'],
    [2,'Ills Gedanken aufschreiben','Schreibe Ills Gedanken und Gefühle am Ende des zweiten Akts auf.'],
    [2,'Die Beziehungen der Figuren','Zeige in einem Schaubild, wie die Figuren zueinander stehen.'],
    [3,'Was im dritten Akt passiert','Finde passende Zitate und ordne die Handlung.'],
    [3,'Der Lehrer und sein Gewissen','Untersuche das Gespräch mit Claire und entwirf eine Rede.'],
    [3,'Ills Familie: erste Gedanken','Sammle deine Eindrücke nach dem Lesen.'],
    [3,'Wie Ills Familie handelt','Untersuche das Verhalten von Mathilde, Karl und Ottilie.'],
    [3,'Der Lehrer: erste Gedanken','Sammle deine Eindrücke zur Figur des Lehrers.'],
    [3,'Wie sich der Lehrer verändert','Untersuche seine vier Auftritte mit Stellen aus dem Buch.'],
    [3,'Die Rede des Lehrers','Untersuche den Aufbau, die Sprache und ihre Wirkung.'],
    [3,'Ills Weg in den Tod','Vergleiche seine Haltung in vier Gesprächen.'],
    [3,'Eine Gerichtsverhandlung spielen','Bereitet den Prozess mit Ablauf, Rollenkarten und Rechtstexten vor.']
  ].map(([act, title, task], i) => ({ n: i + 1, act, title, task, file: `material/AB_${pad(i + 1)}.pdf`, img: `vorschau/ab-${pad(i + 1)}.jpg` }));
  const sheet = n => catalog[n - 1];

  /* Die Arbeitsblätter liegen in IServ (nicht öffentlich). Hier nur Hinweise und Link. */
  const ISERV = {url: 'https://rs-mulvany-ge.de/iserv/file', path: 'Dateien → Gruppen → Deutsch 10b → Der Besuch der alten Dame'};
  const iservLink = (label, cls = 'pdf-link') => `<a class="${cls}" href="${ISERV.url}" target="_blank" rel="noopener">${label}</a>`;

  const units = [
    {act:1,title:'Einstieg und die Stadt Güllen',question:'Was erwartest du von der Geschichte?',topic:'einstieg',sheets:[1,2,3]},
    {act:1,title:'Claire kommt nach Güllen',question:'Wer ist Claire und wie tritt sie auf?',topic:'einstieg',sheets:[4,5,6,7]},
    {act:1,title:'Claire und Ill im Wald',question:'Wie gehen Claire und Ill miteinander um?',topic:'claire',sheets:[8]},
    {act:1,title:'Die Begrüßungsrede',question:'Wie versucht der Bürgermeister, Claire für die Stadt zu gewinnen?',topic:'sprache',sheets:[9,10,11,12]},
    {act:1,title:'Claires Angebot',question:'Geht es Claire um Gerechtigkeit oder um Rache?',topic:'claire',sheets:[13,14,15]},
    {act:2,title:'Die Menschen in Güllen',question:'Passen ihre Worte zu ihren Taten?',topic:'stadt',sheets:[16]},
    {act:2,title:'Der Pfarrer und Ill',question:'Hilft der Pfarrer Ill wirklich?',topic:'pfarrer',sheets:[17,18,19,20]},
    {act:2,title:'Zum Abschluss',question:'Wer steht am Ende des zweiten Akts auf Ills Seite?',topic:'stadt',sheets:[21]},
    {act:3,title:'Den dritten Akt verstehen',question:'Was geschieht und wie handeln die Figuren?',topic:'schluss',sheets:[22,23,24,25,26]},
    {act:3,title:'Der Lehrer und Alfred Ill',question:'Wie verändern sich ihre Haltung und ihr Handeln?',topic:'schluss',sheets:[27,28,29]},
    {act:3,title:'Die Frage nach der Schuld',question:'Wer trägt Verantwortung für Ills Tod?',topic:'schluss',sheets:[30]}
  ];
  const acts = [['Erster','Ankunft und Angebot'],['Zweiter','Güllen verändert sich'],['Dritter','Die Entscheidung']];

  /* ---------- Themen für Notizen & Hilfen ---------- */
  const topics = {
    einstieg: {label:'Einstieg · Erster Akt',title:'Was erfahren wir über Claire und Güllen?',statement:'Die Stadt Güllen setzt ihre ganze Hoffnung auf Claire.',task:'Vergleiche die Erwartungen der Stadt mit Claires Auftreten.',where:'Lies den Anfang des ersten Akts. Nutze das geöffnete Arbeitsblatt.',samples:[['Die Stadt','Güllen ist verarmt. Die Menschen hoffen auf Hilfe von Claire.']],hints:['Sammle zuerst: Was erfährst du über die Stadt und über Claire?','Suche eine Stelle im Buch, die zu deiner Beobachtung passt.','So kannst du schreiben: Die Menschen hoffen auf … . Das erkenne ich daran, dass … .'],next:'Vergleicht eure Beobachtungen zu zweit.',worksheets:[1,2,3,4,5,6,7]},
    claire: {label:'Thema 1 · Erster Akt',title:'Warum handelt Claire so?',statement:'Was Claire früher passiert ist, macht ihre Forderung richtig.',task:'Vergleiche Claires früheres Leid mit ihrer Forderung an Güllen.',where:'Lies im 1. Akt die Waldszene und Claires Angebot.',samples:[['Claires Vergangenheit','Claire erzählt, dass Ill sie früher im Stich gelassen hat. Beim Prozess gegen Ill haben Zeugen für Geld gelogen.'],['Claires Forderung','Claire will der Stadt Geld geben. Dafür soll Alfred Ill getötet werden.']],hints:['Schreibe zuerst auf: Was ist Claire früher passiert? Was fordert sie jetzt?','Ein Grund kann erklären, warum jemand etwas tut. Macht dieser Grund die Tat auch richtig? Suche passende Stellen im Buch.','So kannst du anfangen: Ich verstehe Claires Verhalten, weil … . Trotzdem finde ich ihre Forderung …, denn … .'],next:'Vergleicht eure Meinungen zu zweit. Erklärt mit Stellen aus dem Buch, warum ihr so denkt.',worksheets:[8,14]},
    sprache: {label:'Thema 2 · Erster Akt',title:'Wie spricht der Bürgermeister über Claire?',statement:'Der Bürgermeister erzählt ehrlich und sachlich von Claire und ihrer Familie.',task:'Suche Wörter, mit denen der Bürgermeister Claire und ihre Familie lobt.',where:'Lies die Begrüßungsrede im 1. Akt (S. 42–44 im Arbeitsblatt).',samples:[['Das Lob der Familie','Der Bürgermeister spricht sehr positiv über Claires Mutter und Vater.'],['Die Erinnerung an Claire','Der Bürgermeister erinnert an Claires Kindheit. Dabei lobt er Claire ausführlich.']],hints:['Suche zuerst Wörter, die Claire oder ihre Familie loben.','Vergleiche: Was erzählt der Bürgermeister? Was weißt du aus anderen Szenen über Claire und ihre Familie?','So kannst du anfangen: Mit dem Wort … stellt der Bürgermeister … dar. Claire soll dadurch … .'],next:'Schreibe die Analyse aus Arbeitsblatt 12. Erkläre immer: Was steht im Text? Welches sprachliche Mittel wird genutzt? Was bewirkt es?',worksheets:[9,10,11,12]},
    stadt: {label:'Thema 3 · Erster und zweiter Akt',title:'Halten die Menschen in Güllen ihr Versprechen?',statement:'Die Menschen in Güllen lehnen Claires Angebot auch später ab.',task:'Vergleiche die Worte im ersten Akt mit den Taten im zweiten Akt.',where:'Lies das Ende des 1. Akts und die Veränderungen im 2. Akt.',samples:[['Was die Stadt sagt','Der Bürgermeister lehnt Claires Angebot am Ende des ersten Akts ab. Er beruft sich auf die Menschlichkeit.'],['Was die Kunden tun','Im zweiten Akt kaufen die Kunden mehr und teurere Waren bei Ill. Sie bezahlen nicht sofort, sondern lassen die Waren anschreiben.']],hints:['Sammle in zwei Spalten: Was wird gesagt? Was wird getan?','Warum kaufen die Menschen plötzlich so viel? Unterscheide: Was steht im Buch? Was vermutest du?','So kannst du anfangen: Am Anfang … . Später … . Ich vermute deshalb …, weil im Text … .'],next:'Zeigt die Veränderung in zwei Standbildern. Erklärt mit dem Buch, warum ihr so steht und schaut.',worksheets:[13,15,16,21]},
    pfarrer: {label:'Thema 4 · Zweiter Akt',title:'Hilft der Pfarrer Ill wirklich?',statement:'Der Pfarrer schützt Alfred Ill.',task:'Vergleiche, was der Pfarrer sagt und was er für Ill tut.',where:'Lies das Gespräch mit dem Pfarrer im 2. Akt (S. 73–76 im Arbeitsblatt).',samples:[['Ills Angst','Als Ill den Pfarrer um Hilfe bittet, spricht der Pfarrer über Ills frühere Schuld.'],['Der Rat zur Flucht','Am Ende des Gesprächs rät der Pfarrer Ill, die Stadt zu verlassen.']],hints:['Schreibe zuerst auf, was der Pfarrer sagt. Suche dann, ob er Ill auch konkret hilft.','Vergleiche Anfang und Ende des Gesprächs. Ist eine Warnung schon Schutz? Was könnte man anders sehen?','So kannst du anfangen: Zuerst … . Am Ende … . Das zeigt für mich … . Andererseits … .'],next:'Schreibe die Rede aus Arbeitsblatt 18. Ein anderes Team hört zu und gibt dir mit Arbeitsblatt 19 eine Rückmeldung.',worksheets:[17,18,19,20]},
    schluss: {label:'Dritter Akt',title:'Wie kommt es zu Ills Tod?',statement:'Die Menschen in Güllen tragen gemeinsam Verantwortung für Ills Tod.',task:'Untersuche, wie der Lehrer, Ill und seine Familie im dritten Akt handeln.',where:'Lies die passenden Szenen im dritten Akt. Nutze das geöffnete Arbeitsblatt.',samples:[['Die Entscheidung','Die Menschen in Güllen entscheiden über Claires Angebot und Ills Leben.']],hints:['Notiere zuerst: Wer handelt? Was tut oder sagt die Figur?','Vergleiche ihre Worte mit ihren Taten. Suche eine passende Stelle im Buch.','So kannst du schreiben: Die Figur sagt …, handelt aber … . Das zeigt für mich … .'],next:'Vergleicht eure Ergebnisse und begründet eure Meinung mit Stellen aus dem Buch.',worksheets:[22,23,24,25,26,27,28,29,30]}
  };
  const relations = {support:'Das spricht dafür', against:'Das spricht dagegen', open:'Das ist noch nicht klar'};

  /* ---------- Speichern im Browser ---------- */
  const storageKey = 'besuch-alte-dame-v1';
  const blank = () => Object.fromEntries(Object.keys(topics).map(k => [k, {firstDraft:'',first:null,final:'',objection:'',change:'',notes:[],help:0,sample:-1,review:false,draft:{observation:'',source:'',inference:'',relation:''}}]));
  let state = blank(), selected = 'claire', phase = 'anfang', material = true, completed = {}, storageOK = true, nextId = 1, activeUnit = null;

  function restore(saved) {
    try {
      saved = saved || JSON.parse(localStorage.getItem(storageKey) || 'null');
      if (!saved || saved.version !== 1 || !saved.state) return;
      if (saved.completed && typeof saved.completed === 'object') for (const s of catalog) completed[s.n] = saved.completed[s.n] === true;
      for (const k of Object.keys(topics)) {
        const x = saved.state[k]; if (!x || typeof x !== 'object') continue;
        const s = state[k];
        for (const f of ['firstDraft','final','objection','change']) if (typeof x[f] === 'string') s[f] = x[f];
        if (typeof x.first === 'string' || x.first === null) s.first = x.first;
        if (Array.isArray(x.notes)) s.notes = x.notes.filter(n => n && Number.isSafeInteger(n.id) && n.id > 0 && ['observation','source','inference'].every(f => typeof n[f] === 'string') && Object.hasOwn(relations, n.relation));
        if (x.draft && typeof x.draft === 'object') for (const f of Object.keys(s.draft)) if (typeof x.draft[f] === 'string') s.draft[f] = x.draft[f];
        if (Number.isSafeInteger(x.editId) && s.notes.some(n => n.id === x.editId)) s.editId = x.editId;
        if (!Object.hasOwn(relations, s.draft.relation)) s.draft.relation = '';
        if (Number.isInteger(x.help) && x.help >= 0 && x.help <= 3) s.help = x.help;
      }
      if (Object.hasOwn(topics, saved.selected)) selected = saved.selected;
      if (['anfang','ermitteln','belege','abschluss'].includes(saved.phase)) phase = saved.phase;
      nextId = 1 + Math.max(0, ...Object.values(state).flatMap(s => s.notes.map(n => n.id)));
    } catch { storageOK = false; }
  }
  const snapshot = () => ({version:1, state, selected, phase, completed});
  function persist() {
    try { localStorage.setItem(storageKey, JSON.stringify(snapshot())); storageOK = true; } catch { storageOK = false; }
    get('#save-status').textContent = storageOK ? 'Deine Einträge und Häkchen werden nur in diesem Browser auf diesem Gerät gespeichert.' : 'Dieser Browser kann deine Einträge gerade nicht dauerhaft speichern. Lade vor dem Schließen eine Sicherung herunter.';
  }
  function notice(text, error = false) { const n = get('#message'); n.textContent = text; n.dataset.error = String(error); }

  /* ---------- Rückfrage und Herunterladen (ohne Browser-Dialoge) ---------- */
  function ask(text, yes = 'Ja, fortfahren') {
    return new Promise(resolve => {
      const o = document.createElement('div'); o.className = 'overlay';
      o.innerHTML = `<div class="dialog" role="alertdialog" aria-modal="true"><p>${esc(text)}</p><div class="actions"><button class="button primary" type="button" data-yes>${esc(yes)}</button><button class="button" type="button" data-no>Abbrechen</button></div></div>`;
      const done = v => { o.remove(); resolve(v); };
      o.addEventListener('click', e => { if (e.target.closest('[data-yes]')) done(true); else if (e.target.closest('[data-no]') || e.target === o) done(false); });
      o.addEventListener('keydown', e => { if (e.key === 'Escape') done(false); });
      document.body.appendChild(o); o.querySelector('[data-yes]').focus();
    });
  }
  let downloads = null, downloadsChecked = false;
  const markChecked = () => { downloadsChecked = true; };
  try {
    const p = window.claude?.use?.('downloads');
    if (p) p.then(d => { downloads = d; markChecked(); }, markChecked); else setTimeout(markChecked, 3000);
  } catch { markChecked(); }
  const inClaude = !!window.claude;  // auf einer normalen Webseite: ganz normale Downloads und PDF-Links
  async function saveFile(filename, text, okText) {
    if (!inClaude) {
      const url = URL.createObjectURL(new Blob([text], {type: 'text/plain;charset=utf-8'})), a = document.createElement('a');
      a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 2000);
      notice(okText); return;
    }
    if (downloads) {
      try { await downloads.save({filename, data: text}); notice(okText); return; } catch {}
    }
    const o = document.createElement('div'); o.className = 'overlay';
    o.innerHTML = `<div class="dialog" role="dialog" aria-modal="true"><p>Das Herunterladen hat hier nicht geklappt. Kopiere den Text und speichere ihn selbst, zum Beispiel in einem Dokument.</p><textarea readonly></textarea><div class="actions"><button class="button primary" type="button" data-copy>Text kopieren</button><button class="button" type="button" data-close>Schließen</button></div></div>`;
    o.querySelector('textarea').value = text;
    o.addEventListener('click', async e => {
      if (e.target.closest('[data-copy]')) { try { await navigator.clipboard.writeText(text); e.target.textContent = 'Kopiert'; } catch { o.querySelector('textarea').select(); } }
      else if (e.target.closest('[data-close]') || e.target === o) o.remove();
    });
    document.body.appendChild(o);
  }

  /* ---------- PDF-Betrachter in der Seite (funktioniert auch auf dem Handy) ---------- */
  let pdfjs = null;
  async function loadPdfjs() {
    if (!pdfjs) {
      pdfjs = await import(new URL('pdfjs/pdf.min.js', location.href).href);
      pdfjs.GlobalWorkerOptions.workerSrc = new URL('pdfjs/pdf.worker.min.js', location.href).href;
    }
    return pdfjs;
  }
  // Speichern muss direkt im Antippen passieren: die Datei liegt dann schon bereit (bytes)
  const imageTip = 'Tipp lange auf eine Seite und wähle „In Fotos sichern“ oder „Teilen“. Am Computer: Rechtsklick auf die Seite → „Bild speichern“.';
  function downloadPdf(bytes, href, filename, button, hint) {
    const fail = reason => {
      button.hidden = true;
      hint.textContent = `Hier kann die Datei nicht gespeichert werden${reason ? ` (${reason})` : ''}. ${imageTip}`;
      hint.hidden = false;
    };
    if (!downloads) return fail('');
    if (!bytes) return fail('die Datei ist noch nicht geladen, bitte gleich noch einmal tippen');
    button.textContent = 'Wird gespeichert …';
    downloads.save({filename, data: new Blob([bytes], {type: 'application/pdf'})})
      .then(() => { button.textContent = 'Gespeichert'; hint.hidden = true; })
      .catch(e => fail(e?.code === 'denied' || e?.code === 'cancelled' ? 'abgebrochen' : e?.message || e?.code || ''));
  }
  async function openPdf(href, title) {
    const filename = href.split('/').pop();
    const o = document.createElement('div'); o.className = 'viewer';
    o.innerHTML = `<div class="viewer-bar"><p class="viewer-title"></p><div class="viewer-actions"><button class="button" type="button" data-save>Herunterladen</button><button class="button dark" type="button" data-close>Schließen</button></div><p class="viewer-hint" hidden></p></div><div class="viewer-pages" tabindex="0"><p class="viewer-status">Das Arbeitsblatt wird geladen …</p></div>`;
    o.querySelector('.viewer-title').textContent = title;
    const pagesBox = o.querySelector('.viewer-pages'), status = o.querySelector('.viewer-status'), hint = o.querySelector('.viewer-hint');
    let doc = null, io = null, bytes = null;
    const close = () => { io?.disconnect(); doc?.destroy(); o.remove(); document.body.style.overflow = ''; };
    o.addEventListener('click', e => {
      if (e.target.closest('[data-close]')) close();
      else if (e.target.closest('[data-save]')) downloadPdf(bytes, href, filename, e.target.closest('[data-save]'), hint);
    });
    o.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
    document.body.appendChild(o); document.body.style.overflow = 'hidden';
    o.querySelector('[data-close]').focus();
    if (downloadsChecked && !downloads) {  // Speichern geht hier nicht: Knopf weg, Bild-Tipp zeigen
      o.querySelector('[data-save]').hidden = true;
      hint.textContent = `Zum Speichern: ${imageTip}`; hint.hidden = false;
    }
    try {
      bytes =new Uint8Array(await (await fetch(href)).arrayBuffer());
      const lib = await loadPdfjs();
      doc = await lib.getDocument({data: bytes.slice()}).promise;
      status.remove();
      const draw = async (slot) => {
        if (slot.dataset.drawn) return; slot.dataset.drawn = '1';
        const page = await doc.getPage(Number(slot.dataset.page));
        const base = page.getViewport({scale: 1});
        const scale = (pagesBox.clientWidth - 32 > 0 ? Math.min(pagesBox.clientWidth - 32, 900) : 600) / base.width;
        const ratio = Math.min(window.devicePixelRatio || 1, 2.5);
        const vp = page.getViewport({scale: scale * ratio});
        const c = document.createElement('canvas'); c.width = vp.width; c.height = vp.height;
        c.setAttribute('aria-label', `Seite ${slot.dataset.page}`);
        await page.render({canvasContext: c.getContext('2d'), viewport: vp}).promise;
        // als Bild einsetzen: auf dem Handy lange tippen → „In Fotos sichern“ / „Teilen“
        const img = new Image(); img.alt = `${title}, Seite ${slot.dataset.page}`;
        img.src = c.toDataURL('image/jpeg', 0.88);
        slot.replaceChildren(img);
      };
      io = new IntersectionObserver(es => es.forEach(en => en.isIntersecting && draw(en.target)), {root: pagesBox, rootMargin: '800px 0px'});
      for (let i = 1; i <= doc.numPages; i++) {
        const slot = document.createElement('div'); slot.className = 'viewer-page'; slot.dataset.page = i;
        slot.innerHTML = `<span>Seite ${i}</span>`;
        pagesBox.appendChild(slot); io.observe(slot);
      }
    } catch {
      status.textContent = 'Das Arbeitsblatt konnte hier nicht angezeigt werden. Lade es über „Herunterladen“ auf dein Gerät.';
    }
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="material/"]'); if (!a || !inClaude) return;
    e.preventDefault();
    const href = a.getAttribute('href'), n = Number((href.match(/AB_(\d+)/) || [])[1]);
    const title = n ? `AB ${pad(n)} · ${sheet(n).title}` : href.includes('Laufzettel') ? 'Laufzettel' : 'Gesamtheft';
    openPdf(href, title);
  });

  /* ---------- Darstellung ---------- */
  const field = (label, key, value, hint = '', rows = 3) => `<label class="field"><span>${esc(label)}</span><textarea data-field="${key}" rows="${rows}" placeholder="${esc(hint)}">${esc(value)}</textarea></label>`;
  const sheetLinks = t => `<span class="label">Passende Arbeitsblätter (in IServ):</span><div class="links">${(activeUnit?.sheets || t.worksheets).map(n => `<span>AB ${pad(n)}</span>`).join('')}</div>${iservLink('Zu IServ', 'iserv-inline')}`;
  const helps = (s, t) => s.help ? `<div class="help" aria-live="polite"><h3>Hilfe ${s.help} von 3</h3><p>${esc(t.hints[s.help - 1])}</p></div>` : '';
  const noteHTML = n => `<article class="note"><p class="note-label">Was im Text steht</p><p>${esc(n.observation)}</p><p class="source">Stelle im Buch: ${esc(n.source)}</p><p class="note-label" style="margin-top:10px">Meine Erklärung</p><p>${esc(n.inference)}</p><div class="actions"><button type="button" class="link-button" data-edit="${n.id}">Notiz bearbeiten</button><button type="button" class="link-button" data-delete="${n.id}">Notiz löschen</button></div></article>`;
  const planHTML = s => `<article class="textplan"><h3>Mein Textplan</h3><p>${esc(s.final)}</p><h4>Meine Stellen aus dem Buch</h4>${s.notes.map(n => `<p>${esc(n.observation)} (${esc(n.source)})<br>Meine Erklärung: ${esc(n.inference)}</p>`).join('')}<h4>Was dagegen spricht</h4><p>${esc(s.objection)}</p><h4>Was ich gelernt habe</h4><p>${esc(s.change)}</p><p class="source">Prüft zu zweit: Passen die Stellen aus dem Buch zu den Erklärungen?</p></article>`;

  function sheetRow(n) {
    const s = sheet(n);
    return `<li class="sheet-row"><div class="sheet-card" aria-hidden="true"><span>AB</span><strong>${pad(n)}</strong><small>${s.act}. Akt</small></div><div class="sheet-information"><span class="sheet-number">AB ${pad(n)} · in IServ: AB_${pad(n)}.pdf</span><span class="sheet-title">${esc(s.title)}</span><p class="sheet-task">${esc(s.task)}</p><div class="sheet-actions">${iservLink('In IServ öffnen')}<label class="sheet-done"><input type="checkbox" data-done="${n}" ${completed[n] ? 'checked' : ''}><span>erledigt</span></label></div></div></li>`;
  }
  const unitHTML = u => `<section class="learning-unit"><header class="unit-heading"><div><h4>${esc(u.title)}</h4><p>${esc(u.question)}</p></div><button type="button" class="link-button" data-start-topic="${u.topic}" data-unit="${u.sheets[0]}">Notizen zum Thema</button></header><ol class="sheet-list" start="${u.sheets[0]}">${u.sheets.map(sheetRow).join('')}</ol></section>`;
  const doneCount = () => catalog.filter(s => completed[s.n]).length;
  const progressText = () => { const d = doneCount(); return d ? `<strong>${d} von 30</strong> erledigt` : 'Hake bei jedem Blatt ab, was fertig ist.'; };

  function render() {
    const t = topics[selected], s = state[selected]; notice('');
    root.dataset.screen = material ? 'material' : 'workshop';
    get('.steps').hidden = material; get('.sidebar').hidden = material; get('.download-button').hidden = material;
    root.querySelectorAll('.main-nav [data-material]').forEach(b => b.setAttribute('aria-current', material ? 'page' : 'false'));
    root.querySelectorAll('[data-workshop]').forEach(b => b.setAttribute('aria-current', material ? 'false' : 'page'));
    root.querySelectorAll('[data-topic]').forEach(b => b.setAttribute('aria-pressed', String(!material && b.dataset.topic === selected)));
    root.querySelectorAll('[data-phase]').forEach(b => b.setAttribute('aria-current', !material && b.dataset.phase === phase ? 'step' : 'false'));
    get('#context').textContent = material ? 'Arbeitsblätter 1–30' : activeUnit ? `${activeUnit.act}. Akt · ${activeUnit.title}` : t.label;
    get('#question').textContent = material ? 'Arbeitsblätter' : t.title;
    get('#statement-box').hidden = material; get('#topic-material').hidden = material;
    get('#topic-material').innerHTML = material ? '' : sheetLinks(t);
    get('#statement').textContent = t.statement;
    let html = '';
    if (material) {
      html = `<p class="intro">Öffne dein Arbeitsblatt in IServ. Arbeite mit dem Buch. Hake hier ab, was fertig ist.</p>
        <div class="iserv-box"><p><strong>Die Arbeitsblätter findest du in IServ.</strong> Melde dich an und öffne: <span class="iserv-path">${ISERV.path}</span>. Dort liegen auch der Laufzettel und das Gesamtheft.</p><div class="material-downloads">${iservLink('Zu IServ', 'button dark')}<span class="progress-note" id="progress">${progressText()}</span></div></div>
        <nav class="act-navigation" aria-label="Direkt zu einem Akt">${acts.map((a, i) => `<a href="#akt-${i + 1}"><strong>${i + 1}. Akt</strong><span>${a[1]}</span></a>`).join('')}</nav>
        ${acts.map((a, i) => { const list = catalog.filter(x => x.act === i + 1); return `<section class="act-sheets" id="akt-${i + 1}"><header class="act-heading"><h3>${a[0]} Akt</h3><span>Arbeitsblätter ${list[0].n}–${list.at(-1).n}</span></header>${units.filter(u => u.act === i + 1).map(unitHTML).join('')}</section>`; }).join('')}`;
    } else if (phase === 'anfang') {
      html = `<p class="intro">Stimmst du zu? Begründe deine Meinung in ein bis zwei Sätzen.</p><form data-form="first">${field('Meine erste Meinung','firstDraft',s.firstDraft,'Ich stimme zu / nicht zu / bin unsicher, weil …')}<div class="actions"><button class="button primary" type="submit">Speichern und weiter</button></div></form>`;
    } else if (phase === 'ermitteln') {
      html = `<p class="intro">${esc(t.task)}<small class="reading-reference">${esc(t.where)}</small></p>
      <form data-form="note"><div class="two">${field('1. Was steht im Text?','observation',s.draft.observation,'Kurze Zusammenfassung oder genaues Zitat.')}${field('2. Was zeigt dir das?','inference',s.draft.inference,'Das zeigt für mich, dass …, weil …')}</div>
      <div class="two"><label class="field"><span>3. Wo steht das im Buch?</span><input data-field="source" value="${esc(s.draft.source)}" placeholder="Akt und Seite, z. B. 2. Akt, S. 74"></label>
      <label class="field"><span>4. Dafür oder dagegen?</span><select data-field="relation"><option value="">Bitte auswählen</option>${Object.entries(relations).map(([v, a]) => `<option value="${v}" ${s.draft.relation === v ? 'selected' : ''}>${esc(a)}</option>`).join('')}</select></label></div>
      <div class="actions"><button class="button primary" type="submit">${s.editId ? 'Geänderte Notiz speichern' : 'Notiz speichern'}</button><button class="button" type="button" data-help>${s.help >= 3 ? 'Hilfen schließen' : s.help ? 'Noch eine Hilfe' : 'Ich brauche Hilfe'}</button></div></form>
      ${helps(s, t)}${s.sample >= 0 ? '<p class="source">Das eingefügte Beispiel ist eine Zusammenfassung, kein Zitat.</p>' : ''}
      <details class="worksheets"><summary>Beispiel ansehen</summary><div class="examples">${t.samples.map((a, i) => `<button type="button" data-sample="${i}" aria-pressed="${s.sample === i}">${esc(a[0])}</button>`).join('')}</div><p class="source">Die Beispiele sind Zusammenfassungen. Suche die genaue Seite in deinem Buch.</p></details>`;
    } else if (phase === 'belege') {
      html = s.notes.length
        ? `<p class="intro">${s.notes.length} ${s.notes.length === 1 ? 'Notiz gespeichert. Sammle mindestens zwei.' : 'Notizen gespeichert. Prüfe auch, was gegen deine Meinung spricht.'}</p><div class="board">${Object.entries(relations).filter(([v]) => s.notes.some(n => n.relation === v)).map(([v, a]) => `<section class="board-column" data-relation="${v}"><h3>${esc(a)}</h3>${s.notes.filter(n => n.relation === v).map(noteHTML).join('')}</section>`).join('')}</div><div class="actions"><button class="button" type="button" data-go="ermitteln">Weitere Notiz schreiben</button><button class="button primary" type="button" data-go="abschluss">Weiter zur Schlussmeinung</button></div>`
        : `<p class="intro">Hier erscheinen deine gespeicherten Notizen.</p><button class="button primary" type="button" data-go="ermitteln">Erste Notiz schreiben</button>`;
    } else {
      html = `<p class="intro">Begründe deine Meinung mit mindestens zwei Notizen.</p><details class="worksheets" style="margin:0 0 22px"><summary>Meine erste Meinung ansehen</summary><p>${s.first === null ? 'Noch nicht festgehalten.' : esc(s.first)}</p></details>
      <form data-form="final">${field('Was denkst du jetzt?','final',s.final,'Ich denke jetzt … . Meine Textstellen zeigen …')}${field('Was spricht dagegen?','objection',s.objection,'Man könnte einwenden … . Dazu denke ich …',2)}${field('Was siehst du jetzt anders oder genauer?','change',s.change,'Meine Meinung hat sich verändert / ist gleich geblieben, weil …',2)}
      <button class="button primary" type="submit">Meinen Textplan anzeigen</button></form><details class="worksheets"><summary>Mit einem anderen Team weiterarbeiten</summary><p>${esc(t.next)}</p></details>${s.review ? planHTML(s) : ''}`;
    }
    get('#view').innerHTML = html;
  }

  function exportText() {
    const L = ['DER BESUCH DER ALTEN DAME – MEINE NOTIZEN', ''];
    for (const [k, t] of Object.entries(topics)) {
      const s = state[k];
      L.push(t.title, 'Aussage: ' + t.statement, '', 'MEINE ERSTE MEINUNG', s.first || s.firstDraft || '(noch nicht eingetragen)', '');
      s.notes.forEach((n, i) => L.push('NOTIZ ' + (i + 1), 'Was im Text steht: ' + n.observation, 'Stelle im Buch: ' + n.source, 'Meine Erklärung: ' + n.inference, 'Das denke ich dazu: ' + relations[n.relation], ''));
      L.push('MEINE MEINUNG DANACH', s.final || '(noch nicht eingetragen)', 'Was dagegen spricht: ' + (s.objection || '(noch nicht eingetragen)'), 'Was ich gelernt habe: ' + (s.change || '(noch nicht eingetragen)'), '', '----------------------------------------', '');
    }
    L.push('Erledigte Arbeitsblätter: ' + (catalog.filter(s => completed[s.n]).map(s => s.n).join(', ') || 'keine'));
    saveFile('Meine_Notizen_Besuch_der_alten_Dame.txt', L.join('\n'), 'Deine Notizen werden heruntergeladen. Du kannst sie ausdrucken oder abgeben.');
  }

  /* ---------- Bedienung ---------- */
  root.addEventListener('click', async e => {
    const b = e.target.closest('button'); if (!b || !root.contains(b)) return;
    const s = state[selected], t = topics[selected];
    if (b.dataset.startTopic && Object.hasOwn(topics, b.dataset.startTopic)) {
      selected = b.dataset.startTopic;
      activeUnit = units.find(u => u.topic === selected && String(u.sheets[0]) === b.dataset.unit) || null;
      phase = state[selected].first === null ? 'anfang' : state[selected].notes.length ? 'belege' : 'ermitteln';
      material = false; render(); persist(); scrollTo(0, 0);
    }
    else if (b.dataset.topic) { if (selected !== b.dataset.topic) phase = 'anfang'; selected = b.dataset.topic; activeUnit = null; material = false; render(); persist(); }
    else if (b.dataset.phase) { phase = b.dataset.phase; render(); persist(); }
    else if (b.dataset.go) { phase = b.dataset.go; render(); persist(); }
    else if (b.hasAttribute('data-material')) { material = true; render(); }
    else if (b.hasAttribute('data-workshop')) { material = false; render(); }
    else if (b.hasAttribute('data-download')) exportText();
    else if (b.hasAttribute('data-backup')) saveFile('Sicherung_Besuch_der_alten_Dame.json', JSON.stringify(snapshot(), null, 2), 'Die Sicherung wird heruntergeladen. Über „Gespeicherte Arbeit öffnen“ kannst du sie auf einem anderen Gerät laden.');
    else if (b.hasAttribute('data-import')) get('#import-file').click();
    else if (b.hasAttribute('data-reset')) {
      if (await ask('Möchtest du auf diesem Gerät eine neue Arbeit beginnen? Deine Notizen und Häkchen werden gelöscht. Lade vorher eine Sicherung herunter, wenn du sie behalten möchtest.', 'Ja, alles löschen')) {
        state = blank(); completed = {}; nextId = 1; selected = 'claire'; phase = 'anfang'; activeUnit = null; material = true; persist(); render(); notice('Du kannst eine neue Arbeit beginnen.');
      }
    } else if (b.hasAttribute('data-sample')) {
      if (s.draft.observation.trim() && s.sample === -1 && !await ask('Möchtest du den Text deiner angefangenen Notiz durch das Beispiel ersetzen?')) return;
      s.sample = Number(b.dataset.sample); s.draft.observation = t.samples[s.sample][1]; s.draft.inference = ''; s.draft.relation = ''; delete s.editId; render(); persist();
    } else if (b.hasAttribute('data-help')) { s.help = s.help >= 3 ? 0 : s.help + 1; render(); persist(); }
    else if (b.dataset.edit) { const n = s.notes.find(n => n.id === Number(b.dataset.edit)); if (!n) return; s.draft = {observation:n.observation, source:n.source, inference:n.inference, relation:n.relation}; s.editId = n.id; s.sample = -1; phase = 'ermitteln'; render(); persist(); }
    else if (b.dataset.delete) { if (!await ask('Diese Notiz wirklich löschen?', 'Ja, löschen')) return; s.notes = s.notes.filter(n => n.id !== Number(b.dataset.delete)); s.review = false; render(); persist(); notice('Die Notiz wurde gelöscht.'); }
  });
  root.addEventListener('input', e => {
    const key = e.target.dataset.field; if (!key) return; const s = state[selected];
    if (Object.hasOwn(s.draft, key)) s.draft[key] = e.target.value;
    else if (['firstDraft','final','objection','change'].includes(key)) { s[key] = e.target.value; s.review = false; get('.textplan')?.remove(); }
    persist();
  });
  root.addEventListener('change', e => {
    const n = e.target.dataset.done;
    if (n) { completed[n] = e.target.checked; persist(); const p = get('#progress'); if (p) p.innerHTML = progressText(); }
    else if (e.target.dataset.field === 'relation') { state[selected].draft.relation = e.target.value; persist(); }
  });
  root.addEventListener('submit', e => {
    const form = e.target.dataset.form; if (!form) return; e.preventDefault(); const s = state[selected];
    if (form === 'first') {
      if (!s.firstDraft.trim()) { notice('Schreibe zuerst, was du denkst. Erkläre auch kurz, warum du so denkst.', true); return; }
      s.first = s.firstDraft.trim(); s.review = false; phase = 'ermitteln'; render(); persist();
    } else if (form === 'note') {
      const d = s.draft;
      if (!d.observation.trim() || !d.inference.trim() || !d.source.trim() || !Object.hasOwn(relations, d.relation)) { notice('Ergänze alle vier Felder: die Textstelle, deine Erklärung, die Seite im Buch und deine Auswahl bei Feld 4.', true); return; }
      const note = {id: s.editId || nextId++, observation: d.observation.trim(), source: d.source.trim(), inference: d.inference.trim(), relation: d.relation};
      if (s.editId) s.notes = s.notes.map(n => n.id === s.editId ? note : n); else s.notes.push(note);
      delete s.editId; s.draft = {observation:'', source:'', inference:'', relation:''}; s.sample = -1; s.review = false; phase = 'belege'; render(); persist();
    } else if (form === 'final') {
      if (s.first === null) { notice('Halte zuerst unter „Meine erste Meinung“ fest, was du am Anfang gedacht hast.', true); return; }
      if (s.notes.length < 2) { notice('Sammle zuerst mindestens zwei Notizen mit Stellen aus dem Buch.', true); return; }
      if (!s.final.trim() || !s.objection.trim() || !s.change.trim()) { notice('Fülle alle drei Felder aus. Vergiss nicht: Was spricht gegen deine Meinung?', true); return; }
      s.review = true; render(); persist(); notice('Dein Textplan ist fertig. Über „Notizen herunterladen“ kannst du deine Arbeit speichern und abgeben.');
    }
  });
  get('#import-file').addEventListener('change', async e => {
    const file = e.target.files?.[0]; if (!file) return;
    try {
      if (file.size > 2 * 1024 * 1024) throw Error('size');
      const data = JSON.parse(await file.text());
      if (data.version !== 1 || !data.state || typeof data.state !== 'object') throw Error('format');
      if (!await ask('Die gespeicherte Arbeit ersetzt deine aktuellen Einträge auf diesem Gerät. Fortfahren?')) return;
      state = blank(); completed = {}; activeUnit = null; restore(data); persist(); material = false; render(); notice('Deine gespeicherte Arbeit wurde geöffnet.');
    } catch { notice('Die Datei konnte nicht geöffnet werden. Wähle eine Sicherung mit dem Namen „Sicherung_Besuch_der_alten_Dame.json“.', true); }
    finally { e.target.value = ''; }
  });

  restore(); render(); persist();
}
