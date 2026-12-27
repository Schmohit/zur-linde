// ---------- Stammdaten (Quelle: restaurant-zurlinde-geisenheim.de und Speisekarte 2/2026) ----------
const TEL = "06722 8306", TELH = "+4967228306", MOBIL = "0160 8418583", MOBILH = "+491608418583";
const STR = "Prälat-Werthmann-Straße 11", ORT = "65366 Geisenheim";
const ROUTE = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent("Restaurant Zur Linde, " + STR + ", " + ORT);
const GOOGLE = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Restaurant Pizzeria Zur Linde Geisenheim");
const NOTE = "4,4", ANZ = "rund 380";
// Oeffnungszeiten je Wochentag (0 = Sonntag). Dienstag ist Ruhetag.
const OFFEN = {0:[["11:30","23:00"]],1:[["11:30","14:30"],["17:00","23:00"]],2:[],3:[["11:30","14:30"],["17:00","23:00"]],4:[["11:30","14:30"],["17:00","23:00"]],5:[["11:30","14:30"],["17:00","23:00"]],6:[["11:30","14:30"],["17:00","23:00"]]};
const WT = ["Sonntag","Montag","Dienstag","Mittwoch","Donnerstag","Freitag","Samstag"];

// ---------- Helfer ----------
const $ = s => document.querySelector(s);
const ENTWURF = !!document.getElementById("entwurf");
// In der Einzeldatei stecken die Fotos in der Seite selbst
const bild = h => window.FOTOS || typeof FOTOS !== "undefined" ? h.replace(/fotos\/(\w+)\.jpg/g, (m, n) => FOTOS[n] || m) : h;
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const eur = n => n.toFixed(2).replace(".", ",") + " €";
const iso = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const dat = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const plus = (s, n) => { const d = dat(s); d.setDate(d.getDate() + n); return iso(d); };
const tagf = (s, o) => dat(s).toLocaleDateString("de-DE", o || {weekday:"short", day:"numeric", month:"short"});
const mins = t => +t.slice(0, 2) * 60 + +t.slice(3);
const hm = m => String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0");
const HEUTE = iso(new Date());
const jetzt = () => { const d = new Date(); return d.getHours() * 60 + d.getMinutes(); };
const gast = n => n + (n === 1 ? " Person" : " Personen");

const IC = {
schild:'<svg viewBox="0 0 40 46" fill="none" aria-hidden="true"><path d="M3 16C3 6 10 2 20 2s17 4 17 14v22a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5z" stroke="currentColor" stroke-width="2"/><path d="M20 33c-8-4.500-10-11-6.500-14.500 2.500-2.500 5.500-1.200 6.500 1.200 1-2.400 4-3.700 6.500-1.200C30 22 28 28.500 20 33zm0 0v5.500" fill="currentColor" stroke="currentColor" stroke-width="1.400" stroke-linecap="round" stroke-linejoin="round"/></svg>',
blatt:'<svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="M20 33C7 26 4 15 10 9c4-4 9-2 10 2 1-4 6-6 10-2 6 6 3 17-10 24z" fill="currentColor"/><path d="M20 33v5M20 12v20" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/><path d="M20 33v5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
haken:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
tel:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>',
menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
such:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.500-3.500"/></svg>',
stern:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.500l2.900 6.100 6.600.900-4.800 4.600 1.200 6.600L12 17.500l-5.900 3.200 1.200-6.600L2.500 9.500l6.600-.900z"/></svg>',
fest:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3h8l-1 7a3 3 0 0 1-6 0zM12 13v7M8 21h8"/></svg>',
tuete:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2"/></svg>',
sonne:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/></svg>'
};

// ---------- Zustand ----------
const S = {
tab:{p:2, d:"", t:"", anl:""},
k:{name:"", tel:"", mail:"", note:""},
q:"", fi:{},
cart:{}, ab:{d:"", t:""},
f:{anlass:"Geburtstag", pers:"", tag:"", form:"Bitte beraten Sie uns"},
err:[], done:null, adm:[], admSt:{}
};

// ---------- Zeiten ----------
function status() {
  const wd = new Date().getDay(), n = jetzt(), f = OFFEN[wd];
  for (const [a, b] of f) if (n >= mins(a) && n < mins(b)) return {offen:true, text:"Jetzt geöffnet bis " + b + " Uhr"};
  const sp = f.find(([a]) => n < mins(a));
  if (sp) return {offen:false, text:"Öffnet heute um " + sp[0] + " Uhr"};
  for (let i = 1; i < 8; i++) { const w = (wd + i) % 7; if (OFFEN[w].length) return {offen:false, text:(f.length ? "Jetzt geschlossen" : "Heute Ruhetag") + ", " + (i === 1 ? "morgen" : WT[w]) + " ab " + OFFEN[w][0][0] + " Uhr"}; }
  return {offen:false, text:"Geschlossen"};
}
const statusH = () => { const s = status(); return `<span class="status ${s.offen ? "" : "zu"}"><i></i>${s.text}</span>`; };
// Reservierbare Uhrzeiten: alle 30 Minuten, letzte Zeit 90 Minuten vor Schluss
function zeiten(d) {
  const l = [];
  for (const [a, b] of OFFEN[dat(d).getDay()]) for (let m = mins(a); m <= mins(b) - 90; m += 30) if (d !== HEUTE || m > jetzt() + 30) l.push(hm(m));
  return l;
}
// Abholzeiten: alle 30 Minuten, fruehestens in 30 Minuten
function abholz(d) {
  const l = [];
  for (const [a, b] of OFFEN[dat(d).getDay()]) for (let m = mins(a) + 15; m <= mins(b) - 30; m += 30) if (d !== HEUTE || m > jetzt() + 30) l.push(hm(m));
  return l;
}
const tage = n => [...Array(n)].map((_, i) => plus(HEUTE, i));
const ersterTag = f => tage(10).find(d => f(d).length);
function pruefeZeiten() {
  const t = S.tab;
  if (!t.d || t.d < HEUTE || !zeiten(t.d).length) t.d = ersterTag(zeiten);
  const z = zeiten(t.d);
  if (!z.includes(t.t)) t.t = z.includes("19:00") ? "19:00" : z[0];
  const a = S.ab;
  if (!a.d || a.d < HEUTE || !abholz(a.d).length) a.d = ersterTag(abholz);
  if (!abholz(a.d).includes(a.t)) a.t = abholz(a.d)[0];
}

