<template>
  <div class="app-shell">
    <header class="topbar">
      <a class="brand" href="#overview" aria-label="Zur Uebersicht">
        <span class="brand-mark">GS</span>
        <span>
          <strong>Gutachten-System</strong>
          <small>statische Demo</small>
        </span>
      </a>
      <nav class="topnav" aria-label="Hauptnavigation">
        <a href="#prozess">Prozess</a>
        <a href="#daten">Daten</a>
        <a href="#output">Output</a>
        <a href="#review">Review</a>
      </nav>
    </header>

    <main>
      <section id="overview" class="overview">
        <div class="overview-copy">
          <div class="eyebrow">Demo-Projekt</div>
          <h1>{{ project.name }}</h1>
          <p class="lead">
            {{ project.object_address }} · {{ project.object_type }} · Besichtigung am
            {{ formattedInspectionDate }}
          </p>
          <div class="meta-grid" aria-label="Projektkennzahlen">
            <span><strong>{{ state.lab_values.length }}</strong> Laborwerte</span>
            <span><strong>{{ state.master_samples.length }}</strong> Masterzeilen</span>
            <span><strong>{{ criticalCount }}</strong> kritisch</span>
            <span><strong>{{ openCount }}</strong> offene Pruefpunkte</span>
          </div>
        </div>
        <figure class="hero-photo">
          <img src="/demo/baustelle-notiz.jpg" alt="Vor-Ort-Notiz aus dem Demo-Gutachten">
          <figcaption>Fix hinterlegter Demo-Datensatz aus dem Projekt Ladestrasse.</figcaption>
        </figure>
      </section>

      <section id="prozess" class="workflow-layout">
        <aside class="step-panel" aria-label="Prozessschritte">
          <div class="panel-heading">
            <span class="eyebrow">Ablauf</span>
            <h2>Vom Ordner zum Entwurf</h2>
          </div>
          <button
            v-for="(step, index) in processSteps"
            :key="step.title"
            class="step-button"
            :class="{ active: activeStep === index }"
            type="button"
            @click="activeStep = index"
          >
            <span>{{ String(index + 1).padStart(2, "0") }}</span>
            <strong>{{ step.title }}</strong>
            <small>{{ step.status }}</small>
          </button>
        </aside>

        <section class="process-card">
          <div class="card-header">
            <div>
              <span class="eyebrow">Aktiver Schritt</span>
              <h2>{{ currentStep.title }}</h2>
            </div>
            <span class="status-chip">{{ currentStep.status }}</span>
          </div>
          <p>{{ currentStep.description }}</p>
          <div class="process-visual">
            <span v-for="item in currentStep.outputs" :key="item">{{ item }}</span>
          </div>
          <div class="locked-note">
            Diese Online-Version ist eine statische Preview. Der Upload- und Bearbeitungsprozess ist
            absichtlich eingefroren.
          </div>
        </section>
      </section>

      <section id="daten" class="data-grid">
        <article class="panel">
          <div class="card-header">
            <div>
              <span class="eyebrow">Dateien</span>
              <h2>Gesicherte Originale</h2>
            </div>
            <span class="status-chip">{{ state.file_inventory.length }} Dateien</span>
          </div>
          <div class="file-list">
            <div v-for="file in state.file_inventory" :key="file.path" class="file-row">
              <span>{{ file.name }}</span>
              <strong>{{ file.category }}</strong>
            </div>
          </div>
        </article>

        <article class="panel">
          <div class="card-header">
            <div>
              <span class="eyebrow">Vor-Ort</span>
              <h2>Erfasste Messwerte</h2>
            </div>
            <span class="status-chip">{{ state.field_measurements.length }} Zeilen</span>
          </div>
          <div class="field-list">
            <button
              v-for="sample in state.field_measurements"
              :key="sample.probe"
              type="button"
              class="field-item"
              :class="{ active: selectedProbe === sample.probe }"
              @click="selectedProbe = sample.probe"
            >
              <strong>{{ sample.probe }}</strong>
              <span>{{ sample.position }}</span>
              <small>{{ sample.drill_depth_mm }} mm · {{ sample.carbonation }}</small>
            </button>
          </div>
        </article>

        <article class="panel table-panel">
          <div class="card-header">
            <div>
              <span class="eyebrow">Labor</span>
              <h2>Chloridwerte</h2>
            </div>
            <span class="status-chip">Excel bereinigt</span>
          </div>
          <div class="table-wrap">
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

      <section class="master-section">
        <div class="card-header section-header">
          <div>
            <span class="eyebrow">Master-Probenliste</span>
            <h2>Bewertungsvorschlag</h2>
          </div>
          <div class="legend">
            <span class="legend-red">kritisch</span>
            <span class="legend-check">Pruefung</span>
            <span class="legend-ok">normal</span>
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Probe</th>
                <th>Position</th>
                <th>Bohrtiefe</th>
                <th>Hoehe</th>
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
                :class="`row-${sample.color}`"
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

      <section id="output" class="output-section">
        <div class="output-copy">
          <span class="eyebrow">Finaler Output</span>
          <h2>Fertiger Word-Entwurf</h2>
          <p>
            Das Ziel des Workflows ist ein pruefbarer DOCX-Entwurf. Dieser Demo-Output
            wurde aus den bereinigten Laborwerten, den Vor-Ort-Werten und der
            Master-Probenliste vorbereitet.
          </p>
          <a class="download-button" :href="reportDownload.href" download>
            <span aria-hidden="true">DOCX</span>
            Word-Entwurf herunterladen
          </a>
          <small>
            Statischer Demo-Download. Fachliche Schlussfolgerungen und finale Freigabe
            bleiben beim Sachverstaendigen.
          </small>
        </div>
        <article class="output-card">
          <div class="card-header">
            <div>
              <span class="eyebrow">Exportpaket</span>
              <h2>{{ reportDownload.fileName }}</h2>
            </div>
            <span class="status-chip warning">SV-Freigabe offen</span>
          </div>
          <dl class="output-details">
            <div>
              <dt>Quelle</dt>
              <dd>{{ state.outputs.report_docx }}</dd>
            </div>
            <div>
              <dt>Enthaelt</dt>
              <dd>Projektstammdaten, Probenuebersicht, Bewertungsvorschlaege und Review-Hinweise</dd>
            </div>
            <div>
              <dt>Grenze</dt>
              <dd>Kein Ersatz fuer die finale technische Beurteilung durch den SV</dd>
            </div>
          </dl>
        </article>
      </section>

      <section id="review" class="review-grid">
        <figure class="side-photo">
          <img src="/demo/tiefgarage-detail.jpg" alt="Bauteildetail aus der Besichtigung">
        </figure>
        <article class="panel">
          <div class="card-header">
            <div>
              <span class="eyebrow">Qualitaetskontrolle</span>
              <h2>Review-Bericht</h2>
            </div>
            <span class="status-chip warning">SV-Freigabe offen</span>
          </div>
          <ul class="review-list">
            <li>Proben gesamt: {{ state.master_samples.length }}</li>
            <li>Chlorid ueber 1,0 Prozent: {{ criticalCount }}</li>
            <li>Chlorid zwischen 0,2 und 1,0 Prozent: {{ checkCount }}</li>
            <li>Offene Pruefpunkte: {{ openCount }}</li>
            <li>Word-Entwurf vorbereitet, fachliche Schlussfolgerungen bleiben beim SV.</li>
          </ul>
        </article>
      </section>
    </main>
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

