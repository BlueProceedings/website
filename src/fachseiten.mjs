
import { SEO_SEITEN } from "./seo-pages.mjs";
import { EINSTIEG_SEITEN } from "./einstieg-seiten.mjs";

const BSI_GSPP = "https://www.bsi.bund.de/dok/grundschutz-plus-plus";
const BSI_METHODIK = "https://www.bsi.bund.de/SharedDocs/Downloads/DE/BSI/Grundschutz/sonstiges/Methodik_Grundschutz_PlusPlus.pdf";
const BSI_STANDARD_300_1 = "https://www.bsi.bund.de/SharedDocs/Downloads/DE/BSI/Grundschutz/BSI_Standards/standard_300-1.pdf?__blob=publicationFile&v=1";
const BSI_OSCAL = "https://www.bsi.bund.de/DE/Themen/Unternehmen-und-Organisationen/Standards-und-Zertifizierung/Grundschutz-in-der-Informationssicherheit/Stand-der-Technik/OSCAL/oscal_node.html";
const BSI_BIBLIOTHEK = "https://github.com/BSI-Bund/Stand-der-Technik-Bibliothek";
const BSI_CONTROL_LAYER = `${BSI_BIBLIOTHEK}/tree/main/control_layer/Grundschutz%2B%2B`;
const BSI_MAPPINGS = `${BSI_BIBLIOTHEK}/tree/main/control_layer/Mappings`;
const NIST_OSCAL = "https://pages.nist.gov/OSCAL/";

const GEPRUEFT = "2026-10-27";
export const LEITFADEN = "Leitfaden zur Methodik Grundschutz++, Version März 2026";
export const STANDARD_300_1 = "BSI-Standard 300-1 „Methodik Grundschutz++“, Version 1.0";

export const THEMEN = [
  ["/grundschutz-plus-plus/", "Überblick"],
  ["/bsi-standard-300-1/", "BSI-Standard 300-1"],
  ["/grundschutz-plus-plus/software/", "Software"],
  ["/grundschutz-plus-plus/umsetzung/", "Umsetzung"],
  ["/grundschutz-plus-plus/zeitplan/", "Zeitplan"],
  ["/grundschutz-plus-plus/it-grundschutz-migration/", "Umstieg"],
  ["/grundschutz-plus-plus/anwenderkatalog/", "Anwenderkatalog"],
  ["/grundschutz-plus-plus/oscal/", "OSCAL"],
  ["/grundschutz-plus-plus/glossar/", "Glossar"],
  ["/isms-software/nis2/", "NIS2"],
];