// ---------- Karte ----------
const vars = (i, k) => typeof i[3] === "number" ? [["", i[3]]] : typeof i[3][0] === "number" ? i[3].map((p, n) => [k.gr[n], p]) : i[3];
const G = {};
KARTE.forEach(k => k.items.forEach(i => { if (!k.nb) G[i[0]] = {i, k}; }));
const ab = nr => vars(G[nr].i, G[nr].k)[0][1];
const mark = i => (i[5] || i[6]) ? `<span class="mark">${i[6] ? `<span class="t">${i[6]}</span>` : ""}${(i[5] || "").includes("v") ? `<span class="v">Vegetarisch</span>` : ""}${(i[5] || "").includes("s") ? `<span class="s">Scharf</span>` : ""}</span>` : "";
const knopf = (nr, n, l, p, name) => `<button class="pb" data-a="add:${nr}:${n}" aria-label="${esc(name)}${l ? " " + l : ""} für ${eur(p)} zur Abholung vormerken">${l ? `<small>${l}</small>` : ""}<span>${eur(p)}</span><i aria-hidden="true">+</i></button>`;
function zeile(i, k) {
  const v = vars(i, k), ohneNr = k.id === "aperitif" && i[0] >= 50 && i[0] < 60, viele = v.length > 1;
  const preis = k.nb ? `<div class="pf">${v.map(([l, p]) => `<span>${l ? `<small>${l}</small> ` : ""}${eur(p)}</span>`).join("")}</div>` : viele ? "" : knopf(i[0], 0, "", v[0][1], i[1]);
  return `<div class="ge${viele && !k.nb ? " gv" : ""}"><span class="nr">${ohneNr ? "" : i[0]}</span><div class="gi"><b>${i[1]}</b>${i[4] ? `<sup>${i[4]}</sup>` : ""}${mark(i)}${i[2] ? `<span class="d">${i[2]}</span>` : ""}</div>${preis}${viele && !k.nb ? `<div class="gw">${v.map(([l, p], n) => knopf(i[0], n, l, p, i[1])).join("")}</div>` : ""}</div>`;
}
// Fotos, die es zu einer Kategorie gibt
const KURZ = {schnitzel:"Schnitzel", rind:"Steak", "reis-ei":"Reis und Ei", beilagen:"Beilagen", wein:"Wein", alkoholfrei:"Alkoholfrei", warm:"Kaffee", aperitif:"Aperitif"};
const KFOTO = {pizza:["pizza","Pizza mit Salami, Schinken und Champignons"], schnitzel:["schnitzel","Schnitzel mit Champignonsoße und Kroketten"], indisch:["curry","Hähnchencurry in cremiger Soße"]};
const FILTER = [["veg","Vegetarisch"],["haus","Hausspezialität"],["bis12","Bis 12 €"],["scharf","Scharf"]];
function liste() {
  const q = S.q.trim().toLowerCase(), f = S.fi, aktiv = q || FILTER.some(([x]) => f[x]);
  let n = 0;
  const h = KARTE.map(k => {
    const l = k.items.filter(i => (!q || (i[1] + " " + i[2] + " " + k.name + " " + i[0]).toLowerCase().includes(q)) && (!f.veg || (i[5] || "").includes("v")) && (!f.scharf || (i[5] || "").includes("s")) && (!f.haus || i[6] === "Hausspezialität") && (!f.bis12 || (!k.nb && vars(i, k)[0][1] <= 12)));
    n += l.length;
    const kf = KFOTO[k.id];
    return l.length ? `<section class="kat" id="kat-${k.id}">${kf && !aktiv ? `<div class="kbild"><img src="fotos/${kf[0]}.jpg" alt="${kf[1]}" loading="lazy"><h2>${k.name}</h2></div>` : `<h2>${k.name}</h2>`}${k.note ? `<p>${k.note}</p>` : ""}<div class="lis">${l.map(i => zeile(i, k)).join("")}</div></section>` : "";
  }).join("");
  if (!n) return `<p style="padding:50px 0">Dazu haben wir nichts gefunden. <button class="lnk" data-a="leer">Ganze Karte zeigen</button></p>`;
  return (aktiv ? `<p style="padding-top:28px" class="mut" role="status">${n} ${n === 1 ? "Eintrag passt" : "Einträge passen"}. <button class="lnk" data-a="leer">Alle zeigen</button></p>` : "") + h;
}
const filt = () => `<div class="chips">${FILTER.map(([k, n]) => `<button data-a="fi:${k}" aria-pressed="${!!S.fi[k]}">${n}</button>`).join("")}</div>`;

// ---------- Warenkorb fuer die Abholung ----------
const posten = () => Object.entries(S.cart).filter(([, q]) => q > 0).map(([key, q]) => { const [nr, n] = key.split(":"), g = G[nr], v = vars(g.i, g.k)[+n]; return {key, q, name:g.i[1], gr:v[0], p:v[1], kat:g.k.id}; });
const summe = () => posten().reduce((s, x) => s + x.q * x.p, 0);
const anzahl = () => posten().reduce((s, x) => s + x.q, 0);
function dazu() {
  const p = posten(), hat = k => p.some(x => x.kat === k), v = [];
  if (!hat("vorspeisen") && !hat("indisch")) v.push(158);
  if (!hat("salate")) v.push(177);
  if (!hat("desserts")) v.push(520, 515);
  return v.filter(nr => !S.cart[nr + ":0"]).slice(0, 3);
}

// ---------- Bausteine ----------
const kopfz = (h, p = "", t = "h2") => `<div class="kopfz"><${t}>${h}</${t}>${p ? `<p>${p}</p>` : ""}</div>`;
const sterne = () => `<a class="note" href="${GOOGLE}"><b>${NOTE}</b><span><span class="st5" aria-label="${NOTE} von 5 Sternen">${IC.stern.repeat(5)}</span><span>${ANZ} Google-Rezensionen</span></span></a>`;
const stepper = (v, min, max) => `<span class="step"><button type="button" data-a="p:-1" aria-label="Eine Person weniger" ${v <= min ? "disabled" : ""}>−</button><b aria-live="polite">${v}</b><button type="button" data-a="p:1" aria-label="Eine Person mehr" ${v >= max ? "disabled" : ""}>+</button></span>`;
const tform = () => { const t = S.tab; return `<form class="ft" data-f="tsuche"><div class="feld"><span>Personen</span>${stepper(t.p, 1, 8)}</div><label class="feld"><span>Tag</span><select id="w-tag" data-c="d">${tage(28).filter(d => zeiten(d).length).map(d => `<option value="${d}" ${d === t.d ? "selected" : ""}>${d === HEUTE ? "Heute, " : ""}${tagf(d)}</option>`).join("")}</select></label><label class="feld"><span>Uhrzeit</span><select id="w-zeit" data-c="t">${zeiten(t.d).map(x => `<option value="${x}" ${x === t.t ? "selected" : ""}>${x} Uhr</option>`).join("")}</select></label><button class="btn">Tisch reservieren<i aria-hidden="true">→</i></button></form><p class="wz"><span>Kostenlos und unverbindlich</span><span>Wir bestätigen persönlich</span><span>Dienstag ist Ruhetag</span></p>`; };
const zeitenL = () => { const w = new Date().getDay(); return `<ul class="fakt num">${[["Montag",[1],"11:30–14:30<br>17:00–23:00"],["Dienstag",[2],"Ruhetag"],["Mittwoch bis Samstag",[3,4,5,6],"11:30–14:30<br>17:00–23:00"],["Sonntag und Feiertage",[0],"11:30–23:00 durchgehend"]].map(([n, t, z]) => `<li class="${t.includes(w) ? "heute" : ""}"><span>${n}</span><span>${z}</span></li>`).join("")}</ul>`; };
const faq = l => l.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("");
const telL = (kl = "lnk") => `<a class="${kl}" href="tel:${TELH}">${IC.tel}<span>${TEL}</span></a>`;
function woche(kurz) {
  const w = new Date().getDay(), mo = new Date().getMonth(), winter = mo >= 9 || mo <= 2;
  return `<div class="wo">${[1,2,3,4,5].map(d => {
    const m = MITTAG[d], heute = d === w;
    if (!m) return `<div class="wt zu"><span class="lab">${WT[d]}</span><h3>Ruhetag</h3><span>Am Mittwoch sind wir wieder für Sie da.</span></div>`;
    return `<div class="wt ${heute ? "heute" : ""}"><span class="lab">${m.tag}</span>${heute ? "<i>Heute</i>" : m.zusatz ? `<i>${m.zusatz}</i>` : ""}<h3>${m.wahl.map(x => x[0]).join(" oder ")}</h3>${kurz ? "" : `<ul>${m.wahl.map(x => `<li class="small">${x[0]}: ${x[1]}</li>`).join("")}</ul>`}<span class="small">Vorweg ${winter ? m.vorW : "Salat"}, danach ${m.des}</span></div>`;
  }).join("")}</div>`;
}
const kontakt = (platz) => `<div class="form">${[["name","Vor- und Nachname","text","name","", "w"],["tel","Telefon","tel","tel","für Rückfragen zu Ihrer Reservierung",""],["mail","E-Mail","email","email","freiwillig, für die Bestätigung",""]].map(([i, l, t, ac, h, kl]) => `<label class="${kl}">${l}<input id="k-${i}" type="${t}" autocomplete="${ac}" data-k="k.${i}" value="${esc(S.k[i])}" ${S.err.includes(i) ? 'aria-invalid="true"' : ""}>${h ? `<em class="small">${h}</em>` : ""}</label>`).join("")}<label class="w"><span>Wünsche <em>(freiwillig)</em></span><textarea id="k-note" data-k="k.note" placeholder="${platz}">${esc(S.k.note)}</textarea></label></div>${S.err.length ? `<p class="fehl" role="alert">${S.err.includes("name") ? "Bitte tragen Sie Ihren Namen ein. " : ""}${S.err.includes("tel") ? "Bitte tragen Sie eine Telefonnummer ein. " : ""}${S.err.includes("mail") ? "Bitte prüfen Sie die E-Mail-Adresse. " : ""}${S.err.includes("leer") ? "Bitte wählen Sie mindestens ein Gericht aus." : ""}</p>` : ""}`;
const topG = nr => { const g = G[nr], p = ab(nr); return `<li><span>${nr === 225 ? "Pizza „Zur Linde“" : g.i[1]}${g.i[2] ? `<small>${g.i[2]}</small>` : ""}</span><span class="pz">${typeof g.i[3] === "number" ? "" : "ab "}${eur(p)}</span></li>`; };
const anz = id => KARTE.find(k => k.id === id).items.length;
const abK = id => { const k = KARTE.find(k => k.id === id); return Math.min(...k.items.map(i => vars(i, k)[0][1])); };
// Kopfbild: Wort in der Ueberschrift, Foto, Bildbeschreibung, Kategorie der Karte, Unterzeile
const FACH = [
["Italienisch","pizza","Pizza mit Salami, Schinken und Champignons","pizza",() => anz("pizza") + " Pizzen und " + anz("pasta") + " Pasta, ab " + eur(abK("pizza"))],
["Indisch","curry","Hähnchencurry in cremiger Soße","indisch",() => "Mit Reis, Gemüse, Pizzabrot und Joghurt"],
["Deutsch","schnitzel","Schnitzel mit Champignonsoße und Kroketten","schnitzel",() => "Schnitzel und Steaks, Beilage nach Wahl"]
];
const schildH = () => `<div class="schild" aria-hidden="true"><small>Gaststätte</small><b>Zur Linde</b><span>Restaurant · Pizzeria</span><span>Internationale Küche</span></div>`;
const willH = () => `<section class="will"><div class="wf"><figure class="abz a1"><img src="fotos/schild.jpg" alt="Das grüne Wirtshausschild der Gaststätte Zur Linde zwischen Geranien"><figcaption>Unser Schild</figcaption></figure><figure class="abz a2"><img src="fotos/terrasse.jpg" alt="Die Terrasse der Zur Linde mit blauen Sonnenschirmen"><figcaption>Im Sommer: die Terrasse</figcaption></figure></div><div class="wtx"><span class="hand">Herzlich willkommen</span><h2>Eine Küche, drei Heimaten.</h2><p>Bei uns kommt die Pizza neben dem Jägerschnitzel und dem Chicken Korma auf den Tisch. So findet jeder etwas, auch wenn sich keiner einigen kann.</p><p class="sig"><span class="hand">Man Mohan Saini</span>Inhaber</p></div></section>`;
// Der Mittagstisch steht auf einer Kreidetafel, wie vor dem Haus
function tafelH(lang) {
  const w = new Date().getDay(), mo = new Date().getMonth(), winter = mo >= 9 || mo <= 2;
  return `<div class="tafel"><span class="tk">Mittagstisch</span><ul>${[1,3,4,5].map(d => { const m = MITTAG[d]; return `<li class="${d === w ? "heute" : ""}"><b>${WT[d].slice(0, 2)}</b><span>${m.wahl.map(x => x[0]).join(" oder ")}${lang ? `<small>vorweg ${winter ? m.vorW : "Salat"}, danach ${m.des}</small>` : ""}</span></li>`; }).join("")}</ul><p class="tp">Drei Gänge <b>${eur(MITTAG_PREIS)}</b></p><span class="tn">Dienstag Ruhetag</span></div>`;
}
const BUEHNE = [
["Pizza","pizza","Pizza mit Salami, Schinken und Champignons","pizza",() => anz("pizza") + " Sorten, ab " + eur(abK("pizza"))],
["Schnitzel","schnitzel","Schnitzel mit Champignonsoße und Kroketten","schnitzel",() => "mit Beilage nach Wahl und Salat"],
["Curry","curry","Hähnchencurry in cremiger Soße, dazu Joghurt und Gemüse","indisch",() => "mit Reis, Gemüse, Pizzabrot und Joghurt"]
];