onMounted(() => {
  document.title = "Gutachten-System Demo | Leon Rohrer";
});

const processSteps = [
  {
    title: "Projekt anlegen",
    status: "erledigt",
    description:
      "Stammdaten, Objektadresse und Projektordner werden strukturiert angelegt. Originale bleiben unveraendert.",
    outputs: ["Projektstatus", "Ordnerstruktur", "Projektprotokoll"],
  },
  {
    title: "Dateien sichern",
    status: "erledigt",
    description:
      "Gutachtenvorlage und Labor-Excel werden als Originaldateien inventarisiert und einer Kategorie zugeordnet.",
    outputs: ["GUTACHTEN.docx", "CHLORID LADESTRASSE.xlsx"],
  },
  {
    title: "Laborwerte bereinigen",
    status: "erledigt",
    description:
      "Die Chloridwerte werden aus der Excel-Datei gelesen, normalisiert und mit Quelle und Sicherheit markiert.",
    outputs: ["22 Laborwerte", "Quellzellen", "Warnliste"],
  },
  {
    title: "Vor-Ort-Werte erfassen",
    status: "Demo-Auszug",
    description:
      "Position, Bohrtiefe, Hoehe und Karbonatisierung werden der Probe zugeordnet. In der Preview sind drei Zeilen fix hinterlegt.",
    outputs: ["P01", "P02", "P03"],
  },
  {
    title: "Masterliste erzeugen",
    status: "erledigt",
    description:
      "Labor- und Vor-Ort-Daten werden in einer Master-Probenliste zusammengefuehrt und farblich bewertet.",
    outputs: ["22 Masterzeilen", "18 kritisch", "19 offene Punkte"],
  },
  {
    title: "Entwurf pruefen",
    status: "Review offen",
    description:
      "Der Word-Entwurf und der Review-Bericht werden vorbereitet. Die fachliche Freigabe bleibt bewusst offen.",
    outputs: ["Gutachten-Entwurf", "Review-Bericht", "SV-Freigabe"],
  },
];

const currentStep = computed(() => processSteps[activeStep.value]);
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
