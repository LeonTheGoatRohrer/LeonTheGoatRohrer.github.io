<template>
  <div class="gd">
    <header class="gd-bar">
      <a class="gd-brand" href="#overview" aria-label="Zur Uebersicht">
        <span class="gd-brand-mark">GS</span>
        <span class="gd-brand-text">
          <strong>Gutachten-System</strong>
          <small>statische Demo</small>
        </span>
      </a>
      <nav class="gd-nav" aria-label="Hauptnavigation">
        <a href="#prozess">Prozess</a>
        <a href="#daten">Daten</a>
        <a href="#output">Output</a>
        <a href="#review">Review</a>
      </nav>
      <span class="gd-bar-badge">
        <span class="gd-ic" v-html="icons.lock" aria-hidden="true" />
        Demo · kein Upload
      </span>
    </header>

    <!-- LANDING HERO (Catppuccin Mocha, dunkel) -->
    <section id="overview" class="gd-hero">
      <div class="gd-hero-glow" aria-hidden="true"></div>

      <div class="gd-shapes" aria-hidden="true">
        <div
          v-for="(s, i) in shapes"
          :key="i"
          class="gd-shape"
          :class="s.pos"
          :style="{
            '--w': s.w + 'px',
            '--h': s.h + 'px',
            '--r': s.r + 'deg',
            '--delay': s.delay + 's',
            '--grad': s.grad,
          }"
        >
          <div class="gd-shape-float">
            <div class="gd-shape-body"></div>
          </div>
        </div>
      </div>

      <div class="gd-hero-content">
        <span class="gd-badge gd-fu" :style="{ '--fu': 0 }">
          <span class="gd-badge-dot" aria-hidden="true"></span>
          Gutachten-Aufbereitung · statische Demo
        </span>

        <h1 class="gd-hero-title">
          <span class="gd-fu" :style="{ '--fu': 1 }">Vom Rohdaten-Ordner</span>
          <span class="gd-fu gd-hero-title-grad" :style="{ '--fu': 2 }">zum prüfbaren Gutachten-Entwurf</span>
        </h1>

        <p class="gd-hero-sub gd-fu" :style="{ '--fu': 3 }">
          {{ project.name }} · {{ project.object_address }} · {{ project.object_type }}.
          Laborwerte bereinigen, Proben zusammenführen und bewerten, den Word-Entwurf
          vorbereiten — nachvollziehbar und fachlich vorsichtig.
        </p>

        <div class="gd-cta gd-fu" :style="{ '--fu': 4 }">
          <a class="gd-btn gd-btn-primary" href="#prozess">
            <span class="gd-ic" v-html="icons.layers" aria-hidden="true" />
            Prozess ansehen
          </a>
          <a class="gd-btn gd-btn-glass" href="#output">
            <span class="gd-ic" v-html="icons.fileCheck" aria-hidden="true" />
            Zum Word-Entwurf
          </a>
        </div>

        <ul class="gd-trust gd-trust-dark gd-fu" :style="{ '--fu': 5 }" aria-label="Grenzen der Demo">
          <li><span class="gd-ic" v-html="icons.lock" aria-hidden="true" /> Kein Upload</li>
          <li><span class="gd-ic" v-html="icons.lock" aria-hidden="true" /> Kein Login</li>
          <li><span class="gd-ic" v-html="icons.lock" aria-hidden="true" /> Kein Backend</li>
        </ul>
      </div>

      <div class="gd-hero-fade" aria-hidden="true"></div>
    </section>

    <main class="gd-main">
      <!-- KENNZAHLEN (Bruecke dunkel -> hell) -->
      <section class="gd-stats reveal" aria-label="Projektkennzahlen">
        <article class="gd-stat">
          <span class="gd-stat-ic" v-html="icons.droplet" aria-hidden="true" />
          <strong>{{ state.lab_values.length }}</strong>
          <span>Laborwerte</span>
        </article>
        <article class="gd-stat">
          <span class="gd-stat-ic" v-html="icons.table" aria-hidden="true" />
          <strong>{{ state.master_samples.length }}</strong>
          <span>Masterzeilen</span>
        </article>
        <article class="gd-stat is-critical">
          <span class="gd-stat-ic" v-html="icons.alert" aria-hidden="true" />
          <strong>{{ criticalCount }}</strong>
          <span>kritisch bewertet</span>
        </article>
        <article class="gd-stat is-open">
          <span class="gd-stat-ic" v-html="icons.fileCheck" aria-hidden="true" />
          <strong>{{ openCount }}</strong>
          <span>offene Prüfpunkte</span>
        </article>
      </section>

      <!-- PROZESS (echte 17 Schritte aus dem Prototyp) -->
      <section id="prozess" class="gd-workflow reveal">
        <aside class="gd-steppanel" aria-label="Prozessschritte">
          <div class="gd-panel-heading">
            <span class="gd-eyebrow gd-eyebrow-quiet">Prototyp · Gutachten-Aufbereitung</span>
            <h2>Ablauf in 17 Schritten</h2>
            <p class="gd-step-progress">Schritt {{ currentStep.number }} von {{ processSteps.length }}</p>
          </div>
          <div class="gd-step-list">
            <button
              v-for="(step, index) in processSteps"
              :key="step.id"
              class="gd-step"
              :class="{ active: activeStep === index }"
              type="button"
              @click="activeStep = index"
            >
              <span class="gd-step-no">{{ step.number }}</span>
              <span class="gd-step-body">
                <strong>{{ step.title }}</strong>
                <small>{{ step.label }}</small>
              </span>
              <span
                v-if="isFunctional(step)"
                class="gd-step-flag"
                title="Funktionsfaehig"
                aria-label="Funktionsfaehig"
              >
                <span class="gd-ic" v-html="icons.check" aria-hidden="true" />
              </span>
            </button>
          </div>
        </aside>

        <article class="gd-card gd-process-card">
          <div class="gd-card-head">
            <div>
              <span class="gd-eyebrow gd-eyebrow-quiet">Schritt {{ currentStep.number }} von {{ processSteps.length }}</span>
              <h2>{{ currentStep.title }}</h2>
            </div>
            <span class="gd-chip" :class="{ ok: isFunctional(currentStep) }">{{ currentStep.label }}</span>
          </div>
          <p class="gd-muted gd-step-goal">{{ currentStep.goal }}</p>

          <div class="gd-detail-grid">
            <div class="gd-detail-block">
              <span class="gd-detail-title">So arbeitet der Schritt</span>
              <ul class="gd-actions">
                <li v-for="action in currentStep.actions" :key="action">
                  <span class="gd-ic" v-html="icons.check" aria-hidden="true" />
                  {{ action }}
                </li>
              </ul>
            </div>
            <div class="gd-detail-block">
              <span class="gd-detail-title">Eingaben</span>
              <div class="gd-tags">
                <span v-for="input in currentStep.inputs" :key="input">{{ input }}</span>
              </div>
            </div>
          </div>

          <div class="gd-result">
            <span class="gd-ic" v-html="icons.fileCheck" aria-hidden="true" />
            <span><strong>Ergebnis:</strong> {{ currentStep.result }}</span>
          </div>

          <div class="gd-note">
            <span class="gd-ic" v-html="icons.lock" aria-hidden="true" />
            <span>
              Diese Online-Version zeigt den echten Prototyp-Ablauf als statische Preview.
              Upload und Bearbeitung laufen lokal im Prototyp und sind hier absichtlich eingefroren.
            </span>
          </div>
        </article>
      </section>

      <!-- DATEN -->
      <section id="daten" class="gd-data reveal">
        <article class="gd-card">
          <div class="gd-card-head">
            <div>
              <span class="gd-eyebrow gd-eyebrow-quiet">Dateien</span>
              <h2>Gesicherte Originale</h2>
            </div>
            <span class="gd-chip">{{ state.file_inventory.length }} Dateien</span>
          </div>
          <div class="gd-rows">
            <div v-for="file in state.file_inventory" :key="file.path" class="gd-row">
              <span class="gd-row-ic" v-html="icons.shield" aria-hidden="true" />
              <span class="gd-row-name">{{ file.name }}</span>
              <strong class="gd-row-tag">{{ file.category }}</strong>
            </div>
          </div>
        </article>

        <article class="gd-card">
          <div class="gd-card-head">
            <div>
              <span class="gd-eyebrow gd-eyebrow-quiet">Vor-Ort</span>
              <h2>Erfasste Messwerte</h2>
            </div>
            <span class="gd-chip">{{ state.field_measurements.length }} Zeilen</span>
          </div>
          <div class="gd-fields">
            <button
              v-for="sample in state.field_measurements"
              :key="sample.probe"
              type="button"
              class="gd-field"
              :class="{ active: selectedProbe === sample.probe }"
              @click="selectedProbe = sample.probe"
            >
              <span class="gd-field-no">{{ sample.probe }}</span>
              <span class="gd-field-pos">{{ sample.position }}</span>
              <small>{{ sample.drill_depth_mm }} mm · {{ sample.carbonation }}</small>
            </button>
          </div>
        </article>

        <article class="gd-card gd-table-card">
          <div class="gd-card-head">
            <div>
              <span class="gd-eyebrow gd-eyebrow-quiet">Labor</span>
              <h2>Chloridwerte</h2>
            </div>
            <span class="gd-chip">Excel bereinigt</span>
          </div>
          <div class="gd-table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Probe</th>
                  <th>Bezeichnung</th>
                  <th>Chlorid</th>
                  <th>Quelle</th>
                  <th>Sicherheit</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="value in state.lab_values" :key="value.probe">
                  <td>{{ value.probe }}</td>
                  <td>{{ value.sample_label }}</td>
                  <td>{{ value.chloride_display }} {{ value.unit }}</td>
                  <td>{{ value.source }}</td>
                  <td>{{ value.confidence }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </article>
      </section>

      <!-- MASTER -->
      <section class="gd-card gd-master reveal">
        <div class="gd-card-head">
          <div>
            <span class="gd-eyebrow gd-eyebrow-quiet">Master-Probenliste</span>
            <h2>Bewertungsvorschlag</h2>
          </div>
          <div class="gd-legend">
            <span class="gd-legend-red">kritisch</span>
            <span class="gd-legend-check">Prüfung</span>
            <span class="gd-legend-ok">normal</span>
          </div>
        </div>
        <div class="gd-table-wrap">
          <table>
            <thead>
              <tr>
                <th>Probe</th>
                <th>Position</th>
                <th>Bohrtiefe</th>
                <th>Höhe</th>
                <th>Chlorid</th>
                <th>Karbonatisierung</th>
                <th>Bewertung</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="sample in state.master_samples"
                :key="sample.probe"
                :class="`gd-row-${sample.color}`"
              >
                <td>{{ sample.probe }}</td>
                <td>{{ sample.position || "offen" }}</td>
                <td>{{ sample.drill_depth_mm || "offen" }}</td>
                <td>{{ sample.height_cm || "offen" }}</td>
                <td>{{ sample.chloride_display }}</td>
                <td>{{ sample.carbonation || "offen" }}</td>
                <td>{{ sample.rating }}</td>
                <td>{{ sample.status }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- OUTPUT -->
      <section id="output" class="gd-output reveal">
        <div class="gd-card gd-output-copy">
          <span class="gd-eyebrow gd-eyebrow-quiet">Finaler Output</span>
          <h2>Fertiger Word-Entwurf</h2>
          <p class="gd-muted">
            Das Ziel des Workflows ist ein prüfbarer DOCX-Entwurf. Dieser Demo-Output wurde
            aus den bereinigten Laborwerten, den Vor-Ort-Werten und der Master-Probenliste
            vorbereitet.
          </p>
          <a class="gd-btn gd-btn-primary gd-download" :href="reportDownload.href" download>
            <span class="gd-ic" v-html="icons.download" aria-hidden="true" />
            Word-Entwurf herunterladen
          </a>
          <small class="gd-muted">
            Statischer Demo-Download. Fachliche Schlussfolgerungen und finale Freigabe bleiben
            beim Sachverständigen.
          </small>
        </div>
        <article class="gd-card">
          <div class="gd-card-head">
            <div>
              <span class="gd-eyebrow gd-eyebrow-quiet">Exportpaket</span>
              <h2>{{ reportDownload.fileName }}</h2>
            </div>
            <span class="gd-chip warning">SV-Freigabe offen</span>
          </div>
          <dl class="gd-details">
            <div>
              <dt>Quelle</dt>
              <dd>{{ state.outputs.report_docx }}</dd>
            </div>
            <div>
              <dt>Enthält</dt>
              <dd>Projektstammdaten, Probenübersicht, Bewertungsvorschläge und Review-Hinweise</dd>
            </div>
            <div>
              <dt>Grenze</dt>
              <dd>Kein Ersatz für die finale technische Beurteilung durch den SV</dd>
            </div>
          </dl>
        </article>
      </section>

      <!-- REVIEW -->
      <section id="review" class="gd-review reveal">
        <figure class="gd-side-photo">
          <img src="/demo/tiefgarage-detail.jpg" alt="Bauteildetail aus der Besichtigung" />
        </figure>
        <article class="gd-card">
          <div class="gd-card-head">
            <div>
              <span class="gd-eyebrow gd-eyebrow-quiet">Qualitätskontrolle</span>
              <h2>Review-Bericht</h2>
            </div>
            <span class="gd-chip warning">SV-Freigabe offen</span>
          </div>
          <ul class="gd-review-list">
            <li><span class="gd-ic" v-html="icons.table" aria-hidden="true" /> Proben gesamt: {{ state.master_samples.length }}</li>
            <li><span class="gd-ic" v-html="icons.alert" aria-hidden="true" /> Chlorid über 1,0 Prozent: {{ criticalCount }}</li>
            <li><span class="gd-ic" v-html="icons.droplet" aria-hidden="true" /> Chlorid zwischen 0,2 und 1,0 Prozent: {{ checkCount }}</li>
            <li><span class="gd-ic" v-html="icons.fileCheck" aria-hidden="true" /> Offene Prüfpunkte: {{ openCount }}</li>
            <li><span class="gd-ic" v-html="icons.check" aria-hidden="true" /> Word-Entwurf vorbereitet, fachliche Schlussfolgerungen bleiben beim SV.</li>
          </ul>
        </article>
      </section>
    </main>

    <footer class="gd-footer">
      <span>Gutachten-System · statische Demo</span>
      <span>Messwerte und fachliche Bewertungen werden nicht erfunden.</span>
    </footer>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import state from "./data/gutachten-demo.json";
import "./gutachten.css";

const project = state.project;
const activeStep = ref(0);
const selectedProbe = ref("P01");
const reportDownload = {
  href: "/demo/Gutachten_Entwurf.docx",
  fileName: "Gutachten_Entwurf.docx",
};

// Inline lucide-style icons (MIT) — no external dependency, no network fonts.
const icons = {
  layers:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/></svg>',
  shield:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>',
  droplet:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/></svg>',
  table:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18"/><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/></svg>',
  fileCheck:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="m9 15 2 2 4-4"/></svg>',
  alert:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>',
  download:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/></svg>',
  lock:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
  check:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
};

// Animierte "Elegant Shapes" im Landing-Hero (nach Vue portiert, Catppuccin Mocha).
const shapes = [
  { w: 600, h: 140, r: 12, delay: 0.3, grad: "rgba(203, 166, 247, 0.18)", pos: "gd-shape-1" },
  { w: 500, h: 120, r: -15, delay: 0.5, grad: "rgba(137, 180, 250, 0.18)", pos: "gd-shape-2" },
  { w: 300, h: 80, r: -8, delay: 0.4, grad: "rgba(180, 190, 254, 0.18)", pos: "gd-shape-3" },
  { w: 200, h: 60, r: 20, delay: 0.6, grad: "rgba(250, 179, 135, 0.16)", pos: "gd-shape-4" },
  { w: 150, h: 40, r: -25, delay: 0.7, grad: "rgba(137, 220, 235, 0.16)", pos: "gd-shape-5" },
];

onMounted(() => {
  document.title = "Gutachten-System Demo | Leon Rohrer";

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const targets = document.querySelectorAll(".gd .reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  targets.forEach((el) => observer.observe(el));
});

// Die echten 17 Prototyp-Schritte, 1:1 aus gutachten-system/app/main.py
// (PROTOTYPE_STEPS): title, goal, actions, inputs, result, implementation_label.
const processSteps = [
  {
    id: "projekt",
    number: "01",
    title: "Projekt anlegen",
    label: "Funktionsfaehig",
    goal: "Ein neues lokales Gutachtenprojekt mit Basisdaten anlegen.",
    inputs: ["Projektname", "Objektadresse", "Auftraggeber", "Besichtigungsdatum"],
    actions: ["Projektordner vorbereiten", "Stammdaten erfassen", "Workflow mit allen Schritten initialisieren"],
    result: "Ein leeres, nachvollziehbares Projekt mit Statusdatei.",
  },
  {
    id: "dateien",
    number: "02",
    title: "Dateien importieren",
    label: "Funktionsfaehig",
    goal: "Projektdateien uebernehmen, ohne Originale zu veraendern.",
    inputs: ["Gutachten", "Labor-Excel", "Notizen", "Bildordner", "Anlagen"],
    actions: ["Originale in 00_original sichern", "Datei-Inventar erzeugen", "Namenskonflikte markieren"],
    result: "Eine geschuetzte Projektablage mit Dateiuebersicht.",
  },
  {
    id: "klassifizieren",
    number: "03",
    title: "Dateien klassifizieren",
    label: "Funktionsfaehig",
    goal: "Jede Datei einer sinnvollen Kategorie zuordnen.",
    inputs: ["Datei-Inventar"],
    actions: ["Laborwerte, Vorlage, Bilder und Anlagen erkennen", "Unklare Dateien sichtbar lassen", "Manuelle Korrektur ermoeglichen"],
    result: "Bestaetigtes Datei-Inventar als Grundlage fuer die naechsten Schritte.",
  },
  {
    id: "laborwerte",
    number: "04",
    title: "Laborwerte bereinigen",
    label: "MVP manuell",
    goal: "Schlecht formatierte Labor-Excel in eine saubere Chloridwert-Tabelle ueberfuehren.",
    inputs: ["Labor-Excel", "Probenbezeichnungen", "Chloridwerte", "Einheit"],
    actions: ["Probenzeile erkennen", "Messwertzeile erkennen", "Werte exakt uebernehmen", "Zellquelle speichern"],
    result: "Bereinigte Chloridwert-Tabelle mit Anzeige- und Hilfswerten.",
  },
  {
    id: "vor-ort",
    number: "05",
    title: "Vor-Ort-Werte erfassen",
    label: "Mobile Erfassung",
    goal: "Handschriftliche oder bereits erfasste Werte sauber digitalisieren.",
    inputs: ["Proben-Nr.", "Position", "Bohrtiefe", "Hoehe", "Bemerkung"],
    actions: ["Tabellenwerte einfuegen oder manuell erfassen", "Zahlen priorisieren", "Unlesbare Positionen offen lassen"],
    result: "Digitale Vor-Ort-Tabelle als Arbeitsgrundlage.",
  },
  {
    id: "normalisieren",
    number: "06",
    title: "Proben, Bohrtiefe und Hoehe pruefen",
    label: "CSV oder Mockdaten",
    goal: "Probenbezeichnungen normalisieren und Vor-Ort-Werte fuer den weiteren Durchlauf pruefen.",
    inputs: ["Originale Probenschreibweise", "Position", "Bohrtiefe [mm]", "Hoehe [cm]", "Karbonatisierung"],
    actions: ["Varianten wie 1, 01, P1 und Probe 1 vereinheitlichen", "Originalschreibweise behalten", "Doppelte Nummern markieren", "Bohrtiefe, Hoehe und Karbonatisierung uebernehmen", "Fehlende Werte oder Mockdaten klar markieren"],
    result: "Gepruefte Vor-Ort-Tabelle als Grundlage fuer Masterliste und Tabellen.",
  },
  {
    id: "gruppieren",
    number: "07",
    title: "Proben gruppieren",
    label: "Funktionsfaehig",
    goal: "Proben zu Beprobungsstellen zusammenfassen.",
    inputs: ["Position", "Probennummer", "Tiefenstufen"],
    actions: ["Gleiche Positionen gruppieren", "Paarweise Gruppierung vorschlagen", "Einzelproben und Sonderfaelle erlauben"],
    result: "Bestaetigte Beprobungsstellen mit zugehoerigen Proben.",
  },
  {
    id: "verbinden",
    number: "08",
    title: "Labor und Vor-Ort verbinden",
    label: "MVP manuell",
    goal: "Laborwerte ueber Probennummern mit Vor-Ort-Daten verbinden.",
    inputs: ["PXX-Probenliste", "bereinigte Laborwerte", "Vor-Ort-Tabelle"],
    actions: ["Match ueber Probennummer", "Fehlende Werte markieren", "Hinweise wie Eisen getroffen uebernehmen"],
    result: "Vorlaeufige Mastertabelle.",
  },
  {
    id: "mastertabelle",
    number: "09",
    title: "Mastertabelle erzeugen",
    label: "MVP manuell",
    goal: "Alle Probeninformationen in einer zentralen Tabelle buendeln.",
    inputs: ["Vor-Ort-Werte", "Laborwerte", "Gruppierung"],
    actions: ["Probenzeilen erzeugen", "Status je Probe berechnen", "Leere Felder sichtbar machen"],
    result: "Master-Probenliste als Hauptausgabe des Prototyps.",
  },
  {
    id: "markierung",
    number: "10",
    title: "Markierungen vorbereiten",
    label: "MVP Vorschlag",
    goal: "Sichere Bewertungsmarkierungen vorsichtig anzeigen.",
    inputs: ["Chlorid-Anzeigewert", "numerischer Hilfswert"],
    actions: ["Chlorid > 1,0 % als rot vorschlagen", "Orange nicht automatisch setzen", "Unsichere Regeln als Pruefpunkt markieren"],
    result: "Markierungsvorschlaege ohne ungepruefte Fachlogik.",
  },
  {
    id: "bilder",
    number: "11",
    title: "Bilder importieren und sortieren",
    label: "MVP Inventar",
    goal: "Fotos chronologisch anzeigen und manuelle Reihenfolge erlauben.",
    inputs: ["Bildordner", "EXIF-Datum", "Dateiname"],
    actions: ["Bilder als Liste anzeigen", "Chronologische Vorschlagsreihenfolge bilden", "Manuelle Korrektur ermoeglichen"],
    result: "Sortierte Bildliste als Grundlage fuer Zuordnung.",
  },
  {
    id: "positionsbilder",
    number: "12",
    title: "Positionsbilder zuordnen",
    label: "MVP Vorschlag",
    goal: "Jede Beprobungsstelle bekommt ein vom User bestaetigtes Positionsbild.",
    inputs: ["Beprobungsstelle", "Bildliste", "Position"],
    actions: ["Ein Bild pro Stelle auswaehlen", "Optional zweites Bild erlauben", "Zuordnung bestaetigen oder als unklar markieren"],
    result: "Bestaetigte Bildzuordnung je Beprobungsstelle.",
  },
  {
    id: "bildtexte",
    number: "13",
    title: "Bildtexte vorbereiten",
    label: "MVP Vorschlag",
    goal: "Aus Probenwerten und Gruppierung editierbare Bildtexte erzeugen.",
    inputs: ["Proben", "Position", "Bohrtiefen", "Hoehe"],
    actions: ["Tiefenbereiche vorschlagen", "Position und Hoehe einsetzen", "Text manuell editierbar lassen"],
    result: "Bildtextvorschlaege fuer spaeteren Bericht.",
  },
  {
    id: "karbonatisierung",
    number: "14",
    title: "Karbonatisierung erfassen",
    label: "MVP Nachtrag",
    goal: "Karbonatisierungswerte pro Beprobungsstelle frei erfassen.",
    inputs: ["Beprobungsstelle", "Karbonatisierungsbild", "freier Wert"],
    actions: ["Freie Eingabe erlauben", "Wert auf zugehoerige Proben uebertragen", "Bestaetigungsstatus setzen"],
    result: "Karbonatisierung in der Mastertabelle, ohne automatische finale Bewertung.",
  },
  {
    id: "tabellen",
    number: "15",
    title: "Tabellenansichten erzeugen",
    label: "Funktionsfaehig",
    goal: "Einfache Tabelle und End-/Mastertabelle getrennt anzeigen.",
    inputs: ["Mastertabelle"],
    actions: ["Einfache Beprobungsstellen-Tabelle erzeugen", "Endtabelle erzeugen", "Farben nur in Endtabelle verwenden"],
    result: "Klare Tabellenansichten fuer spaetere Ausgaben.",
  },
  {
    id: "review",
    number: "16",
    title: "Review anzeigen",
    label: "Funktionsfaehig",
    goal: "Offene Punkte je Projekt sichtbar machen.",
    inputs: ["Mastertabelle", "Bildzuordnung", "Statusfelder"],
    actions: ["Fehlende Werte listen", "Unbestaetigte Zuordnungen zeigen", "Exportbereitschaft anzeigen"],
    result: "Pruefbericht fuer die weitere Bearbeitung.",
  },
  {
    id: "export",
    number: "17",
    title: "Export fuer Prototyp",
    label: "MVP Paket",
    goal: "Mastertabelle, Bildzuordnung und Review exportierbar machen.",
    inputs: ["Mastertabelle", "Bildzuordnung", "Review"],
    actions: ["Excel-Export vorbereiten", "Bildzuordnung als Tabelle ausgeben", "Review-Bericht erzeugen"],
    result: "Pruefbares Exportpaket ohne finalen Gutachtenanspruch.",
  },
];

const currentStep = computed(() => processSteps[activeStep.value]);
const isFunctional = (step) => step.label === "Funktionsfaehig";
const criticalCount = computed(() => state.master_samples.filter((sample) => sample.color === "rot").length);
const checkCount = computed(() => state.master_samples.filter((sample) => sample.color === "pruefen").length);
const openCount = computed(() => state.master_samples.filter((sample) => sample.status !== "ok").length);

const formattedInspectionDate = computed(() => {
  if (!project.inspection_date) return "offen";
  return new Intl.DateTimeFormat("de-AT", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(new Date(project.inspection_date));
});
</script>