export const FACHSEITEN = {
  "/grundschutz-plus-plus/": {
    title: "Grundschutz++ einfach erklärt: Was ist neu, wo anfangen?",
    description: "Was ist Grundschutz++? Die neue BSI-Methodik im Überblick: Unterschiede zum IT-Grundschutz, fünf Prozessschritte, OSCAL-Katalog und Zeitplan bis 2031.",
    crumb: "Grundschutz++",
    h1: "Was ist Grundschutz++? Ein Überblick.",
    lede: "Grundschutz++ ist die neue Methodik des BSI für ein Informationssicherheitsmanagementsystem (ISMS). Sie liegt als BSI-Standard 300-1 vor und löst nach einer mehrjährigen Übergangszeit den IT-Grundschutz ab. Neu ist vor allem die Form: Das BSI veröffentlicht jede Anforderung als maschinenlesbaren Eintrag im <a href=\"/grundschutz-plus-plus/oscal/\">OSCAL-Format</a>, und der Ablauf folgt in fünf Prozessschritten dem PDCA-Zyklus. Diese Seite ordnet ein. Alle Kapitel erklärt die Seite zum <a href=\"/bsi-standard-300-1/\">BSI-Standard 300-1</a>, den Einstieg die Seite <a href=\"/grundschutz-plus-plus/umsetzung/\">Grundschutz++ umsetzen</a>, einzelne Begriffe das <a href=\"/grundschutz-plus-plus/glossar/\">Glossar</a>.",
    asOf: "2026-12-08",
    mailTopic: "Grundschutz++",
    sections: [
      {
        type: "pairs",
        h: "Was sich gegenüber dem IT-Grundschutz ändert.",
        lede: "Vier Unterschiede, die im Alltag am meisten auffallen. Links steht, was das BSI veröffentlicht hat, rechts, wie wir es in BlueProceedings ISMS auslegen.",
        items: [
          { title: "Anforderungen sind Daten", ref: "BSI-Standard 300-1, Kapitel 3.4; Stand-der-Technik-Bibliothek", bsi: "Das BSI erfasst jede Anforderung als Regel in einem standardisierten Format. Der Anforderungskatalog liegt in der Stand-der-Technik-Bibliothek auf GitHub und soll sich in strukturierter Form nutzen lassen.", app: "Wir lesen den Katalog direkt ein, mit Version und Herkunft, statt Anforderungen abzutippen. Wir gehen davon aus, dass das BSI im Lauf der Zeit mehrere Katalogstände veröffentlicht. Deshalb ist die Migration auf einen neuen Stand ein eigenes Feature: Ein neuer Stand gilt erst nach einem ausdrücklichen Wechsel, nicht still im laufenden Informationsverbund." },
          { title: "Der Geschäftsprozess steht am Anfang", ref: "BSI-Standard 300-1, Kapitel 2.6 und 3.2", bsi: "Nach dem Anwendungsbereich werden die relevanten Geschäftsprozesse ermittelt und nach Kritikalität priorisiert. Im ersten Durchlauf reicht es, die Assets des wichtigsten Prozesses zu erfassen; weitere folgen in den nächsten Zyklen.", app: "Assets bauen auf den Zielobjektkategorien des Katalogs auf: Jedes Objekt wird einer oder mehreren Kategorien zugeordnet, daraus ergeben sich seine Anforderungen. Prozesse, Informationen, Komponenten, Dienstleister und Standorte sind die Objektarten, die wir dafür als eigene, verknüpfte Objekte führen; die Kategorien des Katalogs sind feiner, und weitere Objektarten sind möglich. Dieselben Objekte nutzen wir auch für Risiken, Notfallvorsorge und Berichte." },
          { title: "Ein Paket je Informationsverbund", ref: "BSI-Standard 300-1, Kapitel 3.4", bsi: "Assets werden Zielobjektkategorien zugeordnet. Zusammen mit den verbundweiten ISMS-Anforderungen, eigenen Verpflichtungen und dem Ergebnis der Risikobetrachtung entsteht das Anforderungspaket.", app: "Jede Anforderung hängt am Objekt, für das sie gilt, und zeigt, woher sie kommt. Ausschließen lässt sie sich nur mit Begründung." },
          { title: "Wirksamkeit gehört zum Ablauf", ref: "BSI-Standard 300-1, Kapitel 5 und 6", bsi: "Überwachung und kontinuierliche Verbesserung sind eigene Prozessschritte. Sie prüfen, ob die umgesetzten Anforderungen wirksam sind, und leiten Korrekturen ab.", app: "Eine Maßnahme ist bei uns erst abgeschlossen, wenn vorab festgelegte Kriterien geprüft sind, ein gültiger Nachweis vorliegt und eine zweite Person freigibt." },
        ],
      },
      {
        type: "chain",
        h: "Der Ablauf: fünf Prozessschritte im Kreislauf.",
        lede: "So beschreibt der BSI-Standard 300-1 den Sicherheitsprozess (Kapitel 1, Abbildung 1). Alle Teilschritte mit Kapitelangaben stehen auf der Seite zum <a href=\"/bsi-standard-300-1/\">BSI-Standard 300-1</a>.",
        items: [
          { title: "Erhebung und Planung", text: "Plan · Governance und Compliance. Kontext, interessierte Parteien, Anwendungsbereich, Leitlinie, Rollen, Risikomanagement." },
          { title: "Anforderungsanalyse", text: "Plan · Strukturmodellierung. Informationsverbund abgrenzen, Assets erfassen und zuordnen, Anforderungspaket bilden." },
          { title: "Realisierung", text: "Do · Umsetzung. Umsetzungsstand erheben, Maßnahmen planen, Zuständigkeiten, Fristen, Ausnahmen." },
          { title: "Überwachung", text: "Check · Monitoring und Evaluation. Leistungsbewertung, Audits, Managementbewertung." },
          { title: "Kontinuierliche Verbesserung", text: "Act · Verbesserung. Abweichungen behandeln, Korrekturen planen, Wirkung bewerten." },
        ],
        loop: "<b>Wie wir es auslegen:</b> BlueProceedings ISMS führt die fünf Schritte als eine Kette über denselben Datenstand. Ändert sich ein Glied, etwa ein Asset oder ein Katalogstand, zeigt die Anwendung, was neu zu bewerten sein könnte. Die Entscheidungen bleiben bei der Institutionsleitung und den zuständigen Rollen.",
      },
      {
        type: "gaps",
        h: "Fünf Begriffe, die Sie überall wieder treffen.",
        lede: "Die Begriffe, wie sie der BSI-Standard 300-1 verwendet. Weitere stehen im <a href=\"/grundschutz-plus-plus/glossar/\">Glossar</a>.",
        items: [
          { title: "BSI-Standard 300-1", text: "Die Methodik Grundschutz++ liegt jetzt als BSI-Standard 300-1, Version 1.0, vor. Sie richtet sich zunächst an Early Adopters und wurde gemeinsam mit der Grundschutz-Community sowie ausgewählten Pilotierungsinstitutionen entwickelt." },
          { title: "Praktik", text: "Ein Tätigkeitsbereich, nach dem der Anwenderkatalog die Anforderungen gliedert, etwa „Informationen und Assets“. Praktiken sind in die Kategorien Methodik, Technisch und Organisatorisch unterteilt (Kapitel 3)." },
          { title: "Zielobjektkategorie", text: "Eine standardisierte Klasse, für die Anforderungen beschrieben sind, etwa Daten. Jedes Asset erhält auch die übergeordneten Kategorien, und deren Anforderungen gelten mit (Kapitel 3.4.2)." },
          { title: "Anforderungspaket", text: "Alle Anforderungen, die für einen Informationsverbund gelten. Es ist auf genau diesen Verbund zugeschnitten und bildet die Basis der Umsetzung (Kapitel 3.4)." },
          { title: "Blaupause", text: "Eine Auswahl von Anforderungen für einen wiederkehrenden Kontext. Die Stand-der-Technik-Bibliothek veröffentlicht für Grundschutz++ Quellkataloge, ein OSCAL-Profil und den daraus aufgelösten Anwenderkatalog." },
        ],
      },
      {
        type: "pairs",
        h: "Werkzeug: Was es automatisieren darf und was beim Menschen bleibt.",
        items: [
          { title: "Mit oder ohne Werkzeug", ref: "BSI-Standard 300-1, Kapitel 3.2 bis 3.5", bsi: "Assets, Blaupausen, Anforderungen und Parameter werden nachvollziehbar dokumentiert. Das Anforderungspaket bildet die Grundlage für die Realisierung.", app: "BlueProceedings ISMS automatisiert, was sich aus den Daten ableiten lässt: Anforderungen je Objekt, Vererbung, Fristen, Hinweise auf veraltete Berichte. Was sich nicht ableiten lässt, fragt es ab." },
          { title: "Was automatisiert werden darf", ref: "BSI-Standard 300-1, Kapitel 3 und 3.4", bsi: "Die Assets werden Zielobjektkategorien zugeordnet. Aus diesen Zuordnungen ergeben sich die zutreffenden Anforderungen; die Hierarchie der Zielobjektkategorien ist dabei zu berücksichtigen.", app: "Die Zuordnung eines Assets zu Kategorien treffen und begründen Menschen. Die Vererbung entlang der Hierarchie rechnet die Anwendung selbst." },
          { title: "Was beim Menschen bleibt", ref: "BSI-Standard 300-1, Kapitel 2.10 und 4.1.2", bsi: "Die Institutionsleitung trägt die Verantwortung für das ISMS und gibt die wesentlichen Entscheidungen frei. MUSS-Anforderungen erlauben keine Ausnahme oder Risikoakzeptanz; eine dauerhaft nicht erfüllte SOLLTE-Anforderung erfordert eine Risikobetrachtung und die Freigabe des Restrisikos.", app: "BlueProceedings ISMS trennt diese Wege technisch: Bei MUSS sperrt es Ausnahme, Herabstufung und Risikoakzeptanz. Erforderliche Leitungsentscheidungen laufen als formaler Akzeptanzantrag, im regulären Betrieb mit erzwungener Vier-Augen-Trennung. Die fachliche Entscheidung bleibt bei der Institutionsleitung und den zuständigen Rollen. Die Regeln für MUSS, SOLLTE und KANN im Einzelnen stehen im <a href=\"/grundschutz-plus-plus/anwenderkatalog/\">Anwenderkatalog</a>." },
        ],
      },
      {
        type: "timeline",
        h: "Wo Grundschutz++ gerade steht.",
        lede: `Die wichtigsten Termine aus dem Meilensteinplan des BSI. Alle Termine und die Fragen dazu stehen im <a href="/grundschutz-plus-plus/zeitplan/">Zeitplan</a>; den Umstieg beschreibt die Seite zur <a href="/grundschutz-plus-plus/it-grundschutz-migration/">Migration</a>.`,
        items: [
          { when: "27.10.2026", date: "2026-10-27", title: "BSI-Standard 300-1", text: "Laut Meilensteinplan stellt das BSI den BSI-Standard 300-1 (Methodik Grundschutz++) auf der it-sa in Nürnberg vor. Die Pressemitteilung des BSI zur Veröffentlichung ist auf den 26.10.2026 datiert." },
          { when: "01.01.2027", date: "2027-01-01", title: "Zertifizierbar", text: "Anträge auf eine ISO-27001-Zertifizierung auf Basis von Grundschutz++ sind möglich, ebenso auf die Zertifizierung zum GS++-Berater und GS++-Auditteamleiter." },
          { when: "2027", date: "2027", title: "Early-Adopter-Phase", text: "Vom ersten Quartal bis zum 31.12.2027 für die Anwendung des BSI-Standards 300-1." },
          { when: "30.11.2031", date: "2031-11-30", title: "Ende IT-Grundschutz", text: "Die Zertifizierbarkeit nach IT-Grundschutz endet, laut BSI fünf Jahre nach der Veröffentlichung von Grundschutz++." },
        ],
      },
    ],
    cta: { h: "Grundschutz++ nicht in Tabellen nachbauen.", text: "BlueProceedings ISMS setzt die fünf Prozessschritte als verbundene Arbeitskette um. Die Startseite zeigt, wie das in der Pre-Alpha aussieht." },
    next: ["/bsi-standard-300-1/", "/grundschutz-plus-plus/umsetzung/", "/grundschutz-plus-plus/glossar/", "/grundschutz-plus-plus/it-grundschutz-migration/"],
    sources: [
      [BSI_STANDARD_300_1, `BSI: ${STANDARD_300_1}`, "Methodik und Grundlage der Kapitelangaben auf dieser Seite"],
      [BSI_GSPP, "BSI: Grundschutz++", "Überblick und Meilensteinplan (Stand Oktober 2026)"],
      [BSI_CONTROL_LAYER, "Stand-der-Technik-Bibliothek: Grundschutz++", "Anwenderkatalog und Methodik als OSCAL-Dateien auf GitHub"],
    ],
  },

  "/grundschutz-plus-plus/zeitplan/": {
    title: "Grundschutz++ Zeitplan und Zertifizierung ab 2027",
    description: "Der BSI-Meilensteinplan zu Grundschutz++: Zertifizierungsanträge ab 01.01.2027, Early-Adopter-Phase und Ende der IT-Grundschutz-Zertifizierung 2031.",
    crumb: "Zeitplan",
    h1: "Grundschutz++: Zeitplan und Zertifizierung.",
    lede: "Der BSI-Standard 300-1, die Methodik Grundschutz++, liegt seit Oktober 2026 vor: Das BSI hat ihn am 26.10.2026 veröffentlicht, der Meilensteinplan nennt die Vorstellung auf der it-sa in Nürnberg am 27.10.2026. Ab dem 01.01.2027 können Anträge auf eine ISO-27001-Zertifizierung auf Basis von Grundschutz++ gestellt werden. Die Zertifizierbarkeit nach IT-Grundschutz endet am 30.11.2031, fünf Jahre nach der Veröffentlichung von Grundschutz++ (nicht des IT-Grundschutzes). Wie Sie den Umstieg angehen, beschreibt die Seite zur <a href=\"/grundschutz-plus-plus/it-grundschutz-migration/\">Migration</a>; eine Einordnung gibt der <a href=\"/grundschutz-plus-plus/\">Überblick zu Grundschutz++</a>.",
    asOf: "2026-12-08",
    mailTopic: "Zeitplan",
    sections: [
      {
        type: "timeline",
        h: "Vierzehn Meilensteine von März 2026 bis 2031.",
        lede: "So steht es im Meilensteinplan des BSI, Stand Oktober 2026 (am 08.12.2026 mit der BSI-Seite abgeglichen). Das BSI passt den Plan laufend an; vor einer Entscheidung lohnt der Blick in die Quelle.",
        items: [
          { when: "16.03.2026", date: "2026-03-16", title: "Leitfaden erscheint", text: "Erste Fassung des Leitfadens zur Methodik Grundschutz++, erstellt von BSI und Stand-der-Technik-Community. Dieser Termin steht im Leitfaden selbst, nicht im Meilensteinplan." },
          { when: "01.04.2026", date: "2026-04-01", title: "Pilotierung beginnt", text: "Die Methodik liegt in einer anwendbaren Pilotierungsfassung vor; Pilotierungspartner aus öffentlicher Verwaltung und Wirtschaft erproben sie in der Praxis." },
          { when: "31.08.2026", date: "2026-08-31", title: "Pilotierung endet", text: "Erkenntnisse aus der Pilotierung fließen in die Weiterentwicklung der Methodik ein." },
          { when: "27.10.2026", date: "2026-10-27", title: "BSI-Standard 300-1", text: "Der Meilensteinplan nennt die Vorstellung des BSI-Standards 300-1 (Methodik Grundschutz++) auf der it-sa 2026 in Nürnberg. Die Pressemitteilung des BSI zur Veröffentlichung ist auf den 26.10.2026 datiert.", now: true },
          { when: "Mitte Dezember 2026", date: "2026-12", title: "Schulungskonzepte", text: "Geplante Veröffentlichung der neuen Schulungskonzepte für die Ausbildung zum GS++-Praktiker und GS++-Berater." },
          { when: "Dezember 2026", date: "2026-12", title: "Anwendungsbeispiel", text: "Geplante Veröffentlichung eines Anwendungsbeispiels anhand der fiktiven Behörde „BDIT“." },
          { when: "01.01.2027", date: "2027-01-01", title: "Zertifizierbar", text: "Zertifizierungsanträge nach ISO 27001 auf Basis von Grundschutz++ können gestellt werden, ebenso für die Zertifizierung zum GS++-Berater und GS++-Auditteamleiter." },
          { when: "1. Quartal 2027", date: "2027-01", title: "Fortbildung zum GS++-Berater und -Auditteamleiter", text: "Für bereits zertifizierte IT-Grundschutz-Berater und Auditteamleiter gibt es eine gesonderte Fortbildung für die Zertifizierung zum GS++-Berater und GS++-Auditteamleiter." },
          { when: "1. Quartal 2027", date: "2027-01", title: "Start der Early-Adopter-Phase", text: "Die Early-Adopter-Phase für die Anwendung des BSI-Standards 300-1 beginnt." },
          { when: "26.02.2027", date: "2027-02-26", title: "Leistungsmessung", text: "Das Konzept zur Leistungsmessung für ein ISMS auf Basis von Grundschutz++ wird in die Methodik integriert." },
          { when: "31.03.2027", date: "2027-03-31", title: "Leistungskennzahlen", text: "Jede Anforderung der ISMS-Praktiken erhält Leistungskennzahlen." },
          { when: "31.12.2027", date: "2027-12-31", title: "Ende der Early-Adopter-Phase", text: "Die Early-Adopter-Phase für den BSI-Standard 300-1 endet." },
          { when: "2027 ff.", date: "2027", title: "Internationalisierung", text: "Andere Managementsysteme sollen in Grundschutz++ integriert werden." },
          { when: "30.11.2031", date: "2031-11-30", title: "Ende IT-Grundschutz", text: "Die Zertifizierbarkeit des IT-Grundschutzes endet, laut BSI fünf Jahre nach der Veröffentlichung von Grundschutz++." },
        ],
      },
      {
        type: "pairs",
        h: "Was der Zeitplan für die Vorbereitung bedeutet.",
        lede: "Bis 2031 ist Zeit, doch ein früher Einstieg verteilt den Aufwand. Links, was bisher veröffentlicht ist, rechts, wie BlueProceedings ISMS damit umgeht.",
        items: [
          { title: "Der Katalog ändert sich", ref: "Seite Grundschutz++, Bibliothek", bsi: "Der Meilensteinplan wird laufend angepasst, und die Stand-der-Technik-Bibliothek erhält neue Stände. Bis Ende 2027 läuft die Early-Adopter-Phase für die Anwendung des BSI-Standards 300-1.", app: "Jeder Informationsverbund arbeitet auf einem festen Katalogstand. Die Anwendung steuert und unterstützt die Migration auf einen neuen Stand: Vor dem Wechsel zeigt sie je Informationsverbund, welche Anforderungen neu, geändert oder entfallen sind und welche Parameter sich ändern. Nach dem Wechsel führt eine Liste der Migrationsänderungen durch die Neubewertung. Wer übernimmt, begründet den Wechsel; eine Freigabe ist nötig. Mehr dazu unter <a href=\"/funktionen/oscal-katalogverwaltung/\">Katalogverwaltung</a>." },
          { title: "Einstieg mit einem Prozess", ref: "BSI-Standard 300-1, Kapitel 2.6 und 3.2", bsi: "Im ersten Durchlauf reicht es, die Assets für den wichtigsten Geschäftsprozess zu erfassen. Weitere Prozesse können in den nächsten Zyklen oder parallel folgen.", app: "Ein Einrichtungsassistent leitet aus dem erfassten Bestand den nächsten Schritt ab, damit der erste Durchlauf überschaubar bleibt. Wer die Methodik erst lernen will, findet dazu den Lern-Modus." },
          { title: "Mappings für den Umstieg", ref: "Stand-der-Technik-Bibliothek", bsi: "Das BSI veröffentlicht ein maschinenlesbares Mapping von IT-Grundschutz 2023 auf Grundschutz++. Es beschreibt Beziehungen zwischen alten und neuen Anforderungen, aber keine automatische Erfüllung.", app: "BlueProceedings ISMS nutzt Mappings als Orientierung und bewertet Zuordnung, Umsetzungsstatus und Nachweise im neuen Anforderungspaket neu. Mehr dazu auf der Seite zum <a href=\"/grundschutz-plus-plus/it-grundschutz-migration/\">Umstieg</a>." },
          { title: "Kennzahlen folgen 2027", ref: "Meilensteinplan", bsi: "Bis zum 31.03.2027 sollen alle Anforderungen der ISMS-Praktiken Leistungskennzahlen erhalten. Bis dahin sind Institutionen in der Leistungsbewertung frei (BSI-Standard 300-1, Kapitel 5.1).", app: "Die Pre-Alpha hat ein KPI-Register mit eingebauten, berechneten und manuell gemessenen Kennzahlen, Zielwert, Schwellen und Zeitreihe. Wie sie zu den Kennzahlen des BSI passen, prüfen wir, sobald diese veröffentlicht sind." },
        ],
      },
      {
        type: "faq",
        h: "Fragen zum Zeitplan.",
        items: [
          { q: "Ab wann ist Grundschutz++ zertifizierbar?", a: "Laut Meilensteinplan des BSI können ab dem 01.01.2027 Anträge auf eine ISO-27001-Zertifizierung auf Basis von Grundschutz++ gestellt werden." },
          { q: "Wie lange gilt die Zertifizierung nach IT-Grundschutz noch?", a: "Die Zertifizierbarkeit nach IT-Grundschutz endet laut BSI am 30.11.2031, fünf Jahre nach der Veröffentlichung von Grundschutz++." },
          { q: "Wann wurde der BSI-Standard 300-1 veröffentlicht?", a: "Die Pressemitteilung des BSI trägt das Datum 26.10.2026; die Änderungshistorie der Version 1.0 nennt den 20.10.2026 als Datum der initialen Veröffentlichung. Der Meilensteinplan führt die Vorstellung auf der it-sa in Nürnberg am 27.10.2026." },
          { q: "Was ist die Early-Adopter-Phase?", a: "Ein Zeitraum für die Anwendung des BSI-Standards 300-1, der laut Meilensteinplan im ersten Quartal 2027 beginnt und am 31.12.2027 endet." },
          { q: "Muss ich jetzt schon umsteigen?", a: "Nein. Der IT-Grundschutz bleibt in der Übergangszeit anwendbar. Ein früher Einstieg mit dem wichtigsten Geschäftsprozess verteilt den Aufwand." },
        ],
      },
      {
        type: "note",
        h: "Keine Zertifizierungsaussage.",
        text: "BlueProceedings ISMS unterstützt die Vorbereitung. Ob eine Institution zertifiziert wird, entscheidet die zuständige Stelle nach den dann geltenden Grundlagen. Die erste Version von BlueProceedings ISMS ist für Januar 2027 geplant.",
      },
    ],
    cta: { h: "Bereit sein, wenn Grundschutz++ zertifizierbar wird.", text: "Seit dem 11.11.2026 testen Personen aus der ISMS-Praxis die Pre-Alpha auf eigenen Testinstanzen. Die Startseite zeigt, was schon läuft." },
    next: ["/grundschutz-plus-plus/", "/grundschutz-plus-plus/it-grundschutz-migration/", "/grundschutz-plus-plus/anwenderkatalog/"],
    sources: [
      [BSI_GSPP, "BSI: Grundschutz++", "Meilensteinplan, Stand Oktober 2026, am 08.12.2026 geprüft"],
      [BSI_METHODIK, `BSI: ${LEITFADEN}`, "PDF, Änderungshistorie der Pilotierungsfassung"],
    ],
  },

  "/grundschutz-plus-plus/it-grundschutz-migration/": {
    title: "IT-Grundschutz zu Grundschutz++: Migration vorbereiten",
    description: "Vom IT-Grundschutz zu Grundschutz++: was sich aus Altständen übernehmen lässt, was neu zu entscheiden ist und wie ein Umstieg in sieben Schritten aussieht.",
    crumb: "Umstieg",
    h1: "Von IT-Grundschutz zu Grundschutz++: den Umstieg vorbereiten.",
    lede: "Für den Umstieg veröffentlicht das BSI maschinenlesbare Mappings. Sie zeigen Beziehungen zwischen alten und neuen Anforderungen, belegen aber keine Erfüllung. Grundschutz++ leitet Anforderungen über Geschäftsprozesse, Assets und Zielobjektkategorien ab, nicht über Bausteine. Für den Umstieg bedeutet das: Bisherige Unterlagen sind eine wertvolle Quelle, aber kein fertiges Grundschutz++-Ergebnis. Die Termine dazu stehen im <a href=\"/grundschutz-plus-plus/zeitplan/\">Zeitplan</a>, die Methodik im <a href=\"/grundschutz-plus-plus/\">Überblick</a>.",
    asOf: "2026-11-01", modified: "2026-12-08",
    mailTopic: "Umstieg",
    sections: [
      {
        type: "gaps",
        h: "IT-Grundschutz und Grundschutz++ im Vergleich.",
        lede: "Vier Unterschiede, die für den Umstieg zählen. Jede Zeile nennt ihre Quelle; was darüber hinaus gilt, bleibt eine fachliche Prüfung.",
        items: [
          { title: "Vorgehen", text: "<b>IT-Grundschutz:</b> Vorgehen nach den BSI-Standards der Reihe 200.", answer: "<b>Grundschutz++:</b> Vorgehen nach dem BSI-Standard 300-1 in fünf Prozessschritten (Kapitel 1)." },
          { title: "Anforderungen", text: "<b>IT-Grundschutz:</b> Anforderungen in den Bausteinen des IT-Grundschutz-Kompendiums.", answer: "<b>Grundschutz++:</b> Anforderungen im Anwenderkatalog; welche gelten, ergibt sich aus der Zuordnung der Assets zu Zielobjektkategorien (Kapitel 3.4.2)." },
          { title: "Zertifizierung", text: "<b>IT-Grundschutz:</b> Die Zertifizierbarkeit endet laut Meilensteinplan am 30.11.2031.", answer: "<b>Grundschutz++:</b> Anträge auf eine ISO-27001-Zertifizierung auf Basis von Grundschutz++ sind laut Meilensteinplan ab dem 01.01.2027 möglich." },
          { title: "Umstiegshilfe", text: "Das BSI stellt in der Stand-der-Technik-Bibliothek maschinenlesbare Mappings von IT-Grundschutz 2023 auf Grundschutz++ bereit.", answer: "Ein Mapping zeigt Beziehungen zwischen Anforderungen, belegt aber keine Erfüllung." },
        ],
      },
      {
        type: "text", anchor: "migration",
        h: "Beim Umstieg sind drei Vorgänge zu unterscheiden.",
        paragraphs: [
          "Beim <b>Methodikumstieg</b> prüfen Sie, wie das bestehende Sicherheitskonzept zur Methodik des BSI-Standards 300-1 passt. Prozesse, Verantwortlichkeiten und vorhandene Nachweise helfen dabei. Ihre Eignung für die neuen Anforderungen wird fachlich geprüft.",
          "Die <b>Datenübernahme aus einem anderen Werkzeug</b> ist eine eigene Frage: Welche Objekte, Beziehungen, Dateien und Entscheidungsstände lassen sich übertragen? BlueProceedings ISMS bietet in der Pre-Alpha keinen pauschalen Import eines bestehenden IT-Grundschutz-Projekts. Ein Mapping ist keine Importzusage.",
          "Der <b>Katalogwechsel innerhalb der Anwendung</b> betrifft einen neuen Stand der Anforderungen. Hier zeigt die Vorschau, welche Regeln und Parameter sich ändern und welche Folgen das für Blaupausen und Informationsverbünde hat. Die Vorschau selbst ändert den Bestand nicht. Das ist die <a href=\"/funktionen/oscal-katalogverwaltung/\">Katalogmigration</a>; sie ersetzt keinen vollständigen Methodikumstieg."
        ],
      },
      {
        type: "pairs",
        h: "Was bisher dazu veröffentlicht ist.",
        lede: "Links, was das BSI zum Umstieg sagt, rechts, welche Schlüsse BlueProceedings ISMS daraus zieht.",
        items: [
          { title: "Mappings", ref: "Stand-der-Technik-Bibliothek", bsi: "Die Bibliothek enthält maschinenlesbare Mappings, die Beziehungen zwischen Regelwerken beschreiben.", app: "Ein Mapping zeigt, welche Anforderungen zusammenhängen. Es belegt nicht, dass eine alte Umsetzung die neue Anforderung erfüllt; das prüfen Menschen." },
          { title: "Übergangszeit", ref: "Meilensteinplan, Seite ISMS", bsi: "Der IT-Grundschutz bleibt in der mehrjährigen Übergangszeit anwendbar. Die Zertifizierbarkeit nach IT-Grundschutz endet am 30.11.2031.", app: "Es gibt Zeit für einen sauberen Neuaufbau, ohne beide Welten in einem Datenbestand zu vermischen." },
          { title: "Klein anfangen", ref: "BSI-Standard 300-1, Kapitel 2.6 und 3.2", bsi: "Die Geschäftsprozesse werden nach Schutzbedarf priorisiert. Die Assets des wichtigsten Prozesses stehen im ersten Durchlauf im Vordergrund.", app: "Der Neuaufbau beginnt mit einem Prozess und wächst mit jedem Zyklus, unterstützt von Vorlagen und einem Einrichtungsassistenten." },
        ],
      },
      {
        type: "gaps",
        h: "Was Sie mitnehmen und was Sie neu entscheiden.",
        lede: "Vier Unterlagen, die fast jedes ISMS hat, liefern eine Grundlage für den Umstieg. Ihre Zuordnung und Bewertung nach Grundschutz++ sind gesondert zu prüfen.",
        items: [
          { title: "Anwendungsbereich und Strukturanalyse", text: "Liefern Objektkandidaten, Verantwortliche und bekannte Abhängigkeiten. Neu zu entscheiden sind die Abgrenzung des Informationsverbunds, die Assets und ihre Zielobjektkategorien." },
          { title: "Umsetzungsbeschreibungen", text: "Zeigen die technische und organisatorische Ausgangslage. Neu zu entscheiden ist, welche Grundschutz++-Anforderung sie betreffen und welche Parameter gelten." },
          { title: "Nachweise", text: "Sind mögliche Nachweise. Ob sie taugen, hängt an Gegenstand, Zeitraum, Prüfumfang und Aussagekraft für die neue Anforderung." },
          { title: "Risiken und Maßnahmen", text: "Bringen bekannte Ursachen, Szenarien und Zuständigkeiten mit. Neu zu bewerten sind sie nach der aktuellen Methode und mit Bezug zu den neuen Assets." },
        ],
      },
      {
        type: "steps",
        h: "In sieben Schritten vom Altstand zur Wirksamkeitsprüfung.",
        lede: "Unser Vorschlag entlang der Prozessschritte des BSI-Standards 300-1. Er beginnt beim gesicherten Altstand und endet bei neu betrachteten Risiken und auf Wirksamkeit geprüften Maßnahmen.",
        items: [
          { title: "Altstand sichern", text: "Anwendungsbereich, Inventare, Umsetzungen, Risiken und Nachweise mit Datum archivieren. Sie sind Eingabe, kein Ergebnis." },
          { title: "Rahmen neu festlegen", text: "Kontext, Verpflichtungen, Ziele, Rollen und Risikomethodik nach Prozessschritt 1 beurteilen. Alte Freigaben gelten nicht weiter. <a href=\"/funktionen/erhebung-und-planung/\">Wie die Anwendung die elf Teilschritte abbildet</a>." },
          { title: "Wichtigsten Prozess modellieren", text: "Für den priorisierten Geschäftsprozess die Assets erfassen und Zielobjektkategorien zuordnen. Weitere Prozesse folgen." },
          { title: "Paket ableiten", text: "Aktueller Katalog, passende Blaupause und Parameter ergeben das Anforderungspaket. Mappings geben Orientierung." },
          { title: "Umsetzung neu bewerten", text: "Umsetzungen und Nachweise der neuen Anforderung zuordnen und prüfen. Lücken bleiben als offene Anforderungen sichtbar." },
          { title: "Risikoanalyse neu durchführen", text: "Risiken nach dem BSI-Standard 300-1 betrachten, mit Bezug zu Geschäftsprozessen, kritischen Assets und offenen Anforderungen. BlueProceedings ISMS führt von Risikokandidaten über Bewertung und Behandlung bis zu Restrisiko, Akzeptanz und Überprüfung. Alte Risikobewertungen sind Eingabe, kein Ergebnis." },
          { title: "Maßnahmen bewerten", text: "Maßnahmen aus Lücken und Risiken planen und nach der Umsetzung auf Wirksamkeit prüfen (Prozessschritte 4 und 5). Wie sich Nachweise dafür führen lassen, zeigt <a href=\"/funktionen/nachweismanagement/\">Nachweismanagement</a>. Erst die Wirksamkeitsprüfung zeigt, ob eine Maßnahme das Risiko wirklich senkt." },
        ],
      },
      {
        type: "note",
        h: "Ein Pilot macht die offenen Fragen greifbar.",
        text: "Wählen Sie einen priorisierten Prozess und prüfen Sie daran alte Umsetzungsbeschreibungen und Nachweise gegen das neue Anforderungspaket. Halten Sie fest, was weiter nutzbar ist, was ergänzt werden muss und wer darüber entscheidet. So wird der nächste Durchlauf planbar. Das ist unser Vorschlag für die Vorbereitung, keine zusätzliche Vorgabe des BSI.",
      },
      {
        type: "faq",
        h: "Fragen zum Umstieg.",
        items: [
          { q: "Kann ich meine IT-Grundschutz-Modellierung nach Grundschutz++ übernehmen?", a: "Nicht direkt. Grundschutz++ leitet Anforderungen über Geschäftsprozesse, Assets und Zielobjektkategorien ab, nicht über Bausteine. Die bisherige Strukturanalyse liefert Objektkandidaten und Abhängigkeiten, die Zuordnung wird neu entschieden." },
          { q: "Was zeigen die Mappings des BSI?", a: "Beziehungen zwischen Anforderungen von IT-Grundschutz 2023 und Grundschutz++. Sie belegen nicht, dass eine alte Umsetzung die neue Anforderung erfüllt; das prüfen Menschen." },
          { q: "Gelten alte Freigaben der Leitung weiter?", a: "In unserem Vorschlag nicht. Anwendungsbereich, Schutzbedarf, Leitlinie und Risikorahmen werden nach Prozessschritt 1 des BSI-Standards 300-1 neu beurteilt und freigegeben; die alten Unterlagen sind Eingabe." },
          { q: "Womit fange ich an?", a: "Mit dem Rahmen aus Prozessschritt 1 und dem wichtigsten Geschäftsprozess aus der höchsten Schutzbedarfskategorie (BSI-Standard 300-1, Kapitel 2.6). Weitere Prozesse folgen in den nächsten Zyklen." },
        ],
      },
    ],
    cta: { h: "Den Umstieg einmal sauber machen.", text: "Wenn Sie gerade einen Umstieg planen, erzählen Sie uns, wo es hakt." },
    next: ["/grundschutz-plus-plus/umsetzung/", "/funktionen/oscal-katalogverwaltung/", "/funktionen/nachweismanagement/"],
    sources: [
      [BSI_STANDARD_300_1, `BSI: ${STANDARD_300_1}`, "Methodik, Prozessschritte 1 bis 5 und Risikobetrachtung"],
      [BSI_GSPP, "BSI: Grundschutz++", "Meilensteinplan und Ende der Zertifizierbarkeit nach IT-Grundschutz, am 27.10.2026 geprüft"],
      [BSI_MAPPINGS, "Stand-der-Technik-Bibliothek: Mappings", "Beziehungen zwischen Regelwerken als OSCAL-Dateien"],
    ],
  },

  "/grundschutz-plus-plus/anwenderkatalog/": {
    title: "Grundschutz++-Anwenderkatalog lesen: Aufbau und Beispiel",
    description: "So lesen Sie den Grundschutz++-Anwenderkatalog: Praktik, Kennung, Modalverb, Zielobjektkategorie, Sicherheitsniveau und Parameter an einem Beispiel.",
    crumb: "Anwenderkatalog",
    h1: "Den Grundschutz++-Anwenderkatalog lesen.",
    lede: "Der Anwenderkatalog enthält die Anforderungen von Grundschutz++, gegliedert nach Praktiken. Jede Anforderung ist ein einzelner Eintrag mit festen Feldern. Wer weiß, was in welchem Feld steht, sieht auf einen Blick, was gefordert ist, wie verbindlich es ist und wofür es gilt. Das Dateiformat erklärt die Seite zu <a href=\"/grundschutz-plus-plus/oscal/\">OSCAL</a>, den Überblick der Seite <a href=\"/grundschutz-plus-plus/\">Grundschutz++</a>.",
    asOf: "2026-11-01",
    mailTopic: "Anwenderkatalog",
    sections: [
      {
        type: "oscal",
        h: "Eine Anforderung, Feld für Feld.",
        lede: "Das Beispiel ist ASST.2.1.1 „Informationsverantwortung“ aus der Praktik „Informationen und Assets“, so wie sie im Katalog steht, gekürzt und ohne Namensräume. Zu jedem Feld steht, was es bedeutet.",
        rows: [
          ['"id": "ASST.2.1.1", "title": "Informationsverantwortung"', "Kennung und Titel"],
          ['"sec_level": "normal-SdT"', "Sicherheitsniveau"],
          ['"effort_level": "3"', "Aufwand"],
          ['"threats": "G 0.18, G 0.16, G 0.17, G 0.45"', "Gefährdungen"],
          ['"params": [{ "label": "einer zuständigen Person oder Rolle" }]', "Parameter"],
          ['"target_object_categories": "Daten"', "Zielobjektkategorie"],
          ['"modal_verb": "SOLLTE"', "Modalverb"],
          ['"action_word": "zuweisen"', "Handlungswort"],
          ['"result": "die Zuständigkeit für deren Verarbeitung"', "Ergebnis"],
          ['"documentation": "Inventar Informationen"', "Dokumentation"],
        ],
        prose: "Informationen und Assets für Daten SOLLTE die Zuständigkeit für deren Verarbeitung {{einer zuständigen Person oder Rolle}} zuweisen.",
        note: "Der Anforderungstext setzt sich aus den Feldern zusammen. Die Erläuterung darunter beschreibt, was gemeint ist, hier das Eigentum oder die interne Zuständigkeit für Informationen und Assets.",
      },
      {
        type: "pairs",
        h: "Fünf Fragen an jede Anforderung.",
        lede: "Links, was Anwenderkatalog und BSI-Standard 300-1 zu dem Feld sagen, rechts, wie BlueProceedings ISMS es verwendet.",
        items: [
          { title: "Was wird gefordert?", ref: "Katalog", bsi: "Handlungswort und Ergebnis sagen, was zu tun ist und was danach gelten soll. Die Erläuterung ordnet es fachlich ein.", app: "Die Anforderung steht am Objekt, mit Text, Erläuterung und der Angabe, aus welchem Katalogstand sie kommt." },
          { title: "Wie verbindlich ist sie?", ref: "Anwenderkatalog; BSI-Standard 300-1, Kapitel 4.1.2", bsi: "KANN-Anforderungen sind optional. Eine vorübergehend nicht erfüllte SOLLTE-Anforderung ist zu begründen; eine dauerhafte Nichterfüllung erfordert eine Risikobetrachtung und die Freigabe des Restrisikos. MUSS-Anforderungen erlauben keine Ausnahme oder Risikoakzeptanz.", app: "BlueProceedings ISMS setzt diese Regeln im Arbeitsablauf durch: Bei MUSS sperrt es Ausnahme, Herabstufung und Risikoakzeptanz; vorübergehende MUSS- und SOLLTE-Lücken verlangen Begründung und Frist. Dauerhafte SOLLTE-Lücken werden zu Risikokandidaten; erforderliche Leitungsentscheidungen laufen als formaler Akzeptanzantrag, im regulären Betrieb mit erzwungener Vier-Augen-Trennung." },
          { title: "Für welches Sicherheitsniveau?", ref: "BSI-Standard 300-1, Kapitel 2.6 und 3.4.2", bsi: "Der Standard unterscheidet die Sicherheitsniveaus „normal-SdT“ und „erhöht“. Anforderungen des erhöhten Niveaus sind optionale KANN-Anforderungen und können in der Risikobetrachtung helfen, zusätzliche Maßnahmen zu bestimmen.", app: "BlueProceedings ISMS versioniert zusätzlich ein institutionsweites Mindestniveau mit Eskalationskriterien und Freigabe. Jeder Informationsverbund hat ein eigenes Zielniveau: „erhöht“ verlangt eine aktuelle Schutzbedarfsfeststellung für Vertraulichkeit, Integrität und Verfügbarkeit sowie ein passendes Kriterium; eine Abstufung unter das Mindestniveau verlangt eine vollständige, akzeptierte Risikobetrachtung. Daraus leitet die Anwendung die geltenden Anforderungen ab." },
          { title: "Wofür gilt sie?", ref: "BSI-Standard 300-1, Kapitel 3.4.2", bsi: "Die Zielobjektkategorie nennt die Art von Asset, hier Daten. Ein Asset kann mehreren Kategorien zugeordnet sein; Anforderungen übergeordneter Kategorien werden vererbt.", app: "Die Anwendung rechnet die Vererbung entlang der Hierarchie selbst. Die Zuordnung eines Assets zu einer Kategorie bleibt eine begründete Entscheidung." },
          { title: "Was legt die Institution fest?", ref: "Anwenderkatalog; BSI-Standard 300-1, Kapitel 3.5", bsi: "Parameter sind variabel gestaltbare Elemente einer Anforderung. Sie passen sie an den Kontext an, hier an die Frage, wer zuständig ist.", app: "Den Parameterwert führen wir getrennt vom Text der Anforderung, nachvollziehbar von der Blaupause bis zum einzelnen Objekt." },
          { title: "Was belegt die Umsetzung?", ref: "Katalog", bsi: "Das Feld Dokumentation nennt, welche Dokumentation erwartet wird, hier das Inventar der Informationen.", app: "Wir zeigen den Hinweis an, werten ihn aber nicht als Nachweis. Ein Nachweis hat bei uns Gültigkeit und Prüfstatus und wird von Menschen geprüft." },
        ],
      },
      {
        type: "shot",
        h: "Von der Blaupause zum Anforderungspaket.",
        paragraphs: [
          "<b>Was veröffentlicht ist:</b> Blaupausen wählen Anforderungen für einen wiederkehrenden Kontext aus. Die Stand-der-Technik-Bibliothek veröffentlicht für Grundschutz++ Quellkataloge, ein OSCAL-Profil und den daraus aufgelösten Anwenderkatalog.",
          "<b>Wie wir es auslegen:</b> In BlueProceedings ISMS ist eine Blaupause eine versionierte Regelmenge auf einem festen Katalogstand, technisch ein OSCAL-Profil. Jeder Ausschluss braucht eine Begründung. Ein neuer Katalogstand ändert die Blaupause nicht still.",
          "Das Bild zeigt die Blaupause „Nordpol Vollprofil“ mit fiktiven Daten: 998 geltende Anforderungen, die Herleitung der Auswahl und die Verbindlichkeit (MUSS, SOLLTE, KANN).",
        ],
        image: "blueprintOverview",
      },
      {
        type: "faq",
        h: "Fragen zum Anwenderkatalog.",
        items: [
          { q: "Was ist der Grundschutz++-Anwenderkatalog?", a: "Die Sammlung der Anforderungen von Grundschutz++, gegliedert nach Praktiken und maschinenlesbar im OSCAL-Format. Das BSI veröffentlicht ihn in der Stand-der-Technik-Bibliothek auf GitHub." },
          { q: "Was bedeuten MUSS, SOLLTE und KANN?", a: "MUSS-Anforderungen erlauben keine Ausnahme und keine Risikoakzeptanz. Eine vorübergehend nicht erfüllte SOLLTE-Anforderung ist zu begründen, eine dauerhafte Nichterfüllung erfordert eine Risikobetrachtung. KANN-Anforderungen sind optional (BSI-Standard 300-1, Kapitel 4.1.2)." },
          { q: "Was ist eine Zielobjektkategorie?", a: "Die Art von Asset, für die eine Anforderung gilt, etwa Daten oder Anwendungen. Ein Asset kann mehreren Kategorien zugeordnet sein; Anforderungen übergeordneter Kategorien werden vererbt (Kapitel 3.4.2, Anhang 1)." },
          { q: "Wozu dienen Parameter?", a: "Sie sind variabel gestaltbare Teile einer Anforderung, die die Institution für ihren Kontext festlegt, etwa wer zuständig ist oder in welchem Intervall geprüft wird (Kapitel 3.5)." },
          { q: "Gilt der Anwenderkatalog auch für Compliance-Verpflichtungen?", a: "Anforderungen aus Gesetzen und Verträgen kommen über das Compliance-Management hinzu und sind bei der Erstellung des Anforderungspakets zu berücksichtigen (Kapitel 2.2 und 3.4.3). In BlueProceedings ISMS kann jede Compliance-Verpflichtung einen eigenen Katalog haben." },
        ],
      },
    ],
    cta: { h: "Den Katalog lesen lassen, nicht abtippen.", text: "BlueProceedings ISMS liest den Anwenderkatalog des BSI ein und ordnet die Anforderungen Ihren Objekten zu. Die Startseite zeigt die Pre-Alpha." },
    next: ["/grundschutz-plus-plus/oscal/", "/grundschutz-plus-plus/", "/community/#blaupausen"],
    sources: [
      [BSI_CONTROL_LAYER, "Stand-der-Technik-Bibliothek: Grundschutz++", "Anwenderkatalog als OSCAL-Datei; das Beispiel stammt aus dem Stand vom 03.07.2026"],
      [BSI_STANDARD_300_1, `BSI: ${STANDARD_300_1}`, "Anforderungsanalyse, Sicherheitsniveaus und Bewertung fehlender Umsetzungen"],
      [NIST_OSCAL, "NIST: OSCAL", "Aufbau von Katalogen und Anforderungen"],
    ],
  },

  "/grundschutz-plus-plus/oscal/": {
    title: "OSCAL in Grundschutz++: Katalog, Profil und SSP erklärt",
    description: "Was OSCAL im Grundschutz++ des BSI leistet: Katalog, Profil, Component Definition und System Security Plan, erklärt mit dem Bezug zur Anwendung.",
    crumb: "OSCAL",
    h1: "OSCAL in Grundschutz++: was das Format leistet.",
    lede: "OSCAL (Open Security Controls Assessment Language) ist ein offenes Datenformat des NIST für Sicherheitsanforderungen, ihre Umsetzung und ihre Prüfung. Das BSI veröffentlicht Grundschutz++ in diesem Format. Werkzeuge können die Anforderungen deshalb direkt einlesen, und Institutionen tauschen Daten aus, statt sie abzutippen. Wie eine einzelne Anforderung im Katalog aussieht, zeigt die Seite zum <a href=\"/grundschutz-plus-plus/anwenderkatalog/\">Anwenderkatalog</a>; den Rahmen gibt der <a href=\"/grundschutz-plus-plus/\">Überblick zu Grundschutz++</a>.",
    asOf: "2026-11-01",
    mailTopic: "OSCAL",
    sections: [
      {
        type: "chain",
        h: "Sieben OSCAL-Modelle bauen aufeinander auf.",
        lede: "So beschreibt das NIST die OSCAL-Modelle. Sie trennen, was gefordert ist, wie es umgesetzt wird und was eine Prüfung festgestellt hat; jedes baut auf dem vorigen auf. Das BSI veröffentlicht für Grundschutz++ vor allem die ersten beiden: Kataloge und Profile.",
        items: [
          { title: "Katalog", text: "Die Anforderungen selbst. Bei Grundschutz++ der Anwenderkatalog des BSI." },
          { title: "Profil", text: "Eine Auswahl aus einem oder mehreren Katalogen, mit Ausschlüssen und gesetzten Parametern." },
          { title: "Aufgelöster Katalog", text: "Das Ergebnis eines Profils, als Katalog lesbar." },
          { title: "Component Definition", text: "Wie eine wiederverwendbare Komponente Anforderungen umsetzt, etwa eine Virtualisierungsumgebung." },
          { title: "System Security Plan", text: "Der Umsetzungsstand eines konkreten Systems oder Informationsverbunds." },
          { title: "Assessment Plan und Results", text: "Was geprüft werden soll und was festgestellt wurde." },
          { title: "POA&amp;M", text: "Offene Feststellungen mit Maßnahmen, Verantwortlichen und Fristen." },
        ],
        loop: `<b>Maschinenlesbar ist nicht erfüllt.</b> Ein gültiges OSCAL-Dokument sagt nichts darüber, ob eine Anforderung richtig umgesetzt und wirksam ist. Das bleibt eine fachliche Entscheidung. Wie ein Katalogwechsel in der Anwendung abläuft, steht unter <a href="/funktionen/oscal-katalogverwaltung/">Katalogverwaltung</a>.`,
      },
      {
        type: "pairs",
        h: "Was das BSI als OSCAL liefert und wie wir es nutzen.",
        lede: "Links, was veröffentlicht ist, rechts, wie BlueProceedings ISMS das Format verwendet.",
        items: [
          { title: "Einlesen", ref: "Stand-der-Technik-Bibliothek", bsi: "Das BSI stellt Anwenderkatalog und Methodik als OSCAL-Dateien in der Stand-der-Technik-Bibliothek auf GitHub bereit.", app: "Wir lesen den Grundschutz++-Katalog und weitere OSCAL-Kataloge ein, jeweils mit Version und Herkunft." },
          { title: "Neue Stände", ref: "Stand-der-Technik-Bibliothek", bsi: "Die Bibliothek wird laufend weiterentwickelt. Ein neuer Stand kann Anforderungen ändern, hinzufügen oder entfernen.", app: "Ein Katalogwechsel ist bei uns ein eigener, von der Anwendung geführter Schritt mit Vergleich und Neubewertung, nie eine stille Änderung im laufenden Informationsverbund." },
          { title: "Anforderungspakete", ref: "Stand-der-Technik-Bibliothek", bsi: "Die Stand-der-Technik-Bibliothek veröffentlicht für Grundschutz++ Quellkataloge, ein OSCAL-Profil und den daraus aufgelösten Anwenderkatalog.", app: "BlueProceedings ISMS importiert diese versionierten Artefakte, führt eigene Blaupausen als nachvollziehbare OSCAL-Profile und löst daraus je Informationsverbund das konkrete Anforderungspaket auf." },
          { title: "Austausch", ref: "NIST OSCAL", bsi: "OSCAL definiert auch Modelle für Umsetzung und Prüfung, damit Werkzeuge und Prüfende Ergebnisse austauschen können.", app: "Die Pre-Alpha gibt Katalog, Profil, Component Definition, System Security Plan, Assessment Plan, Assessment Results und POA&amp;M aus. Die Daten bleiben auf Ihrer Infrastruktur, bis jemand einen Export bewusst weitergibt." },
          { title: "Lieferkette", ref: "NIST OSCAL", bsi: "Plan of Action and Milestones und Assessment Results beschreiben offene Risiken und Prüfergebnisse eines Systems, auch eines Dienstleisters.", app: "Die Risikoerklärung eines Dienstleisters lässt sich als OSCAL-Dokument einlesen, mit dokumentierter Abbildung der Felder; Unterauftragnehmer werden als Kette übernommen. Was sich nicht abbilden lässt, steht als Hinweis in der Vorschau. Mehr unter <a href=\"/funktionen/dienstleistersteuerung/\">Dienstleister und Lieferkette</a>." },
        ],
      },
      {
        type: "faq",
        h: "Fragen zu OSCAL.",
        items: [
          { q: "Was ist OSCAL?", a: "Die Open Security Controls Assessment Language des NIST: ein offenes Datenformat in JSON, XML und YAML für Sicherheitsanforderungen, ihre Umsetzung und ihre Prüfung." },
          { q: "In welchem Format veröffentlicht das BSI Grundschutz++?", a: "Den Anwenderkatalog und weitere Artefakte wie Quellkataloge, ein Profil und Mappings stellt das BSI als OSCAL-Dateien in der Stand-der-Technik-Bibliothek auf GitHub bereit." },
          { q: "Was ist der Unterschied zwischen Katalog und Profil?", a: "Ein Katalog enthält die Anforderungen. Ein Profil wählt daraus aus, schließt aus und setzt Parameter; aufgelöst ergibt es wieder einen Katalog." },
          { q: "Belegt ein OSCAL-Export, dass Anforderungen erfüllt sind?", a: "Nein. Ein gültiges Dokument sagt nichts darüber, ob eine Anforderung richtig umgesetzt und wirksam ist. Das bleibt eine fachliche Prüfung." },
        ],
      },
    ],
    cta: { h: "OSCAL rein, OSCAL raus.", text: "BlueProceedings ISMS liest den Grundschutz++-Katalog ein und gibt Ergebnisse wieder im offenen Format aus. Die Startseite zeigt die Pre-Alpha." },
    next: ["/grundschutz-plus-plus/anwenderkatalog/", "/grundschutz-plus-plus/", "/community/", "/isms-software/bsi-grundschutz/"],
    sources: [
      [NIST_OSCAL, "NIST: OSCAL", "Dokumentation aller OSCAL-Modelle"],
      [BSI_OSCAL, "BSI: OSCAL", "Einordnung des Formats durch das BSI"],
      [BSI_BIBLIOTHEK, "BSI: Stand-der-Technik-Bibliothek", "Repository mit den Grundschutz++-Dateien"],
      [BSI_CONTROL_LAYER, "Stand-der-Technik-Bibliothek: Grundschutz++", "Maschinenlesbare Grundschutz++-Artefakte auf Basis von OSCAL"],
    ],
  },
  "/grundschutz-plus-plus/glossar/": {
    title: "Grundschutz++ Glossar: Begriffe des BSI-Standards 300-1",
    description: "Grundschutz++-Begriffe kurz erklärt: Anwendungsbereich, Informationsverbund, Zielobjektkategorie, Blaupause, Anforderungspaket und Nachweis, mit Kapitel.",
    crumb: "Glossar",
    h1: "Grundschutz++-Glossar: die wichtigsten Begriffe.",
    lede: "Zwanzig Begriffe, so wie der <a href=\"/bsi-standard-300-1/\">BSI-Standard 300-1</a> sie verwendet, jeweils mit Kapitel und einem Verweis auf die Seite, die tiefer geht. Die Erklärungen geben den Standard sinngemäß wieder; maßgeblich ist sein Wortlaut.",
    asOf: "2026-12-08",
    mailTopic: "Grundschutz++ Glossar",
    reading: [["Veröffentlicht", `was das BSI im ${STANDARD_300_1} und in der Stand-der-Technik-Bibliothek festlegt`], ["Verweis", "die Seite dieser Website, die den Begriff vertieft"]],
    sections: [
      {
        type: "glossar",
        h: "Begriffe von A bis Z.",
        items: [
          { id: "anforderungspaket", term: "Anforderungspaket", text: "Die Anforderungen, die für eine Institution gelten: Methodik-Anforderungen, technische und organisatorische Anforderungen ohne Zielobjektkategorie, Anforderungen mit Zielobjektkategorie und Ergänzungen. Die Institution erstellt es aus dem Anwenderkatalog und ihren Blaupausen.", ref: "BSI-Standard 300-1, Kapitel 3.4", more: ["/bsi-standard-300-1/", "BSI-Standard 300-1"] },
          { id: "anwenderkatalog", term: "Anwenderkatalog", text: "Der Anforderungskatalog von Grundschutz++. Das BSI veröffentlicht ihn maschinenlesbar im OSCAL-Format in der Stand-der-Technik-Bibliothek. Er enthält die Anforderungen; der BSI-Standard 300-1 beschreibt das Vorgehen.", ref: "BSI-Standard 300-1, Kapitel 3", more: ["/grundschutz-plus-plus/anwenderkatalog/", "Anwenderkatalog lesen"] },
          { id: "anwendungsbereich", term: "Anwendungsbereich", text: "Legt fest, für welche Bereiche der Institution das ISMS gelten soll. Die Institutionsleitung bestimmt ihn aus Kontext, Verpflichtungen und strategischen Zielen; ausgeschlossene Bereiche können benannt werden.", ref: "BSI-Standard 300-1, Kapitel 2.3", more: ["/bsi-standard-300-1/#prozessschritt-1", "Prozessschritt 1"] },
          { id: "asset", term: "Asset", text: "Alle materiellen und immateriellen Werte der Institution, die für die betrachteten Geschäftsprozesse benötigt werden, etwa Anwendungen, IT-Systeme oder Räume.", ref: "BSI-Standard 300-1, Kapitel 3.1", more: ["/bsi-standard-300-1/", "BSI-Standard 300-1"] },
          { id: "blaupause", term: "Blaupause", text: "Ein vorgefertigter Katalog von Anforderungen für ein bestimmtes Anwendungsszenario. Er trifft eine Vorauswahl und gibt die Parameter vor. Auswahl und Version sind nachvollziehbar zu dokumentieren.", ref: "BSI-Standard 300-1, Kapitel 3.3", more: ["/grundschutz-plus-plus/oscal/", "OSCAL in Grundschutz++"] },
          { id: "compliance-verpflichtungen", term: "Compliance-Verpflichtungen", text: "Gesetzliche und vertragliche Verpflichtungen, die das Compliance-Management zusammenstellt und dokumentiert. Was daraus folgt, ergänzt das Anforderungspaket.", ref: "BSI-Standard 300-1, Kapitel 2.2 und 3.4.3", more: ["/isms-software/nis2/", "NIS2 und ISMS"] },
          { id: "early-adopter", term: "Early Adopter", text: "Zielgruppe der Version 1.0 des Standards: erfahrene Institutionen, die Grundschutz++ früh einführen wollen. Die Early-Adopter-Phase läuft laut Meilensteinplan des BSI vom ersten Quartal bis zum 31.12.2027.", ref: "BSI-Standard 300-1, Kapitel 1; Meilensteinplan", more: ["/grundschutz-plus-plus/zeitplan/", "Zeitplan"] },
          { id: "elementare-gefaehrdungen", term: "Elementare Gefährdungen", text: "47 Gefährdungen (G 0.1 bis G 0.47), die das BSI bei der Herleitung der Anforderungen zugrunde legt. Sie dienen auch als Ausgangspunkt für eigene Risikobetrachtungen.", ref: "BSI-Standard 300-1, Anhang 4", more: ["/funktionen/risikomanagement/", "Risikomanagement"] },
          { id: "informationsverbund", term: "Informationsverbund", text: "Die Gesamtheit der infrastrukturellen, organisatorischen, personellen und technischen Assets; die inhaltlich-technische Abbildung des Anwendungsbereichs. Ein Anwendungsbereich kann mehrere Informationsverbünde enthalten.", ref: "BSI-Standard 300-1, Kapitel 3.1", more: ["/bsi-standard-300-1/", "BSI-Standard 300-1"] },
          { id: "interessierte-parteien", term: "Interessierte Parteien", text: "Interne und externe Stakeholder, etwa Kunden, Aufsichtsbehörden oder Mitarbeitende, und ihre Erwartungen an das ISMS. Mit der Institutionsleitung wird festgelegt, welche verbindlichen Verpflichtungen als Anforderungen aufgenommen werden.", ref: "BSI-Standard 300-1, Kapitel 2.4", more: ["/funktionen/erhebung-und-planung/", "Prozessschritt 1 in der Anwendung"] },
          { id: "mindestkriterien", term: "Mindestkriterien", text: "35 verbindliche Kriterien für die Risikobetrachtung. Das Verfahren selbst ist frei wählbar, muss sie aber erfüllen.", ref: "BSI-Standard 300-1, Kapitel 2.11 und Anhang 3", more: ["/bsi-standard-300-1/", "BSI-Standard 300-1"] },
          { id: "modalverb", term: "Modalverb", text: "KANN, SOLLTE oder MUSS: Es bestimmt, wie verbindlich eine Anforderung ist und was bei Nichterfüllung folgt. Bei MUSS sind Ausnahmegenehmigung und Risikoakzeptanz nicht möglich.", ref: "BSI-Standard 300-1, Kapitel 4.1.2", more: ["/grundschutz-plus-plus/anwenderkatalog/", "Anwenderkatalog lesen"] },
          { id: "nachweis", term: "Nachweis", text: "Was zur Beurteilung der Umsetzung herangezogen wird. Nachweise sind der jeweiligen Maßnahme eindeutig zuzuordnen; bei automatisierter Überprüfung sind Tool, Zeitpunkt und Ergebnis zu dokumentieren.", ref: "BSI-Standard 300-1, Kapitel 4.3", more: ["/funktionen/nachweismanagement/", "Nachweismanagement"] },
          { id: "oscal", term: "OSCAL", text: "Offenes Datenformat des NIST für Sicherheitsanforderungen, ihre Umsetzung und ihre Prüfung. Das BSI veröffentlicht Grundschutz++ in diesem Format.", ref: "NIST; Stand-der-Technik-Bibliothek des BSI", more: ["/grundschutz-plus-plus/oscal/", "OSCAL in Grundschutz++"] },
          { id: "parameter", term: "Parameter", text: "Variabel gestaltbare Elemente einer Anforderung, etwa „regelmäßig“. Die Institution konkretisiert sie bei oder nach der Erstellung des Anforderungspakets, sofern keine Blaupause sie vorgibt.", ref: "BSI-Standard 300-1, Kapitel 3.5", more: ["/grundschutz-plus-plus/anwenderkatalog/", "Anwenderkatalog lesen"] },
          { id: "praktik", term: "Praktik", text: "Thematische Zusammenfassung von Anforderungen im Anwenderkatalog. Praktiken sind in die Kategorien Methodik, Technisch und Organisatorisch unterteilt und dienen dem besseren Verständnis.", ref: "BSI-Standard 300-1, Kapitel 3", more: ["/grundschutz-plus-plus/anwenderkatalog/", "Anwenderkatalog lesen"] },
          { id: "restrisiko", term: "Restrisiko", text: "Das Risiko, das nach der Risikobehandlung verbleibt. Restrisiken werden der Institutionsleitung zur Freigabe vorgelegt.", ref: "BSI-Standard 300-1, Kapitel 4.2.3 und Mindestkriterium 30", more: ["/funktionen/risikomanagement/", "Risikomanagement"] },
          { id: "schutzbedarf", term: "Schutzbedarf", text: "Für jeden Geschäftsprozess wird je Grundwert (Vertraulichkeit, Integrität, Verfügbarkeit) „normal“ oder „hoch“ festgestellt, orientiert an möglichen Schäden. Bei hohem Schutzbedarf ist eine Risikobetrachtung erforderlich.", ref: "BSI-Standard 300-1, Kapitel 2.6", more: ["/bsi-standard-300-1/", "BSI-Standard 300-1"] },
          { id: "sicherheitsniveau", term: "Sicherheitsniveau", text: "„normal-SdT“ oder „erhöht“. Anforderungen des Niveaus „erhöht“ enthalten das Modalverb KANN und sind optional zu erfüllen.", ref: "BSI-Standard 300-1, Kapitel 3.4.2", more: ["/grundschutz-plus-plus/anwenderkatalog/", "Anwenderkatalog lesen"] },
          { id: "zielobjektkategorie", term: "Zielobjektkategorie", text: "Eine standardisierte Klasse von Assets, etwa Anwendungen oder IT-Systeme, zu der der Anwenderkatalog Anforderungen beschreibt. Ein Asset erhält auch die übergeordneten Kategorien; deren Anforderungen gelten mit.", ref: "BSI-Standard 300-1, Kapitel 3.4.2 und Anhang 1", more: ["/grundschutz-plus-plus/", "Grundschutz++ im Überblick"] },
        ],
      },
    ],
    cta: { h: "Begriffe im Zusammenhang erleben.", text: "In BlueProceedings ISMS hängen Assets, Anforderungen, Nachweise und Entscheidungen zusammen. Die Startseite zeigt, wie das in der Pre-Alpha aussieht." },
    next: ["/grundschutz-plus-plus/", "/bsi-standard-300-1/", "/grundschutz-plus-plus/anwenderkatalog/"],
    sources: [
      [BSI_STANDARD_300_1, `BSI: ${STANDARD_300_1}`, "Grundlage aller Kapitelangaben in diesem Glossar"],
      [BSI_GSPP, "BSI: Grundschutz++", "Meilensteinplan (Early-Adopter-Phase)"],
      [BSI_CONTROL_LAYER, "Stand-der-Technik-Bibliothek: Grundschutz++", "Anwenderkatalog als OSCAL-Datei"],
      [NIST_OSCAL, "NIST: OSCAL", "Datenformat für Kataloge, Profile, Umsetzung und Prüfung"],
    ],
  },
};

Object.assign(FACHSEITEN, SEO_SEITEN, EINSTIEG_SEITEN);

export const FACHSEITEN_PFADE = Object.keys(FACHSEITEN);
