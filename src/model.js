// ============================================================
// Trim v0.80c – Shared model
// Lean Information framework (c) Ron Hyams / leaninformation.com
// CC BY-ND 4.0 – attribute names and pairings are used verbatim.
// Loaded by content script, service worker (importScripts) and popup.
// ============================================================

var TRIM_PAIRS = [
  {
    id: 'meaningless', number: 1,
    wasteful: 'Meaningless', lean: 'Relevant', label: 'Meaningless',
    color: '#0072b2', style: 'solid',
    guidance: 'Define the information needed and keep it plain.',
    suggestions: ['Needed', 'Plain']
  },
  {
    id: 'ambiguous', number: 2,
    wasteful: 'Ambiguous', lean: 'Specific', label: 'Ambiguous',
    color: '#e69f00', style: 'dashed',
    guidance: 'Ensure it is well named, structured, and designed.',
    suggestions: ['Named', 'Structured', 'Designed']
  },
  {
    id: 'incorrect', number: 3,
    wasteful: 'Incorrect', lean: 'Correct', label: 'Incorrect',
    color: '#cc79a7', style: 'double',
    guidance: 'Ensure it is authentic and governed.',
    suggestions: ['Authentic', 'Governed']
  },
  {
    id: 'incomplete', number: 4,
    wasteful: 'Incomplete', lean: 'Complete', label: 'Incomplete',
    color: '#009e73', style: 'dotted',
    guidance: 'Keep it inclusive and contextualized.',
    suggestions: ['Inclusive', 'Contextualized']
  }
];

var TRIM_PAIR_UI = {
  de: {
    meaningless: {
      wasteful: 'Bedeutungslos', lean: 'Relevant', label: 'Bedeutungslos',
      guidance: 'Formuliere die benötigte Information klar und knapp.',
      suggestions: ['Benötigt', 'Einfach']
    },
    ambiguous: {
      wasteful: 'Mehrdeutig', lean: 'Spezifisch', label: 'Mehrdeutig',
      guidance: 'Benenne, strukturiere und gestalte sie eindeutig.',
      suggestions: ['Benannt', 'Strukturiert', 'Gestaltet']
    },
    incorrect: {
      wasteful: 'Falsch', lean: 'Richtig', label: 'Falsch',
      guidance: 'Stelle sicher, dass sie authentisch und gesteuert ist.',
      suggestions: ['Authentisch', 'Gesteuert']
    },
    incomplete: {
      wasteful: 'Unvollständig', lean: 'Vollständig', label: 'Unvollständig',
      guidance: 'Halte sie inklusiv und kontextualisiert.',
      suggestions: ['Inklusiv', 'Kontextualisiert']
    }
  }
};

// Compatibility alias for v0.6 code/data terminology.
TRIM_PAIRS.forEach(function (p) { p.solutions = p.suggestions; });

function trimPair(id) {
  for (var i = 0; i < TRIM_PAIRS.length; i++) {
    if (TRIM_PAIRS[i].id === id) return TRIM_PAIRS[i];
  }
  return null;
}

function trimPairText(pair) {
  return pair ? pair.wasteful + ' \u2192 ' + pair.lean : '';
}

function trimPairUi(pair, lang) {
  if (!pair) return null;
  var local = TRIM_PAIR_UI[lang] && TRIM_PAIR_UI[lang][pair.id];
  return local || pair;
}

function trimPairTextLocalized(pair, lang) {
  var ui = trimPairUi(pair, lang);
  return ui ? ui.wasteful + ' \u2192 ' + ui.lean : '';
}

function trimSuggestionText(name, lang) {
  if (!name) return name;
  for (var i = 0; i < TRIM_PAIRS.length; i++) {
    var pair = TRIM_PAIRS[i];
    var idx = pair.suggestions.indexOf(name);
    if (idx < 0) continue;
    var local = TRIM_PAIR_UI[lang] && TRIM_PAIR_UI[lang][pair.id];
    if (local && local.suggestions && local.suggestions[idx]) return local.suggestions[idx];
    return name;
  }
  return name;
}