// ---------- Seiten ----------
const P = {
start:() => `<section class="hero" id="buehne"><div class="hbs">${BUEHNE.map(b => `<img class="hb" src="fotos/${b[1]}.jpg" alt="${b[2]}">`).join("")}</div>
<div class="txt"><span class="eyb">Restaurant und Pizzeria in Geisenheim</span><h1>${BUEHNE.map((b, i) => `<button type="button" class="hw" data-hw="${i}" aria-label="${b[0]}: Foto zeigen">${b[0]}</button>`).join(", ").replace(/, (?=[^,]*$)/, " oder ")}? Hier muss sich keiner einigen.</h1><p>Italienisch, deutsch und indisch aus einer Küche. Direkt am Lindenplatz.</p><div class="hz">${sterne()}${statusH()}</div></div>
<div class="wahl">${BUEHNE.map(b => `<button type="button" class="bu" data-a="zukat:${b[3]}"><span>${b[4]()}</span><i aria-hidden="true">→</i></button>`).join("")}<div class="wbs">${BUEHNE.map((b, i) => `<button type="button" class="wb" data-hw="${i}" aria-label="${b[0]}: Foto zeigen"><small>0${i + 1}</small><b>${b[0]}</b></button>`).join("")}</div></div></section>
<div class="wid" id="wid">${tform()}</div>
${willH()}
<section class="kue3"><h2>Worauf haben Sie heute Lust?</h2><div class="faecher">${FACH.map(f => `<button type="button" class="fach" data-a="zukat:${f[3]}"><img src="fotos/${f[1]}.jpg" alt="${f[2]}" loading="lazy"><b>${f[0]}</b><span>${f[4]()}</span><i>Zur Karte <em aria-hidden="true">→</em></i></button>`).join("")}</div>
<nav class="direkt" aria-label="Direkt zur Kategorie"><span>Oder gleich zu</span>${["pasta","rind","fisch","salate","vorspeisen","desserts"].map(id => `<button type="button" data-a="zukat:${id}">${KURZ[id] || KARTE.find(k => k.id === id).name}</button>`).join("")}</nav></section>
<section class="tafelb">${tafelH(false)}<div class="tt"><h2>Mittags drei Gänge für ${eur(MITTAG_PREIS)}.</h2><p>Vorspeise, Hauptgericht und Dessert. Montag sowie Mittwoch bis Freitag von 11:30 bis 14:30 Uhr.</p><div class="row"><a class="btn honig" href="#tisch">Tisch für mittags</a><a class="btn line" href="#mittag">Mittagstisch ansehen</a></div></div></section>
<section class="platz" id="platz"><div class="pbild"><img src="fotos/linde.jpg" alt="Die große Linde auf dem Lindenplatz in Geisenheim" loading="lazy"><div class="pt"><h2>Der Platz mit der Linde. Da sind wir.</h2><p>Im Sommer essen Sie draußen auf der Terrasse.</p><div class="row"><a class="btn honig" href="#tisch">Tisch reservieren</a><a class="btn line" href="${ROUTE}">Route in Google Maps</a></div></div></div></section>
<section class="lobs"><a class="ls" href="${GOOGLE}"><span class="st5" aria-hidden="true">${IC.stern.repeat(5)}</span><b>${NOTE} von 5</b><span>bei ${ANZ} Google-Rezensionen, Stand Dezember 2026</span></a><p>Am häufigsten gelobt: Pizza, Schnitzel, Chicken Korma, Gnocchi Gorgonzola und die freundliche Bedienung.</p></section>
<section class="zwei"><a class="kachel" href="#feiern"><img src="fotos/terrasse.jpg" alt="Die Terrasse der Zur Linde mit blauen Sonnenschirmen" loading="lazy"><b>Feiern und Buffet</b><span>Bei uns im Haus oder warm zu Ihnen geliefert.</span></a><a class="kachel" href="#karte"><img src="fotos/naan.jpg" alt="Frisch gebackenes Fladenbrot im Korb" loading="lazy"><b>Zum Mitnehmen</b><span>Alle Speisen. Auswählen, Uhrzeit nennen, abholen.</span></a></section>
<section class="band finden"><div><h2>${STR}</h2><p>${ORT}, direkt am Lindenplatz</p><div class="row"><a class="btn" href="${ROUTE}">Route in Google Maps</a><a class="btn line" href="tel:${TELH}">${IC.tel}<span>${TEL}</span></a></div></div>${zeitenL()}</section>`,

karte:() => `<div class="kartk"><h1>Speisekarte</h1><p>Alles auch zum Mitnehmen: auf das Plus tippen, Uhrzeit nennen, abholen.</p><div class="such">${IC.such}<input class="ein" id="suche" type="search" placeholder="Suchen: Hawaii, Lachs, Korma, Nr. 359" aria-label="Gericht suchen" value="${esc(S.q)}" autocomplete="off"></div><div id="filter">${filt()}</div></div>
<div class="kats" aria-label="Kategorien">${KARTE.map(k => `<button data-a="kat:${k.id}" id="kb-${k.id}">${KURZ[k.id] || k.name}</button>`).join("")}</div>
<div class="kwrap"><div id="fein" ${S.q ? "hidden" : ""}><h2>Für den besonderen Abend</h2><div class="fein">${[[471,"Mixgrill a la Maison","Die große Grillplatte zum Teilen","für zwei"],[455,"Rumpsteak nach Art des Hauses","Pilze, Spargel, Zwiebeln, Kräuterbutter, Tomaten-Sahnesoße",""],[502,"Gemischte Fischplatte","Mit Brokkoli, dazu ein Salat",""]].map(([nr, n, t, z]) => `<div><b>${n}</b><span>${t}</span><span class="z"><span><i class="num">${eur(ab(nr))}</i>${z ? " " + z : ""}</span><button class="btn honig sm" data-a="add:${nr}:0" aria-label="${n} zur Abholung vormerken">Vormerken</button></span></div>`).join("")}</div></div>
<div id="liste">${liste()}</div>
<section class="kat"><details class="alg"><summary>Zusatzstoffe und Allergene</summary><ul class="leg">${ZUSATZ.concat(ALLERGENE).map(([k, t]) => `<li><b>${k}</b>${t}</li>`).join("")}</ul></details></section>
<p class="small mut" style="margin-top:28px">Alle Preise in Euro inklusive Mehrwertsteuer. Stand: Speisekarte 2026. Die kleinen Zeichen hinter den Gerichten stehen für Zusatzstoffe und Allergene.</p></div>`,

tisch:() => { const t = S.tab, z = zeiten(t.d), mi = z.filter(x => x < "15"), abd = z.filter(x => x >= "15"); const c = x => `<button type="button" data-a="t:${x}" aria-pressed="${x === t.t}">${x}</button>`;
return `<div class="sk"><h1>Tisch reservieren</h1><p>Drei Tipps, dann Ihr Name. Wir bestätigen persönlich.</p></div>
<div class="flow"><section>
<div class="sec"><h2><i>1</i>Wie viele Personen?</h2><div class="chips">${[1,2,3,4,5,6,7,8].map(n => `<button type="button" data-a="pp:${n}" aria-pressed="${t.p === n}">${n}</button>`).join("")}<a href="#feiern">9 und mehr</a></div></div>
<div class="sec"><h2><i>2</i>An welchem Tag?</h2><div class="tage">${tage(28).map(d => { const offen = zeiten(d).length; return `<button type="button" data-a="d:${d}" aria-pressed="${d === t.d}" ${offen ? "" : "disabled"} aria-label="${tagf(d, {weekday:"long", day:"numeric", month:"long"})}${offen ? "" : ", geschlossen"}">${d === HEUTE ? "Heute" : tagf(d, {weekday:"short"})}<b>${dat(d).getDate()}</b>${offen ? tagf(d, {month:"short"}) : dat(d).getDay() === 2 ? "Ruhetag" : "zu"}</button>`; }).join("")}</div></div>
<div class="sec"><h2><i>3</i>Um wie viel Uhr?</h2>${mi.length ? `<span class="lab">Mittags</span><div class="chips">${mi.map(c).join("")}</div>` : ""}${abd.length ? `<span class="lab">${dat(t.d).getDay() ? "Abends" : "Nachmittags und abends"}</span><div class="chips">${abd.map(c).join("")}</div>` : ""}</div>
<div class="sec"><h2><i>4</i>Auf welchen Namen?</h2>${kontakt("Zum Beispiel: Geburtstag, Kinderstuhl, Allergien, Platz auf der Terrasse")}</div></section>
<aside class="box fest"><h3>Ihr Tisch</h3><div class="sum"><span>Personen</span><b>${t.p}</b></div><div class="sum"><span>Tag</span><b>${tagf(t.d, {weekday:"long", day:"numeric", month:"long"})}</b></div><div class="sum"><span>Uhrzeit</span><b>${t.t} Uhr</b></div><button class="btn full" data-a="tsend">Tisch anfragen<i aria-hidden="true">→</i></button><ul class="haken small"><li>Kostenlos und unverbindlich</li><li>Wir bestätigen persönlich</li></ul><p class="small">Lieber telefonisch? ${telL()}</p></aside></div>
<div class="absch"><span><b>${gast(t.p)}</b>${tagf(t.d)}, ${t.t} Uhr</span><button class="btn honig" data-a="tsend">Tisch anfragen</button></div>`; },

mittag:() => `<section class="tafelb"><div class="tt"><h1>Mittagstisch</h1><p>Vorspeise, Hauptgericht und Dessert für ${eur(MITTAG_PREIS)}. Montag sowie Mittwoch bis Freitag von 11:30 bis 14:30 Uhr.</p><div class="row"><a class="btn honig" href="#tisch">Tisch für mittags</a>${telL()}</div><p class="small">Samstags und sonntags gilt die normale <a href="#karte">Speisekarte</a>.</p></div>${tafelH(true)}</section>`,

feiern:() => `<section class="bildk"><img src="fotos/terrasse.jpg" alt="Die Terrasse der Zur Linde mit blauen Sonnenschirmen und Blumenkübeln"><div><h1>Sie feiern. Wir kochen.</h1><p>Geburtstag, Hochzeit, Firmenessen. Bei uns im Haus oder als Buffet zu Ihnen geliefert.</p><div class="row"><button class="btn honig" data-a="zu:anfrage">Feier anfragen</button><a class="btn line" href="tel:${TELH}">${IC.tel}<span>${TEL}</span></a></div></div></section>
<section class="band"><div class="stim"><div><b>Bei uns im Haus</b><p class="mut">Eigene Räume für Familienfeiern. Buffet oder Essen nach der Karte.</p></div><div><b>Buffet zu Ihnen</b><p class="mut">Warm und kalt, für alle Gelegenheiten, direkt nach Hause geliefert.</p></div><div><b>Drei Küchen auf einem Buffet</b><p class="mut">Pizza, Pasta, Schnitzel und indische Gerichte. Für Vegetarier ist immer etwas dabei.</p></div></div></section>
<section class="band soft" id="anfrage"><div class="two" style="align-items:start"><div class="kopfz" style="margin:0"><h2>Erzählen Sie uns von Ihrer Feier</h2><p>Anlass, Termin und Personenzahl genügen. Die Anfrage ist unverbindlich.</p></div>
<form class="box" data-f="feier"><div class="form"><label>Anlass<select id="f-anlass" data-k="f.anlass">${["Geburtstag","Familienfeier","Verlobung","Hochzeit","Firmenessen","Weihnachtsfeier","Vereinsfeier","Trauerfeier"].map(x => `<option ${S.f.anlass === x ? "selected" : ""}>${x}</option>`).join("")}</select></label><label>Personen<input id="f-pers" type="number" min="1" inputmode="numeric" placeholder="25" data-k="f.pers" value="${esc(S.f.pers)}"></label><label>Wunschtermin<input id="f-tag" type="date" min="${HEUTE}" data-k="f.tag" value="${esc(S.f.tag)}"></label><label>Wo feiern Sie?<select id="f-form" data-k="f.form">${["Bitte beraten Sie uns","Im Restaurant","Buffet zu uns nach Hause"].map(x => `<option ${S.f.form === x ? "selected" : ""}>${x}</option>`).join("")}</select></label></div>${kontakt("Alles, was wir wissen sollten: Budget, Lieblingsgerichte, Allergien")}<button class="btn full">Feier anfragen<i aria-hidden="true">→</i></button><p class="small mut">Unverbindlich. Sie erhalten eine persönliche Antwort.</p></form></div></section>`,

abholen:() => { const p = posten(), a = S.ab, d2 = tage(10).filter(d => abholz(d).length).slice(0, 2), z = abholz(a.d), v = dazu();
return `<div class="sk"><h1>Abholen</h1><p>Sie bestellen vor, wir kochen frisch. Bezahlt wird bei der Abholung.</p></div>
<div class="flow"><section>
<div class="sec"><h2><i>1</i>Ihre Auswahl</h2>${p.length ? `<div>${p.map(x => `<div class="pos"><span><b>${x.name}</b>${x.gr ? `<span class="small mut">${x.gr}</span>` : ""}</span><span class="step"><button type="button" data-a="cq:${x.key}:-1" aria-label="Einmal weniger ${esc(x.name)}">−</button><b>${x.q}</b><button type="button" data-a="cq:${x.key}:1" aria-label="Einmal mehr ${esc(x.name)}">+</button></span><span class="pz">${eur(x.q * x.p)}</span></div>`).join("")}</div><a class="lnk" href="#karte">Weitere Gerichte auswählen</a>` : `<p>Noch nichts ausgewählt. In der Speisekarte tippen Sie auf das Plus neben dem Preis.</p><div><a class="btn" href="#karte">Zur Speisekarte<i aria-hidden="true">→</i></a></div>`}</div>
${p.length && v.length ? `<div class="sec"><h2>Passt gut dazu</h2><div class="dazu">${v.map(nr => `<button type="button" data-a="add:${nr}:0"><span><b>${G[nr].i[1]}</b> <span class="mut small">${eur(ab(nr))}</span></span><i>+ Dazu</i></button>`).join("")}</div></div>` : ""}
<div class="sec"><h2><i>2</i>Wann holen Sie ab?</h2><div class="chips">${d2.map(d => `<button type="button" data-a="abd:${d}" aria-pressed="${d === a.d}">${d === HEUTE ? "Heute" : d === plus(HEUTE, 1) ? "Morgen" : tagf(d, {weekday:"long"})}, ${tagf(d, {day:"numeric", month:"short"})}</button>`).join("")}</div><div class="chips">${z.map(x => `<button type="button" data-a="abt:${x}" aria-pressed="${x === a.t}">${x}</button>`).join("")}</div></div>
<div class="sec"><h2><i>3</i>Auf welchen Namen?</h2>${kontakt("Zum Beispiel: Pizza geschnitten, ohne Zwiebeln, extra scharf")}</div></section>
<aside class="box fest"><h3>Ihre Abholung</h3><div class="sum"><span>Abholzeit</span><b>${a.d === HEUTE ? "Heute" : tagf(a.d)}, ${a.t} Uhr</b></div><div class="sum"><span>Gerichte</span><b>${anzahl()}</b></div><div class="sum g"><span>Summe</span><b class="num">${eur(summe())}</b></div><button class="btn full" data-a="asend">Bestellung absenden<i aria-hidden="true">→</i></button><ul class="haken small"><li>Zahlung bei Abholung</li><li>${STR}, am Lindenplatz</li><li>Wir rufen an, falls etwas nicht verfügbar ist</li></ul></aside></div>
${p.length ? `<div class="absch"><span><b class="num">${eur(summe())}</b>${anzahl()} ${anzahl() === 1 ? "Gericht" : "Gerichte"}, ${a.t} Uhr</span><button class="btn honig" data-a="asend">Bestellung absenden</button></div>` : ""}`; },

kontakt:() => `<div class="sk"><h1>${STR}</h1><p>${ORT}, direkt am Lindenplatz</p><div>${statusH()}</div><div class="row"><a class="btn honig" href="tel:${TELH}">${IC.tel}<span>${TEL}</span></a><a class="btn line" href="${ROUTE}">Route in Google Maps</a><a class="btn line" href="#tisch">Tisch reservieren</a></div></div>
<section class="band"><div class="two" style="align-items:start"><div class="st"><h2>Öffnungszeiten</h2>${zeitenL()}<p class="mut">Mobil erreichen Sie uns unter <a href="tel:${MOBILH}">${MOBIL}</a>.</p></div><div class="st"><h2>Häufige Fragen</h2><div>${faq(FRAGEN)}</div></div></div><div class="fotos2"><figure><img src="fotos/terrasse.jpg" alt="Die Terrasse der Zur Linde mit blauen Sonnenschirmen" loading="lazy"><figcaption>Die Terrasse im Sommer</figcaption></figure><figure><img src="fotos/schild.jpg" alt="Das grüne Wirtshausschild der Gaststätte Zur Linde" loading="lazy"><figcaption>An diesem Schild erkennen Sie uns</figcaption></figure><figure><img src="fotos/linde.jpg" alt="Die große Linde auf dem Lindenplatz" loading="lazy"><figcaption>Der Lindenplatz</figcaption></figure></div></section>`,

danke:() => { const d = S.done; if (!d) return P.start(); const mehr = {tisch:["Schon mal Appetit holen?","Schauen Sie in Ruhe in die Karte. Die Hausspezialitäten sind gelb markiert.","#karte","Speisekarte ansehen"], abholen:["Beim nächsten Mal bei uns am Tisch?","Im Sommer sitzen Sie auf der Terrasse direkt am Lindenplatz.","#tisch","Tisch reservieren"], feier:["Bis dahin","Lernen Sie unsere Küche bei einem Mittagsmenü kennen: drei Gänge für " + eur(MITTAG_PREIS) + ".","#mittag","Mittagsmenü ansehen"]}[d.kind];
if (!ENTWURF) { const art = {tisch:"Tischanfrage", abholen:"Abholbestellung", feier:"Anfrage für eine Feier"}[d.kind], text = art + " über die Website. " + d.z.map(x => x[0] + ": " + x[1]).join(". ") + ". Name: " + S.k.name.trim() + ", Telefon: " + S.k.tel.trim();
  return `<div class="dank"><h1>Fast geschafft, ${esc(S.k.name.trim().split(" ")[0])}.</h1><p style="font-size:19px">Schicken Sie uns Ihre ${art} jetzt mit einem Tipp, oder rufen Sie kurz an. Erst dann ist sie bei uns.</p><div class="row"><a class="btn honig" href="sms:${MOBILH}?&body=${encodeURIComponent(text)}">Als SMS senden</a><a class="btn" href="tel:${TELH}">${IC.tel}<span>${TEL} anrufen</span></a></div><div class="box">${d.z.map(x => `<div class="sum"><span>${x[0]}</span><b>${esc(x[1])}</b></div>`).join("")}</div><p class="small mut">Die SMS geht an ${MOBIL}. Am Computer rufen Sie bitte an.</p></div>`; }
return `<div class="dank"><h1>${d.h}</h1><p style="font-size:19px">${d.t}</p><div class="box">${d.z.map(x => `<div class="sum"><span>${x[0]}</span><b>${esc(x[1])}</b></div>`).join("")}</div><div class="box" style="background:var(--blatt);border:0"><h3>${mehr[0]}</h3><p>${mehr[1]}</p><div><a class="btn" href="${mehr[2]}">${mehr[3]}</a></div></div><p class="small mut">In dieser Vorschau wird nichts verschickt. Ihre Anfrage erscheint aber in der <a href="#verwaltung">Verwaltung</a> unter „Braucht eine Antwort“.</p></div>`; },

verwaltung:() => { const alle = S.adm.concat(BEISPIEL), offen = alle.filter((_, i) => !S.admSt[i]), tl = {t:"Tisch", a:"Abholung", f:"Feier"};
return `<div class="vw"><p class="vhin"><b>Nur für das Team.</b> Diese Verwaltung sehen Gäste auf der richtigen Website nicht. Hier ist sie zum Ausprobieren offen.</p><div><h1>Heute, ${tagf(HEUTE, {weekday:"long", day:"numeric", month:"long"})}</h1><p class="mut">So sieht Ihr Team die Anfragen. Die Zahlen sind Beispiele, Ihre eigenen Test-Anfragen aus der Vorschau erscheinen ganz oben.</p></div>
<div class="kz"><div><b>${offen.length}</b>brauchen eine Antwort</div><div><b>14</b>Tische heute reserviert</div><div><b>46</b>Gäste heute erwartet</div><div><b>6</b>Abholungen heute</div></div>
<div class="v2"><div class="pan"><h2>Braucht eine Antwort</h2>${alle.map((x, i) => { const st = S.admSt[i]; return `<div class="an"><span><span class="tag ${x.art}">${tl[x.art]}</span> <b>${esc(x.titel)}</b><br><span class="mut">${esc(x.det)}</span></span><span class="row">${st ? `<span class="tag ${st === "ok" ? "g" : "n"}">${st === "ok" ? "Bestätigt, Gast ist informiert" : "Abgesagt, Gast ist informiert"}</span>` : `<button class="btn sm" data-a="adm:${i}:ok">Bestätigen</button><button class="btn sm line" data-a="adm:${i}:no">Absagen</button>`}</span></div>`; }).join("")}</div>
<div class="st"><div class="pan"><h2>Heute Abend</h2>${[["17:00",2],["18:00",5],["19:00",9],["20:00",6],["21:00",2]].map(([z, n]) => `<div class="std"><span class="num">${z}</span><span class="b"><i style="width:${n / 9 * 100}%"></i></span><span class="num">${n} Tische</span></div>`).join("")}<p class="small mut">Um 19 Uhr ist es am vollsten. Neue Anfragen für 19 Uhr schlägt die Website automatisch auf 18:30 oder 20:00 Uhr vor.</p></div>
<div class="pan"><h2>Läuft von allein</h2><ul class="haken"><li>Bestätigung an den Gast per E-Mail oder SMS</li><li>Erinnerung am Vortag mit Link zum Absagen</li><li>Am Tag danach die Bitte um eine Google-Bewertung</li><li>Abholungen als Bon in der Küche</li><li>Ruhetag und Feiertage sperren sich selbst</li></ul><p class="small mut">In der Vorschau sind diese Abläufe beschrieben, noch nicht angeschlossen.</p></div></div></div></div>`; },

neu:() => `<section class="band">${kopfz("Was der Entwurf anders macht", "Links steht, was heute im Internet über das Restaurant auffällt. Rechts steht die neue Lösung.", "h1")}<div class="neu"><div class="kopf"><span>Thema</span><span>Heute</span><span>Im Entwurf</span></div>${[
["Reservieren","Auf der Website steht nur die Telefonnummer. Wer abends um 23 Uhr oder am Ruhetag reservieren will, kann es nicht.","Personen, Tag und Uhrzeit stehen ganz oben auf der Startseite. Drei Tipps und ein Name, fertig. Am Handy bleibt der Knopf zum Absenden unten stehen. Geschlossene Tage und vergangene Uhrzeiten lassen sich gar nicht erst wählen."],
["Speisekarte","Die Karte gibt es nur als eingescanntes PDF mit 9,4 MB. Auf dem Handy lädt es lange, man kann nicht darin suchen und Google kann es nicht lesen.","Alle rund 250 Einträge stehen als Text auf der Seite, mit Suche nach Name oder Nummer, vier Filtern und fester Kategorienleiste. Das hilft später auch bei Google."],
["Reihenfolge der Karte","Die Karte beginnt mit dem Mittagsmenü und den Vorspeisen. Mixgrill, Rumpsteak und Fischplatte stehen weit hinten.","Die drei teuersten Gerichte stehen ganz oben, danach Pizza, Pasta, Schnitzel, Rind und Fisch. Beilagen und Getränke kommen zum Schluss."],
["Drei Küchen","Dass es neben Pizza auch indische und deutsche Gerichte gibt, steht in einem einzigen Satz.","Es ist die Hauptaussage der Startseite: Hier findet jeder am Tisch etwas. Drei große Bildflächen führen direkt in die passende Kategorie der Karte."],
["Öffnungszeiten","In der Karte steht „täglich warme Küche“ und zwei Zeilen darunter „Dienstag Ruhetag“. Mehrere Verzeichnisse im Internet führen den Dienstag als geöffnet oder nennen 11:30 bis 23 Uhr an allen Tagen.","Die Seite zeigt immer den aktuellen Stand: „Jetzt geöffnet bis 14:30 Uhr“ oder „Heute Ruhetag“. Der heutige Tag ist in der Liste markiert."],
["Mittagsmenü","Drei Gänge für 11,90 € sind ein starkes Angebot, stehen aber nur auf Seite 2 und 3 des PDFs. Dort endet der Sommer am „31.09.“, den es nicht gibt.","Der Preis steht groß auf der Startseite, daneben das nächste Mittagsgericht. Die ganze Woche zeigt eine eigene Seite."],
["Mitnehmen","„Alle Gerichte sind auch zum Mitnehmen“ ist ein Satz ohne Möglichkeit zu bestellen.","Ein Tipp auf das Plus neben dem Preis merkt das Gericht vor. Danach Abholzeit wählen und absenden. Passende Vorspeisen und Desserts werden vorgeschlagen."],
["Feiern und Buffets","Räume für Feiern und die Buffet-Lieferung werden in zwei Sätzen erwähnt.","Eine eigene Seite mit Anfrage in vier Feldern. Ab 9 Personen führt auch die Tischreservierung dorthin."],
["Bewertungen","4,4 Sterne bei rund 380 Google-Rezensionen werden nirgends gezeigt.","Die Note steht im ersten Bildschirm und noch einmal groß weiter unten, dazu was Gäste am häufigsten loben. Erfundene Zitate gibt es keine."],
["Getränkekarte","Spirituosen sind mit „0,2 cl“ angegeben, Martini mit „0,5 cl“. Gemeint sind 2 cl und 5 cl.","Im Entwurf steht 2 cl und 5 cl. Bitte kurz bestätigen."],
["Fotos","Sieben gute Fotos stehen als kleine Galerie auf der Startseite, ohne Bezug zu den Gerichten.","Die drei Gerichte aus der Überschrift wechseln sich im ersten Bild ab. Fotos tragen auch die drei Küchen, die Kategorien der Karte, den Lindenplatz und die Seite für Feiern."],
["Name","Die Website heißt „Restaurant Zur Linde“, die Karte „Restaurant Pizzeria Zur Linde“, Verzeichnisse schreiben beides.","Überall „Zur Linde“ mit dem Zusatz „Restaurant und Pizzeria“."]
].map(x => `<div><b>${x[0]}</b><span class="mut">${x[1]}</span><span>${x[2]}</span></div>`).join("")}</div></section>
<section class="band blatt"><div class="two" style="align-items:start"><div class="kopfz" style="margin:0"><h2>Was ich von Ihnen brauche</h2><ul class="haken"><li>Weitere Fotos: Gastraum, das Team, Pizza aus dem Ofen. Die acht Bilder Ihrer jetzigen Website sind eingebaut.</li><li>Die E-Mail-Adresse für Anfragen</li><li>Letzte Uhrzeit für Reservierungen (angenommen: 90 Minuten vor Schluss) und die übliche Wartezeit bei Abholung (angenommen: 30 Minuten)</li><li>Kartenzahlung, Parkplätze, Barrierefreiheit, Platz für wie viele Gäste</li><li>Ein Blick auf die Kennzeichnung „Vegetarisch“ und auf die Allergen-Zeichen. Beides stammt aus dem PDF.</li></ul></div><div class="kopfz" style="margin:0"><h2>Was beim Umbau dazukommt</h2><ul class="haken"><li>Versand der Anfragen, Bestätigung und Erinnerung an den Gast</li><li>Echte Verwaltung mit Ihren Daten und Tischplan</li><li>Für Google: Öffnungszeiten, Karte und Bewertungen als lesbare Daten, eigene Seiten für „Pizzeria Geisenheim“, „Mittagstisch Geisenheim“ und „Indisch essen im Rheingau“</li><li>Abgleich von Google-Profil und Verzeichnissen, damit überall dieselben Zeiten stehen</li><li>Impressum und Datenschutz</li></ul></div></div></section>`
};
const FRAGEN = [
["Haben Sie einen Ruhetag?","Ja, dienstags ist geschlossen. An allen anderen Tagen öffnen wir um 11:30 Uhr, sonntags und an Feiertagen durchgehend bis 23 Uhr."],
["Kann ich Gerichte mitnehmen?","Ja, alle Speisen gibt es auch zum Mitnehmen. Am schnellsten geht es, wenn Sie in der Speisekarte vorbestellen und eine Abholzeit nennen."],
["Gibt es vegetarische Gerichte?","Ja. Dazu gehören mehrere Pizzen und Pastagerichte, die indische Sabhji Platte, Pakora und der vegetarische Salat. In der Speisekarte zeigt der Filter „Vegetarisch“ alle auf einen Blick."],
["Wir sind eine große Gruppe.","Sehr gern. Ab 9 Personen schreiben Sie uns kurz über die Seite „Feiern und Buffet“ oder rufen an, dann stellen wir die Tische passend zusammen."],
["Wo finde ich die Allergene?","Hinter jedem Gericht stehen kleine Zeichen. Die Erklärung steht am Ende der Speisekarte."]
];
const BEISPIEL = [
{art:"t", titel:"Beispiel: 6 Personen, morgen 19:00 Uhr", det:"Geburtstag, bitte ein Kinderstuhl"},
{art:"a", titel:"Beispiel: Abholung heute 18:15 Uhr, 42,50 €", det:"2 Pizza Salami 30 cm, 1 Chicken Korma, 1 Tiramisu"},
{art:"f", titel:"Beispiel: Hochzeit, 60 Personen, 15. Mai", det:"Buffet im Restaurant, bitte um Rückruf am Nachmittag"},
{art:"t", titel:"Beispiel: 2 Personen, Samstag 20:00 Uhr", det:"Jahrestag, gern ein ruhiger Tisch"}
];

// ---------- Rahmen ----------
const NAV = [["karte","Speisekarte"],["mittag","Mittagsmenü"],["feiern","Feiern und Buffet"],["abholen","Abholen"],["kontakt","Kontakt"]];
const seite = () => { const h = location.hash.slice(1); return P[h] && h !== "neu" && (ENTWURF || h !== "verwaltung") ? h : "start"; };
function rahmen(v) {
  document.querySelectorAll("#entwurf a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === (v === "verwaltung" || v === "neu" ? "#" + v : "#start")));
  const web = v !== "verwaltung";
  $("#kopf").innerHTML = web ? `<a class="logo" href="#start" aria-label="Zur Linde, Startseite">${IC.schild}<span>Zur Linde<small>Restaurant und Pizzeria</small></span></a><nav aria-label="Hauptmenü">${NAV.map(([k, n]) => `<a href="#${k}" class="${k === v ? "on" : ""}">${n}</a>`).join("")}</nav>${telL("tel")}<a class="btn sm" href="#tisch">Tisch reservieren</a><button class="icob menu" data-a="menu" aria-label="Menü öffnen">${IC.menu}</button>` : "";
  kopfZ();
  $("#fuss").innerHTML = web ? `<div class="fschild">${schildH()}</div><div><b>Zur Linde</b><span>Restaurant und Pizzeria</span><span>${STR}</span><span>${ORT}</span><span class="mut">Inhaber: Man Mohan Saini</span></div><div><b>Reservierung</b><a href="tel:${TELH}">${TEL}</a><a href="tel:${MOBILH}">${MOBIL}</a><a href="#tisch">Online reservieren</a></div><div><b>Geöffnet</b><span>Mo, Mi bis Sa 11:30–14:30 und 17:00–23:00</span><span>So und Feiertage 11:30–23:00</span><span>Dienstag Ruhetag</span></div><div><b>Auf dieser Seite</b>${NAV.map(([k, n]) => `<a href="#${k}">${n}</a>`).join("")}<a href="${ROUTE}">Route in Google Maps</a></div>` : "";
  $("#leiste").innerHTML = web && !["tisch","abholen"].includes(v) ? `<a class="btn" href="#tisch">Tisch reservieren</a><a class="btn line" href="tel:${TELH}">${IC.tel}Anrufen</a><button class="icob" data-a="menu" aria-label="Menü öffnen">${IC.menu}</button>` : "";
  korb(v);
}
function korb(v = seite()) { const n = anzahl(); $("#korb").innerHTML = n && !["abholen","verwaltung","danke"].includes(v) ? `<a href="#abholen">${n} ${n === 1 ? "Gericht" : "Gerichte"} zum Abholen <span class="num">${eur(summe())}</span></a>` : ""; }
function render(neu) {
  const v = seite();
  pruefeZeiten();
  rahmen(v);
  $("#seite").innerHTML = bild(P[v]());
  if (neu) { window.scrollTo(0, 0); $("#seite").focus({preventScroll:true}); }
  buehne(hwI, false, true); rollen(); zeigen();
}
let ht;
function hinweis(t) { const h = $("#hinweis"); h.textContent = t; h.classList.add("on"); clearTimeout(ht); ht = setTimeout(() => h.classList.remove("on"), 2600); }
function pruefe() {
  const k = S.k, e = [];
  if (k.name.trim().length < 2) e.push("name");
  if (k.tel.replace(/\D/g, "").length < 6) e.push("tel");
  if (k.mail.trim() && !/^\S+@\S+\.\S+$/.test(k.mail.trim())) e.push("mail");
  return e;
}
function fertig(done, adm) {
  S.adm.unshift(adm);
  const st = {}; Object.keys(S.admSt).forEach(i => st[+i + 1] = S.admSt[i]); S.admSt = st;
  S.done = done; S.err = []; S.k.note = "";
  location.hash = "danke";
}
function fehler(e) { S.err = e; render(); const f = $('[aria-invalid="true"]'); if (f) f.focus(); else $(".fehl")?.scrollIntoView({block:"center"}); }

// ---------- Aktionen ----------
const A = {
p:n => { S.tab.p = Math.min(8, Math.max(1, S.tab.p + +n)); neuW(); },
pp:n => { S.tab.p = +n; render(); },
d:d => { S.tab.d = d; render(); },
t:(h, m) => { S.tab.t = h + ":" + m; render(); },
anl:a => { S.tab.anl = S.tab.anl === a ? "" : a; render(); },
fi:k => { S.fi[k] = !S.fi[k]; $("#filter").innerHTML = filt(); $("#liste").innerHTML = bild(liste()); },
leer:() => { S.q = ""; S.fi = {}; render(); },
kat:id => { document.querySelectorAll(".kats button").forEach(b => b.removeAttribute("aria-current")); $("#kb-" + id)?.setAttribute("aria-current", "true"); const z = $("#kat-" + id); if (z) z.scrollIntoView({block:"start", behavior:"instant"}); else hinweis("In dieser Kategorie passt gerade nichts zum Filter."); },
zukat:id => { S.q = ""; S.fi = {}; location.hash = "karte"; setTimeout(() => A.kat(id), 80); },
zu:id => $("#" + id)?.scrollIntoView({block:"start"}),
add:(nr, n) => { const key = nr + ":" + n; S.cart[key] = (S.cart[key] || 0) + 1; const g = G[nr], v = vars(g.i, g.k)[+n]; if (seite() === "abholen") render(); else { korb(); hinweis(g.i[1] + (v[0] ? " " + v[0] : "") + " ist für die Abholung vorgemerkt."); } },
cq:(nr, n, d) => { const key = nr + ":" + n; S.cart[key] = Math.max(0, (S.cart[key] || 0) + +d); if (!S.cart[key]) delete S.cart[key]; render(); },
abd:d => { S.ab.d = d; render(); },
abt:(h, m) => { S.ab.t = h + ":" + m; render(); },
menu:() => { const f = $("#fenster"); f.innerHTML = `<div class="dl"><button class="icob zu" data-a="schliessen" aria-label="Menü schließen">${IC.x}</button><nav class="mnav" aria-label="Hauptmenü"><a href="#start">Startseite</a>${NAV.map(([k, n]) => `<a href="#${k}">${n}</a>`).join("")}</nav><a class="btn full" href="#tisch">Tisch reservieren</a><div>${statusH()}</div>${telL()}</div>`; f.showModal(); },
schliessen:() => $("#fenster").close(),
tsend:() => { const e = pruefe(); if (e.length) return fehler(e); const t = S.tab, wann = tagf(t.d, {weekday:"long", day:"numeric", month:"long"}) + ", " + t.t + " Uhr";
  fertig({kind:"tisch", h:"Danke, " + S.k.name.trim().split(" ")[0] + ". Ihre Anfrage ist da.", t:"Wir prüfen den Tisch und melden uns bei Ihnen.", z:[["Personen", String(t.p)],["Wann", wann]].concat(t.anl ? [["Anlass", t.anl]] : [], S.k.note ? [["Wünsche", S.k.note]] : [])}, {art:"t", titel:gast(t.p) + ", " + wann, det:S.k.name + ", " + S.k.tel + (t.anl ? ", " + t.anl : "") + (S.k.note ? ", " + S.k.note : "")}); },
asend:() => { const e = pruefe(); if (!anzahl()) e.push("leer"); if (e.length) return fehler(e); const a = S.ab, wann = (a.d === HEUTE ? "Heute" : tagf(a.d)) + ", " + a.t + " Uhr", p = posten(), text = p.map(x => x.q + " × " + x.name + (x.gr ? " " + x.gr : "")).join(", "), s = summe();
  S.cart = {};
  fertig({kind:"abholen", h:"Danke, " + S.k.name.trim().split(" ")[0] + ". Ihre Bestellung ist da.", t:"Wir bereiten alles frisch zu. Bezahlt wird bei der Abholung.", z:[["Abholzeit", wann],["Bestellung", text],["Summe", eur(s)]]}, {art:"a", titel:"Abholung " + wann + ", " + eur(s), det:S.k.name + ", " + S.k.tel + ": " + text}); },
adm:(i, st) => { S.admSt[i] = st; render(); hinweis(st === "ok" ? "Bestätigt. Der Gast erhält automatisch eine Nachricht." : "Abgesagt. Der Gast erhält automatisch eine Nachricht."); }
};
document.addEventListener("click", e => {
  const b = e.target.closest("[data-a]");
  if (b) { const [a, ...x] = b.dataset.a.split(":"); A[a]?.(...x); return; }
  if (e.target.closest("#fenster a")) $("#fenster").close();
  if (e.target === $("#fenster")) $("#fenster").close();
});
document.addEventListener("input", e => {
  const el = e.target;
  if (el.id === "suche") { S.q = el.value; $("#liste").innerHTML = bild(liste()); $("#fein").hidden = !!S.q; return; }
  if (el.dataset.k) { const [a, b] = el.dataset.k.split("."); S[a][b] = el.value; el.removeAttribute("aria-invalid"); }
});
document.addEventListener("change", e => { const c = e.target.dataset.c; if (c) { S.tab[c] = e.target.value; neuW(); } });
document.addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target.dataset.f;
  if (f === "tsuche") location.hash = "tisch";
  if (f === "feier") { const err = pruefe(); if (err.length) return fehler(err); const x = S.f, wann = x.tag ? tagf(x.tag, {weekday:"long", day:"numeric", month:"long", year:"numeric"}) : "Termin noch offen";
    fertig({kind:"feier", h:"Danke, " + S.k.name.trim().split(" ")[0] + ". Ihre Anfrage ist da.", t:"Sie erhalten ein persönliches Angebot. Für Rückfragen rufen wir Sie an.", z:[["Anlass", x.anlass],["Personen", x.pers || "noch offen"],["Wunschtermin", wann],["Ort", x.form]]}, {art:"f", titel:x.anlass + ", " + (x.pers || "?") + " Personen, " + wann, det:S.k.name + ", " + S.k.tel + ", " + x.form}); }
});
addEventListener("hashchange", () => { $("#fenster").open && $("#fenster").close(); S.err = []; render(true); });