var TRIM_I18N = {
  de: {
    cockpit: 'Trim Cockpit', capture: 'Neu aufnehmen', close: 'Schliessen',
    canSaveTime: 'Kannst du Menschen Zeit sparen?', vocabHelp: 'Begriffe & Hilfe',
    marking: 'Markierung', markings: 'Markierungen', open: 'offen',
    partial: 'unvollständig', done: 'vollständig', openCount: 'noch offen',
    myFlags: 'Meine Flags', brandSub: 'für Lean Information',
    noSel: 'Keine Markierung',
    selHint: 'Ziehe ein Rechteck über die Aufnahme oder wähle eine bestehende Markierung.',
    pickWaste: 'Wähle das beste Attributpaar aus Verschwendung → Lean Information.',
    pickSol: 'Wähle mindestens einen Verbesserungsvorschlag.',
    complete: 'Klassifizierung vollständig.',
    flagLabel: 'Flag', infoCaptured: 'Information erfasst:',
    opportunity: 'Möglichkeit',
    opportunityHint: 'Wähle für dieses Flag das passendste Attributpaar aus Verschwendung → Lean Information (1–4).',
    wasteLean: 'Verschwendung → Lean Information', improvSug: 'Verbesserungsvorschläge für die Zielgruppe',
    improvement: 'Verbesserung',
    improvementHint: 'Wähle einen oder mehrere Verbesserungsvorschläge. Zusätzliche Hinweise gehören in den Kommentar.',
    priority: 'Priorität', comment: 'Kommentar', optional: 'Optional',
    important: 'Wichtig', urgent: 'Dringend', chooseClick: 'Klicken',
    high: 'Hoch', medium: 'Mittel', low: 'Niedrig', critical: 'Kritisch',
    criticality: 'Kritikalität',
    efficiency: 'Effizienz',
    cadence: 'Kadenz',
    urgencyDays: 'Dringlichkeit / Beheben in Tagen',
    severity: 'Schweregrad',
    minutesSaved: 'Eingesparte Minuten',
    audienceSize: 'Anzahl Betroffene',
    creationFrequency: 'Erstellungshäufigkeit',
    once: 'Einmalig',
    yearly: 'Jährlich',
    monthly: 'Monatlich',
    weekly: 'Wöchentlich',
    daily: 'Täglich',
    score: 'Score',
    prioHint: 'Wenn sich nichts ändert: Was ist der realistische schlimmste Fall?',
    notePh: 'Erkläre die Verbesserungsvorschläge und die Priorisierung; ergänze bei Bedarf weitere Hinweise.',
    save: 'Session speichern', expJson: 'JSON', expPng: 'Bild',
    needMark: 'Noch keine Markierung gesetzt.',
    needClass: 'Markierungen ohne vollständige Klassifikation: ',
    saved: 'Lokal gespeichert. Sichtbar im Popup der Erweiterung.',
    saveFail: 'Speichern fehlgeschlagen – der lokale Speicher ist voll. Exportiere die Session als JSON.',
    savedWithTime: 'Danke, dass du Trim genutzt hast. Sitzung beendet nach {time}.',
    hintDraw: 'Ziehen zum Markieren · 1–4 klassifizieren · Entf löscht · Esc schliesst',
    trigger: 'Trim', discard: 'Markierungen verwerfen und schliessen?',
    sessions: 'Sitzungen', noSessions: 'Noch keine Sitzung gespeichert.',
    captureNow: 'Jetzt aufnehmen', exportAll: 'Alle als JSON', clearAll: 'Alle löschen',
    shortcut: 'Tastenkürzel ändern', confirmClear: 'Alle gespeicherten Sessions löschen?',
    cannotCapture: 'Diese Seite lässt sich nicht aufnehmen (z. B. Browser-Seiten oder der Web Store).',
    searchFlagsPh: 'Meine Flags durchsuchen …',
    vocabSearchTitle: 'Begriffe durchsuchen',
    vocabSearchPh: 'z. B. Rechtzeitigkeit, timeliness, Authentisch …',
    vocabSearchHint: 'Suche nach einem Begriff oder einer Verbesserung und zeige die Lean-Information-Taxonomie an.',
    vocabNoResults: 'Kein passender Begriff gefunden.',
    infoProtectionTitle: 'Informationsschutz',
    infoProtectionText: 'Trim arbeitet lokal und hat kein Backend. Prüfe trotzdem, ob deine Organisation das Werkzeug freigibt, welche Informationen du damit bearbeiten darfst und ob Datenschutz- oder Vertraulichkeitsregeln die Nutzung erlauben. Verwende keine persönlichen, vertraulichen, unveröffentlichten oder proprietären Informationen, wenn deine Vorgaben dies untersagen.',
    feedbackTitle: 'Feedback on Trim',
    feedbackHint: 'Erfasse hier Feedback zur Anwendung oder Hinweise, wenn Trim bzw. die Hilfe unklar ist. Das Feedback wird nur lokal in diesem Browser gespeichert und nicht automatisch an jemanden gesendet. Exportiere es als JSON, wenn du es teilen möchtest.',
    feedbackPh: 'Was sollten wir an Trim verbessern?',
    feedbackSave: 'Lokal speichern',
    feedbackExport: 'Feedback als JSON',
    feedbackClear: 'Feedback löschen',
    feedbackSaved: 'Feedback lokal gespeichert.',
    feedbackEmpty: 'Noch kein lokales Feedback vorhanden.',
    feedbackCount: 'lokale Feedback-Einträge',
    confirmFeedbackClear: 'Alle lokal gespeicherten Feedback-Einträge löschen?',
    helpTitle: 'Trim Begriffe & Hilfe', helpClose: 'Hilfe schliessen',
    helpArtifact: 'Artefakt – die gesamte Informationseinheit, Datei oder Seite, auf der Flags gesetzt werden.',
    helpSession: 'Sitzung – ein einzelner Trim-Flagging-Vorgang auf einer Aufnahme.',
    helpMarkup: 'Markierungsbildschirm – die Aufnahme, auf der Markierungen gesetzt und beschriftet werden.',
    helpPair: 'Attributpaar – ein Paar aus Verschwendung → Lean Information, z. B. Falsch → Richtig.',
    helpSuggestion: 'Verbesserungsvorschlag – eine konkrete Verbesserung innerhalb des gewählten Paars, z. B. Authentisch.',
    helpString: 'Attributstring – das Attributpaar plus die ausgewählten Verbesserungsvorschläge.',
    helpPriority: 'Priorität – BTS aus Schweregrad, Dringlichkeit und Zeitverlust. VTS-Entwurf ergänzt Aufwand, Reichweite und Nutzungshäufigkeit. Andon: Rot, Amber, Grün; Aufwand beeinflusst nur die Bearbeitungsreihenfolge.',
    helpComment: 'Kommentar – zusätzliche Erläuterung zu einem Flag.',
    helpMyFlags: 'Meine Flags – alle Flags der Sitzung, nach Priorität sortiert. Anklicken zum Bearbeiten.'
  },
  en: {
    cockpit: 'Trim cockpit', capture: 'Capture again', close: 'Close', brandSub: 'for Lean Information',
    canSaveTime: 'Can you save people time?', vocabHelp: 'Vocabulary & Help',
    marking: 'Marking', markings: 'Markings', open: 'open',
    partial: 'incomplete', done: 'complete', openCount: 'still open',
    myFlags: 'My Flags',
    noSel: 'No marking selected',
    selHint: 'Drag a rectangle on the capture or pick an existing marking.',
    pickWaste: 'Pick the best Wasteful → Lean Information attribute pair.',
    pickSol: 'Pick at least one improvement suggestion.',
    complete: 'Classification complete.',
    flagLabel: 'Flag', infoCaptured: 'Information Captured:',
    opportunity: 'Opportunity',
    opportunityHint: 'Select this flag’s best Wasteful → Lean Information attribute pair (1–4).',
    wasteLean: 'Wasteful → Lean Information', improvSug: 'Improvement Suggestions for its Audience',
    improvement: 'Improvement',
    improvementHint: 'Select one or more improvement suggestions. Use Comments for any additional input.',
    priority: 'Priority', comment: 'Comment', optional: 'Optional',
    important: 'Important', urgent: 'Urgent', chooseClick: 'Choose and click',
    high: 'High', medium: 'Medium', low: 'Low', critical: 'Critical',
    criticality: 'Criticality',
    efficiency: 'Efficiency',
    cadence: 'Cadence',
    urgencyDays: 'Urgency / Fix in Days',
    severity: 'Severity',
    minutesSaved: 'Minutes Saved',
    audienceSize: 'Audience Size',
    creationFrequency: 'Creation Frequency',
    once: 'Once',
    yearly: 'Yearly',
    monthly: 'Monthly',
    weekly: 'Weekly',
    daily: 'Daily',
    score: 'Score',
    prioHint: 'If nothing changes, what is the realistic worst case?',
    notePh: 'Explain your improvement suggestion(s) and flag prioritization, e.g. benefit to others: time, money or reduced risk, process, audience, timeliness.',
    save: 'Save session', expJson: 'JSON', expPng: 'Image',
    needMark: 'No marking has been drawn yet.',
    needClass: 'Markings without a complete classification: ',
    saved: 'Saved locally. Visible in the extension popup.',
    saveFail: 'Could not save – local storage is full. Export the session as JSON.',
    savedWithTime: 'Thank you for using Trim to improve our information. Session completion: {time}.',
    hintDraw: 'Drag to draw · 1–4 classifies · Del removes · Esc closes',
    trigger: 'Trim', discard: 'Discard markings and close?',
    sessions: 'Sessions', noSessions: 'No session saved yet.',
    captureNow: 'Capture now', exportAll: 'Export all as JSON', clearAll: 'Delete all',
    shortcut: 'Change shortcut', confirmClear: 'Delete all saved sessions?',
    cannotCapture: 'This page cannot be captured (browser pages or the Web Store, for example).',
    searchFlagsPh: 'Search My Flags …',
    vocabSearchTitle: 'Search vocabulary',
    vocabSearchPh: 'e.g. timeliness, Authentic, Needed …',
    vocabSearchHint: 'Search a term or improvement and show where it belongs in the Lean Information taxonomy.',
    vocabNoResults: 'No matching vocabulary found.',
    infoProtectionTitle: 'Information protection',
    infoProtectionText: 'Trim works locally and has no backend. Still check whether your organization approves the tool, what information you are allowed to process, and whether privacy or confidentiality rules permit that use. Do not use personal, confidential, unreleased, or proprietary information when your policies prohibit it.',
    feedbackTitle: 'Feedback on Trim',
    feedbackHint: 'Use this for product feedback or when Trim or its Help is unclear. Feedback is stored only in this browser and is not sent to anyone automatically. Export it as JSON if you want to share it.',
    feedbackPh: 'What should we improve in Trim?',
    feedbackSave: 'Save locally',
    feedbackExport: 'Export feedback JSON',
    feedbackClear: 'Delete feedback',
    feedbackSaved: 'Feedback saved locally.',
    feedbackEmpty: 'No local feedback saved yet.',
    feedbackCount: 'local feedback entries',
    confirmFeedbackClear: 'Delete all locally saved feedback?',
    helpTitle: 'Trim Vocabulary & Help', helpClose: 'Close help',
    helpArtifact: 'Artifact – the entire piece of information, file, or page on which flags are planted.',
    helpSession: 'Session – one Trim flagging experience on a capture.',
    helpMarkup: 'Markup Screen – the capture where flags are planted and labelled.',
    helpPair: 'Attribute Pair – one Wasteful → Lean Information pair, e.g. Incorrect → Correct.',
    helpSuggestion: 'Improvement Suggestion – a concrete improvement within the selected pair, e.g. Authentic.',
    helpString: 'Attribute String – the attribute pair plus the selected improvement suggestions.',
    helpPriority: 'Priority – BTS uses Severity, Urgency and Delay. VTS draft adds Effort, Reach and Frequency. Andon: Red, Amber, Green; Effort changes fix order only.',
    helpComment: 'Comment – additional input for a flag.',
    helpMyFlags: 'My Flags – all flags in the session, sorted by priority. Click one to edit it.'
  }
};