// ---------- Bewegung: Kopfbild, Lindenplatz, Einblenden ----------
const RUHIG = matchMedia("(prefers-reduced-motion: reduce)").matches;
// Das Formular auf der Startseite tauscht nur sich selbst, damit das Kopfbild nicht neu startet
function neuW() { if (seite() === "start" && $("#wid")) { pruefeZeiten(); $("#wid").innerHTML = tform(); } else render(); }
let hwI = 0, hwAuto = true;
function buehne(i = hwI, nutzer, erst) {
  const b = $("#buehne"); if (!b) return;
  b.classList.toggle("sofort", !!erst);
  const alt = hwI; hwI = +i;
  if (nutzer) hwAuto = false;
  b.querySelectorAll(".hb").forEach((im, n) => {
    if (n === hwI) { if (!im.classList.contains("on")) { im.classList.remove("alt"); void im.offsetWidth; im.classList.add("on"); } }
    else { im.classList.toggle("alt", n === alt); im.classList.remove("on"); }
  });
  b.querySelectorAll(".bu").forEach((x, n) => x.classList.toggle("on", n === hwI));
  for (const kl of [".hw", ".wb"]) document.querySelectorAll(kl).forEach((w, n) => { w.classList.remove("on", "auto"); if (n === hwI) { void w.offsetWidth; w.classList.add("on"); if (hwAuto && !RUHIG) w.classList.add("auto"); } });
}
setInterval(() => { if (hwAuto && !RUHIG && !document.hidden && $("#buehne")) buehne((hwI + 1) % BUEHNE.length); }, 5200);
document.addEventListener("pointerover", e => { const w = e.target.closest?.(".hw,.wb"); if (w && e.pointerType === "mouse" && +w.dataset.hw !== hwI) buehne(w.dataset.hw, true); else if (w) hwAuto = false; });
document.addEventListener("pointerout", e => { if (e.target.closest?.(".hw,.wb") && e.pointerType === "mouse") { hwAuto = true; buehne(); } });
document.addEventListener("focusin", e => { const w = e.target.closest?.(".hw,.wb"); if (w && +w.dataset.hw !== hwI) buehne(w.dataset.hw, true); });
document.addEventListener("click", e => { const w = e.target.closest(".hw,.wb"); if (w) buehne(w.dataset.hw, true); });
// Der Lindenplatz oeffnet sich beim Scrollen von der Karte zur vollen Breite
let rf;
function rollen() {
  const s = $("#platz"); if (!s) return;
  const r = s.getBoundingClientRect(), vh = innerHeight;
  const p = RUHIG ? 1 : Math.min(1, Math.max(0, (vh - r.top) / (vh * .8)));
  s.style.setProperty("--p", p.toFixed(3));
}
// Auf der Startseite liegt die Kopfzeile durchsichtig ueber dem Bild, bis gescrollt wird
let katAkt = "";
function katSpur() {
  const l = document.querySelectorAll("#liste .kat"); if (!l.length) return;
  let akt = l[0]; for (const k of l) if (k.getBoundingClientRect().top < 170) akt = k; else break;
  const id = akt.id.slice(4); if (id === katAkt && $("#kb-" + id)?.hasAttribute("aria-current")) return; katAkt = id;
  document.querySelectorAll(".kats button").forEach(b => b.removeAttribute("aria-current"));
  const b = $("#kb-" + id), leiste = $(".kats"); if (!b) return;
  b.setAttribute("aria-current", "true"); leiste.scrollLeft = b.offsetLeft - leiste.clientWidth / 2 + b.offsetWidth / 2;
}
function kopfZ() { $("#kopf").classList.toggle("ueber", seite() === "start" && scrollY < 24); }
addEventListener("scroll", () => { if (!rf) rf = requestAnimationFrame(() => { rf = 0; rollen(); katSpur(); $("#kopf").classList.add("weich"); kopfZ(); }); }, {passive:true});
addEventListener("resize", rollen);
// Karten und Bloecke erscheinen einmal, wenn sie ins Bild kommen
const seher = "IntersectionObserver" in window && !RUHIG ? new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) { e.target.classList.add("da"); seher.unobserve(e.target); } }), {rootMargin:"0px 0px -8% 0px"}) : null;
function zeigen() {
  if (!seher) return;
  document.querySelectorAll(".kachel,.stim>div,.wt,.fotos2 figure,.lobl li").forEach((el, n) => { el.classList.add("kommt"); el.style.transitionDelay = (n % 5) * 70 + "ms"; seher.observe(el); });
}

// ---------- Einblendung beim Oeffnen: das Schild pendelt ein, dann hebt sich der Vorhang ----------
(() => { const i = $("#intro"); if (!i) return; const weg = () => i.remove(); if (RUHIG) return weg(); i.addEventListener("click", weg); setTimeout(weg, 3100); })();

// ---------- Start: Eingaben ueberleben ein neues Laden der Seite ----------
const hot = window.claude?.hot;
function start(d) {
  if (d && d.S) for (const k of Object.keys(S)) if (d.S[k] !== undefined && typeof d.S[k] === typeof S[k]) S[k] = d.S[k];
  hot?.snapshot?.(() => ({S}));
  render(true);
}
hot?.ready ? hot.ready(start) : start(hot?.data ?? {});