function trimLangFrom(code) {
  return (code && code.toLowerCase().indexOf('de') === 0) ? 'de' : 'en';
}

/* Trim TPS v1.0, locked workbook 2026-12-03. Pure scoring functions. */
var TRIM_TPS_CONFIG = Object.freeze({version:'v1.0-2026-12-03', reachScale:'Team', riskWeight:0.65, efficiencyWeight:0.35, redThreshold:80, amberThreshold:61, highReachThreshold:1000, reviewThresholdHours:10000});
function trimTpsBand(x) { return Number.isInteger(x) && x>=1 && x<=5; }
function trimTpsReach(n, scale) {
  if (!Number.isSafeInteger(n) || n<1) return null;
  var bounds=scale==='Enterprise'?[1,10,100,1000,10000]:[1,2,20,50,100];
  return bounds.filter(function(b){return n>=b;}).length;
}
function trimTpsRate(s,u,d,r,f) {
  if (![s,u,d].every(trimTpsBand)) return null;
  var extended=r!==undefined || f!==undefined;
  if (extended && ![r,f].every(trimTpsBand)) return null;
  var risk=(s+u)/2, efficiency=extended?(d+r+f)/3:d;
  // Exact integer arithmetic for the fixed 65/35 weighting; half up as Excel.
  var numerator=extended?25*(39*(s+u)+14*(d+r+f)-120):25*(13*(s+u)+14*d-40);
  var denominator=extended?120:40;
  var score=Math.floor((2*numerator+denominator)/(2*denominator));
  var andon=s===5 || (score>=80 && s>=4)?'RED':s===4 || score>=61?'AMBER':'GREEN';
  var reason=s===5?'critical_severity':andon==='RED'?'red_threshold':s===4 && score<61?'defect_floor':score>=61?'amber_threshold':'below_threshold';
  return {score:score,risk:risk,efficiency:efficiency,andon:andon,classification:s>=4?'Defect':'Waste',reason:reason,deadline_business_days:andon==='RED'?2:andon==='AMBER'?5:null};
}
function trimTpsDue(raised, days) {
  if (!days || !raised) return null;
  var d=new Date(raised); if (!Number.isFinite(d.getTime())) return null;
  while(days>0){d.setDate(d.getDate()+1);if(d.getDay()!==0 && d.getDay()!==6)days--;}
  return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
}
function trimTpsEvaluate(x,scale) {
  x=x||{};scale=scale||TRIM_TPS_CONFIG.reachScale;
  var b=trimTpsRate(x.severity,x.urgency,x.delay);
  var r=trimTpsReach(x.reachPeople,scale); if(r===null && trimTpsBand(x.reachBand))r=x.reachBand;
  var reach=Number.isSafeInteger(x.reachPeople)&&x.reachPeople>0?x.reachPeople:trimTpsBand(r)?(scale==='Enterprise'?[3,30,300,3000,10000]:[1,10,35,75,100])[r-1]:null;
  var v=b && trimTpsBand(x.effort) && trimTpsBand(r) && trimTpsBand(x.frequency)?trimTpsRate(x.severity,x.urgency,x.delay,r,x.frequency):null;
  var high=reach!==null && reach>=1000;
  var exact=typeof x.exactDelayMinutes==='number' && Number.isFinite(x.exactDelayMinutes) && x.exactDelayMinutes>=0;
  var readers=typeof x.readerShare==='number' && Number.isFinite(x.readerShare) && x.readerShare>=0 && x.readerShare<=100;
  var evidence=typeof x.evidence==='string' && !!x.evidence.trim();
  var gross=null, effort=v?[40,22,10,3,0.5][x.effort-1]:10;
  if(v && (!high || (exact && readers && evidence && Number.isSafeInteger(x.reachPeople) && x.reachPeople>=1000))) {
    gross=(exact?x.exactDelayMinutes/60:[0.125,0.375,0.75,1.5,2.5][x.delay-1])*reach*(readers?x.readerShare/100:1)*[1,4,12,52,250][x.frequency-1];
    if(!Number.isFinite(gross))gross=null;
  }
  // BTS is the flagger's assessment. VTS is explicitly a draft, not a reviewed result.
  // Never downgrade the BTS colour on the basis of an unreviewed draft.
  var rank={GREEN:1,AMBER:2,RED:3};
  var useDraft=!!(b && v && rank[v.andon]>=rank[b.andon]);
  var active=useDraft?v:b;
  var partialCritical=!b && x.severity===5;
  var order=active?active.andon==='GREEN'?(gross===null?null:gross/effort):active.score/effort:null;
  return {model:'TPS-v1.0',settings_version:TRIM_TPS_CONFIG.version,settings:{risk_weight:0.65,efficiency_weight:0.35,red_threshold:80,amber_threshold:61,red_severity_cap:true,reach_scale:scale},bts:b,vts_draft:v,active_andon:active?active.andon:partialCritical?'RED':null,active_score:active?active.score:null,active_mode:useDraft?'VTS_DRAFT':b?'BTS':null,reach_band:r,reach_estimate_people:reach,high_reach:high,high_reach_inputs_complete:!high||(exact&&readers&&evidence&&Number.isSafeInteger(x.reachPeople)&&x.reachPeople>=1000),gross_hours_per_year_estimate:gross,effort_hours_estimate:effort,second_review_required:!!(gross!==null && gross>10000),fix_order_preview:order,bts_due_date: b?trimTpsDue(x.raisedAt,b.deadline_business_days):partialCritical?trimTpsDue(x.raisedAt,2):null};
}
function trimTpsCompare(a,b){
  var rank={RED:3,AMBER:2,GREEN:1};
  var ar=rank[a.active_andon]||0,br=rank[b.active_andon]||0;
  if(ar!==br)return br-ar;
  if(a.fix_order_preview!==b.fix_order_preview){if(a.fix_order_preview===null)return 1;if(b.fix_order_preview===null)return -1;return b.fix_order_preview-a.fix_order_preview;}
  return (b.active_score===null?-1:b.active_score)-(a.active_score===null?-1:a.active_score);
}
if(typeof module!=='undefined' && module.exports) module.exports={rate:trimTpsRate,reach:trimTpsReach,evaluate:trimTpsEvaluate,compare:trimTpsCompare,due:trimTpsDue};
