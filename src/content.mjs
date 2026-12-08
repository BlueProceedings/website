export const SITE = {
  url: "https://blueproceedings.de",
  name: "BlueProceedings ISMS",
  company: "BlueProceedings",
  linkedin: "https://www.linkedin.com/company/blueproceedings",
  kofi: "https://ko-fi.com/blueproceedings",
  githubOrg: "BlueProceedings",
  repoCode: "blueproceedings-isms",
  repoCommunity: "blueproceedings-community",
  mail: "info@blueproceedings.de",
  mailPrivacy: "datenschutz@blueproceedings.de",
  mailSecurity: "security@blueproceedings.de",
  mailWebmaster: "webmaster@blueproceedings.de",
  firstRelease: "Januar 2027",
  founder: "Xhoan Qazimi",
};

// Letzte inhaltliche Änderung der Seiten ohne eigenes Prüfdatum (Quelle für lastmod in der Sitemap).
export const STARTSEITE_STAND = "2026-12-08";
export const UEBER_STAND = "2026-12-08";
export const COMMUNITY_STAND = "2026-11-23";
export const IN_DER_APP_STAND = "2026-11-23";

export const INTEREST_MAIL = `mailto:${SITE.mail}?subject=${encodeURIComponent("Interesse an BlueProceedings ISMS")}&body=${encodeURIComponent("Hallo,\n\nwir interessieren uns für BlueProceedings ISMS.\n\nInstitution / Branche:\nUngefähre Größe des ISMS-Teams:\nWas uns heute am meisten Arbeit macht:\n\n")}`;

export const TEST_PHASE = {
  start: "11.11.2026",
  seats: 11,
  stand: "Seit dem 11.11.2026 testen Personen aus der ISMS-Praxis die Pre-Alpha. Jede Testperson erhält eine eigene gehostete Testinstanz mit Übungsdaten. Die erste Runde von Testinstanzen ist vergeben; weitere werden eingerichtet.",
  mail: `mailto:${SITE.mail}?subject=${encodeURIComponent("Interessiert an der Testteilnahme")}&body=${encodeURIComponent("Hallo,\n\nich möchte BlueProceedings ISMS testen und Rückmeldung geben.\n\nMeine Rolle im ISMS:\nArt der Organisation (ohne Namen ist in Ordnung):\nErfahrung mit IT-Grundschutz oder Grundschutz++:\n\nBestätigung:\n[ ] Ich bewerbe mich als Unternehmer (§ 14 BGB) beziehungsweise für eine juristische Person des öffentlichen Rechts oder ein öffentlich-rechtliches Sondervermögen, nicht als Verbraucher.\n\nBereitschaft zur Rückmeldung:\n[ ] Ich teste regelmäßig und melde Fehler und Unklarheiten.\n[ ] Ich nehme mir Zeit für ein kurzes Gespräch zu meinen Eindrücken.\n\nWas ich zuerst ausprobieren möchte:\n\n")}`,
};


export const VORSTELLUNG = {
  datum: "11.11.2026",
  iso: "2026-11-11T17:00:00+01:00",
  ende: new Date("2026-11-11T18:30:00+01:00"),
  zeit: "17 Uhr",
  mail: `mailto:${SITE.mail}?subject=${encodeURIComponent("Anmeldung: Vorstellung am 11.11.2026, 17 Uhr")}&body=${encodeURIComponent("Hallo,\n\nich möchte an der Vorstellung von BlueProceedings ISMS am 11.11.2026 um 17 Uhr teilnehmen. Bitte schickt mir den Link zur Videokonferenz.\n\nName:\nInstitution / Branche (optional):\nWas mich besonders interessiert (optional):\n\n")}`,
};
export const vorstellungAktiv = (jetzt = new Date()) => jetzt < VORSTELLUNG.ende;

export const B2B_HINWEIS = "Das Angebot richtet sich ausschließlich an Unternehmer im Sinne des § 14 BGB, juristische Personen des öffentlichen Rechts und öffentlich-rechtliche Sondervermögen. Verträge mit Verbrauchern werden nicht geschlossen.";

export const ALPHA_LIZENZ = "Die Alpha-Version wird mit einer unentgeltlichen Alpha-Lizenz bereitgestellt. Alle Alpha-Lizenzen enden spätestens zwei Jahre nach dem allgemeinen Veröffentlichungsdatum der Alpha; die Frist beginnt bei späterer Lizenzvergabe nicht erneut. Das konkrete Enddatum und die Lizenzbedingungen werden vor dem Download deutlich angezeigt. Für eine spätere Produktversion sind noch keine Preise oder Nutzungsbedingungen zugesagt.";
export const UNTERSTUETZUNG = "Kostenpflichtige Unterstützung kann gesondert vereinbart werden. Freiwillige Zuwendungen unterstützen die Weiterentwicklung, begründen aber keinen Anspruch auf Funktionen, Support, Verfügbarkeit oder eine bestimmte Veröffentlichung.";

export const DATENFLUSS = "BlueProceedings ISMS wird als Docker-Container auf der Infrastruktur des Betreibers ausgeführt. Eine Hersteller-Cloud ist für diesen Betrieb nicht erforderlich. Die Anwendung übermittelt im Standardbetrieb keine Produktdaten an BlueProceedings. Zugänge, Netzwerkfreigaben und Datensicherungen verwalten Sie selbst. Berechtigte Nutzer können Daten exportieren; Transport, Empfänger und weitere Aufbewahrung liegen in der Verantwortung des Betreibers.";

export const MODELLHINWEIS = "Die Berechnung ist ein modellbasierter Planungsvorschlag. Sie verwendet die im System hinterlegten Abhängigkeiten, Zeiten, Kapazitäten und Verlustannahmen. Unvollständige oder falsche Eingaben verändern das Ergebnis. Der Krisenstab prüft die tatsächliche Lage, Nebenbedingungen und Folgen und trifft die Entscheidung selbst.";

export const github = (repo = "") => `https://github.com/${SITE.githubOrg}${repo ? "/" + repo : ""}`;

export const AREAS = [
  { title: "Kontext", why: "Wer und was wirkt auf die Institution: Grundlage für Anwendungsbereich und Sicherheitsniveau.", items: ["Stakeholder", "interne und externe Faktoren", "Compliance", "Anwendungsbereich"] },
  { title: "Struktur", why: "Was geschützt wird und wie es zusammenhängt.", items: ["Prozesse", "Informationen", "Komponenten", "Dienstleister", "Standorte", "Schutzbedarf"] },
  { title: "Anforderungen", why: "Der Grundschutz++-Katalog und weitere OSCAL-Kataloge, angepasst an die Institution und nachvollziehbar migriert.", items: ["Grundschutz++-Katalog", "weitere Kataloge", "Blaupausen", "Parameter", "Nachweise", "Katalog-Migration"] },
  { title: "Risiken", why: "Bewertung mit Herkunft und Historie. Auswirkungen werden über Abhängigkeiten sichtbar.", items: ["Risikoregister", "Ausbreitungsprüfung", "Risikohistorie", "Akzeptanz mit Wiedervorlage"] },
  { title: "Verantwortung", why: "Wer entscheidet, wer vertritt, und welche Freigabe dem Vier-Augen-Prinzip unterliegt.", items: ["Rollen", "RACI", "Vertretungen", "Vier-Augen-Freigaben"] },
  { title: "Überwachung", why: "Ob Maßnahmen wirken, nicht nur ob sie erledigt sind.", items: ["Kennzahlen", "Auditprogramm", "Prüfpaket", "Wirksamkeitsprüfung", "Managementbewertung"] },
  { title: "Notfall", why: "Notfallvorsorge (BCM): vorbereitet sein, bevor es ernst wird, und aus Vorfällen und Übungen lernen.", items: ["Sicherheitsvorfälle", "BIA", "Notfallorganisation", "Notfallszenarien", "Krisenläufe", "Übungen"] },
  { title: "Berichte", why: "Veraltete Berichte erkennen und die Ursachen nachvollziehen.", items: ["Veraltet-Warnung", "Ursachen", "Konsistenzprüfungen", "OSCAL-Export"] },
  { title: "Schneller Start", why: "Vom ersten Tag an arbeitsfähig, auch ohne Vorwissen zur neuen Methodik.", items: ["Vorlagen", "Einrichtungsassistent", "Lern-Modus"] },
];
export const AREA_START = 3;

export const TIMELINE = [
  { when: "Anfang 2026", date: "2026-01", title: "Entwicklung beginnt", text: "Von Grundschutz++ gibt es erst Umrisse." },
  { when: "Oktober 2026", date: "2026-10", title: "Pre-Alpha", text: "Feinschliff in Teilen öffentlich, Fortschritte regelmäßig auf LinkedIn.", current: true },
  { when: "27.10.2026", date: "2026-10-27", title: "BSI auf der it-sa", text: "Vorstellung von Grundschutz++ in Nürnberg." },
  ...(vorstellungAktiv() ? [{ when: "11.11.2026, 17 Uhr", date: "2026-11-11T17:00", title: "Vorstellung per Videokonferenz", text: "Live-Vorstellung des ISMS-Tools, wenn genug Interesse besteht. Anmeldung per Nachricht an die LinkedIn-Seite von BlueProceedings oder per E-Mail, der Link folgt." }] : []),
  { when: "Seit 11.11.2026", date: "2026-11-11", title: "Testphase", text: "Personen aus der ISMS-Praxis testen die Pre-Alpha auf eigenen Testinstanzen und geben Rückmeldung. Bewerbung per E-Mail, Auswahl manuell." },
  { when: "01.01.2027", date: "2027-01-01", title: "Zertifizierbar", text: "Grundschutz++ wird laut BSI zertifizierbar." },
  { when: "Januar 2027", date: "2027-01", title: "Erste Version", text: "Geplant: Download als Docker-Container und Community-Einreichungen." },
];

export const GAPS = [
  { title: "Aktualität", text: "Dass ein Konzept nach Monaten veraltet ist, wissen die meisten. Neue Vorgaben, neue Systeme, neue Dienstleister: Jede Änderung kann Konzept und Risikobewertung überholen, und in kleinen Teams fällt es oft niemandem auf.", answer: "Veraltet-Warnung mit Ursache, Arbeit verteilt auf Fachbereiche" },
  { title: "Verantwortung", text: "Sie steht im Organigramm, doch im Alltag bleibt offen, wer entscheidet und wer einspringt, wenn jemand fehlt. Das Vier-Augen-Prinzip gilt oft nur, bis es eilig wird.", answer: "Rollen, RACI, Vertretungsplan mit Lücken-Warnung, Vier-Augen-Freigaben im Prozess" },
  { title: "Prüfung", text: "Aus „erledigt“ wird schnell „wirksam“, ohne dass jemand geprüft hat.", answer: "Wirksamkeitsprüfung, Auditprogramm, Prüfpaket" },
  { title: "Verbesserung", text: "Abweichungen und Risiken werden notiert, doch ohne Übersicht bleibt unklar, was sie für Prozesse und Systeme bedeuten.", answer: "Auswirkungen über Abhängigkeiten, Risikohistorie" },
];

export const IMAGES = {
  schritt1Stand: { src: "/images/schritt1-stand.webp", w: 1600, h: 951, alt: "Institution, Karte „Stand der Vorbereitung“: Teilschritte 2.1 bis 2.7 mit Stand (freigegeben, offene Punkte) und Kurzbefund." },
  leitungsmappe: { src: "/images/leitungsmappe.webp", w: 2160, h: 1964, alt: "Leitungsmappe: Freigaben der Leitung mit Stand, Fassung, Datum und Überprüfung sowie offene Restrisiken zur Entscheidung." },
  risikorahmen: { src: "/images/risikorahmen.webp", w: 1600, h: 536, alt: "Block „Steht der Rahmen für die Risikobetrachtung?“: strategische, methodische und organisatorische Ebene mit offenem Punkt." },
  parallelWork: { src: "/images/parallel-arbeit.webp", w: 900, h: 1125, alt: "Schematischer Vergleich: Fachbereiche erfassen nacheinander mit gemeinsamen Terminen oder parallel in BlueProceedings ISMS. ISB und Leitung prüfen und geben Rückmeldung. Keine Zeitmessung." },
  processDependencies: { src: "/images/prozess-abhaengigkeiten.webp", w: 1600, h: 1425, alt: "Abhängigkeitsgraph der Prozesse mit RTO, RPO, Schutzbedarf und markierten RTO-Konflikten zwischen abhängigen Prozessen." },
  contextFactor: { src: "/images/einflussfaktor.webp", w: 1600, h: 3169, alt: "Einflussfaktor „NIS-2 jagt den Weihnachtsmann“ mit Art, Sicherheitsrelevanz, Gruppe, Quelle und Auswirkung auf das ISMS." },
  raciInstitution: { src: "/images/raci-institution.webp", w: 1600, h: 1297, alt: "Institutionsweite RACI-Matrix: je Tätigkeit verantwortliche, rechenschaftspflichtige, konsultierte und informierte Rollen." },
  raciDomain: { src: "/images/raci-verbund.webp", w: 1600, h: 1194, alt: "RACI-Matrix des Informationsverbunds „Bescherung“ mit Rollen je Tätigkeit (Schutzbedarf, Risikomanagement, Tailoring)." },
  compliance: { src: "/images/compliance.webp", w: 1600, h: 661, alt: "Tabelle der Compliance-Verpflichtungen mit Kritikalität, nächster Überprüfung und Erfüllung (NIS-2, DSGVO, Verträge)." },
  scope: { src: "/images/geltungsbereich.webp", w: 1600, h: 1712, alt: "Karte „Was gehört zum ISMS?“: 117 Objekte im Anwendungsbereich, 5 bewusste Ausschlüsse mit Begründung und Wiedervorlage." },
  stakeholderWeights: { src: "/images/stakeholder-gewichtung.webp", w: 1310, h: 1812, alt: "Stakeholder-Details: verknüpfte Anforderungen mit Gewichtung 1 bis 5 und gewichtetem Erfüllungsgrad (Datenschutzaufsicht)." },
  stakeholderRanking: { src: "/images/stakeholder-rangfolge.webp", w: 1098, h: 470, alt: "Wichtigkeits-Statistik der Stakeholder: Anforderungen, sortiert nach durchschnittlicher Gewichtung von 1 bis 5." },
  damageScenarios: { src: "/images/schadensszenarien.webp", w: 1600, h: 883, alt: "Stufen des Schutzbedarfs („normal“ oder „hoch“) mit Kriterien je Schadenskategorie; die erste Stufe ist aufgeklappt." },
  protectionCriteria: { src: "/images/schutzbedarf-kriterien.webp", w: 1600, h: 1628, alt: "Kriterien für Abweichungen vom vererbten Schutzbedarf mit Beschreibung, Richtung (Absenkung/Erhöhung) und Status." },
  policy: { src: "/images/leitlinie.webp", w: 1600, h: 712, alt: "Informationssicherheitsleitlinie: Zweck des ISMS, Auftrag der Leitung und Strategie mit messbaren Sicherheitszielen." },
  documentRegister: { src: "/images/dokumentregister.webp", w: 1600, h: 1030, alt: "Register der ISMS-Dokumente mit Art, Version, Status und nächster Überprüfung; ein Dokument ist überprüfungsfällig." },
  riskMatrix: { src: "/images/risikomatrix.webp", w: 1600, h: 1470, alt: "Freigegebene Risikomatrix: Wahrscheinlichkeit gegen Auswirkung mit Risikowerten, Zellregeln und Risikozahl je Zelle." },
  exception: { src: "/images/ausnahme.webp", w: 1600, h: 1812, alt: "Offene Anträge zur Risikoakzeptanz mit Matrixzelle, Restrisiko, Vorschlag des Eigentümers und Entscheidung der Leitung." },
  staleReport: { src: "/images/stale-report.webp", w: 1600, h: 404, alt: "Hinweis „Sicherheitskonzept ist veraltet“ mit Ursache (geänderte Stammdaten), Person und Zeitleiste seit dem Berichtsstand." },
  impactGraph: { src: "/images/impact-graph.webp", w: 1310, h: 1410, alt: "Ausbreitungsprüfung eines Risikokandidaten: Ringdiagramm mit vier erreichbaren Objekten rund um das Startobjekt." },
  crisisRun: { src: "/images/crisis-run.webp", w: 1600, h: 1336, alt: "Verfahrensvergleich eines Krisenlaufs: fünf Planungsverfahren mit Gesamtverlust und Abstand zum besten Plan." },
  informationDomainTemplates: { src: "/images/information-domain-templates.webp", w: 1600, h: 283, alt: "GS++ Vorlagen: Vorlage „Werkstattverbund Nordpol“ mit Zweck, Herkunft, Rollenzahl und Stand." },
  componentSetTemplate: { src: "/images/component-set-template.webp", w: 1600, h: 922, alt: "Komponentensatz-Vorlagen: aufgeklappter Satz „Kommunikation und Marketing“ mit Komponenten und verwendenden Objekten." },
  effectivenessCycle: { src: "/images/effectiveness-cycle.webp", w: 1600, h: 758, alt: "Prüfkreis einer Maßnahme in vier Stationen: Feststellung, Maßnahme, Wirksamkeitsprüfung und Abschluss, alle bestätigt." },
  componentTemplates: { src: "/images/component-templates.webp", w: 1600, h: 861, alt: "Komponentenvorlagen mit Typ, Betrieb, Verantwortlichem und Stand (z. B. Firewall, Chatbot-Dienst, Werkstatt-PC)." },
  blueprintOverview: { src: "/images/blaupause-uebersicht.webp", w: 1600, h: 741, alt: "Blaupause „Nordpol Vollprofil“: 998 geltende Anforderungen, Herleitung der Auswahl und Verbindlichkeit (MUSS, SOLLTE, KANN)." },
  blueprintRules: { src: "/images/blaupause-regeln.webp", w: 1600, h: 870, alt: "Blaupause: Verteilung der 998 Anforderungen nach Praktik und Zielobjektkategorie als Balkendiagramm." },
  reportTemplateCards: { src: "/images/berichtsvorlagen.webp", w: 1600, h: 514, alt: "Auditvorlagen: Auditbericht Kurzfassung mit seinen Abschnitten und Auswahl des Audits für den PDF-Bericht." },
  reportTemplates: { src: "/images/berichte-kurzbericht.webp", w: 1241, h: 1754, alt: "Auditbericht (Kurzfassung), Seite 3: Audit-Metadaten, Anforderungsstatus je Praktik und Liste der Nachweise." },
  reportLeadership: { src: "/images/berichte-leitung.webp", w: 1241, h: 1754, alt: "Auditbericht (vollständig), Seite 5: Feststellungen mit Schweregrad und Risikoliste mit Einstufung." },
  planVsActual: { src: "/images/plan-vs-actual.webp", w: 1600, h: 971, alt: "Lagezentrum, Plan und Ist: Zeitachse mit geplanten und tatsächlichen Schritten, Verzug, Prognose und Fristen." },
  incidentTimeline: { src: "/images/incident-timeline.webp", w: 1600, h: 2243, alt: "Operative Zeitlinie eines Sicherheitsvorfalls mit Meldung, Entscheidungen, Eindämmung, Wiederherstellung und Nachbesprechung." },
  riskPath: { src: "/images/risikoweg.webp", w: 1600, h: 1278, alt: "Risikoweg in vier Stationen: Ursache, Risiko, Behandlung (Maßnahme in Umsetzung) und Restrisiko, darunter die Planfreigabe." },
  riskFile: { src: "/images/risikoakte.webp", w: 1600, h: 1300, alt: "Risikoakte, Reiter Überblick: Quelle, betroffenes Objekt, Bewertung, Entscheidung, Maßnahme, Restrisiko und Verantwortung." },
  deputyPlan: { src: "/images/vertretungsplan.webp", w: 1600, h: 809, alt: "Vertretungsplan: Abwesenheit der Institutionsleitung, bis 19.12. ohne Vertretung, danach vertreten durch die Stellvertretung." },
  preparednessOverview: { src: "/images/preparedness-overview.webp", w: 1600, h: 1186, alt: "Notfallvorsorge, Gesamtbild: Prozesse mit Frist, Verfahren, Personal, Organisation, letzte Übung, Lücken und Ernstfallrollen." },
  exercise: { src: "/images/exercise.webp", w: 1600, h: 2041, alt: "Übung „Bescherung ohne Eiskeller“: Planfelder, Beteiligte, Kriterien mit Soll-Zeiten und Szenario mit Zielobjekten." },
};

export const APP_ORT = {
  staleReport: "Informationsverbund: Hinweis „Sicherheitskonzept ist veraltet“",
  impactGraph: "Risikokandidaten, Kandidat mit Ausbreitungsprüfung",
  crisisRun: "Krise & Lagezentrum, Verfahrensvergleich eines Krisenlaufs",
  informationDomainTemplates: "Katalog, GS++-Informationsverbundvorlagen",
  componentSetTemplate: "Bibliothek & Regeln, Komponentensatz-Vorlagen",
  effectivenessCycle: "Monitoring & Audit, Feststellung mit Maßnahme und Prüfkreis",
  componentTemplates: "Bibliothek & Regeln, Komponentenvorlagen",
  blueprintOverview: "Katalog, Blaupause, Reiter Übersicht (oberer Teil)",
  blueprintRules: "Katalog, Blaupause, Reiter Übersicht (unterer Teil)",
  reportTemplateCards: "Bibliothek & Regeln, Berichtsvorlagen",
  exercise: "Übungen, Planspiel, Reiter Definition",
  planVsActual: "Krise & Lagezentrum, laufende Übung mit Plan und Ist",
  incidentTimeline: "Ereignisse & Vorfälle, Sicherheitsfall, Reiter Zeitlinie",
  preparednessOverview: "Notfallvorsorge, Reiter Gesamtbild",
  riskPath: "Risiken, Risiko öffnen, Seite mit dem Weg des Risikos",
  riskFile: "Risiken, Risiko öffnen, Risikoakte, Reiter Überblick",
  deputyPlan: "Benutzerverwaltung, Stellvertretung, Vertretungsplan",
};

export const FEATURES = [
  {
    id: "impact-graph", kicker: "Risiken", title: "Bei einem Vorfall sehen, was mitbetroffen ist.", wide: true,
    text: "Ein Sicherheitsvorfall trifft eine Komponente, etwa einen Datenbank-Cluster. Welche anderen Objekte davon mitbetroffen sein könnten, ergibt sich aus den Abhängigkeiten. Ohne Übersicht sind diese Zusammenhänge schwer zu erkennen.\n\nSie starten die Ausbreitungsprüfung an einem Risikokandidaten und wählt die Richtung: Was braucht das Objekt, was hängt von ihm ab, oder beides? BlueProceedings ISMS folgt den hinterlegten Abhängigkeiten und bestätigten Schnittstellen und schlägt vor, was mitbetroffen sein könnte. Erreichbar heißt nicht betroffen. Über jeden Vorschlag entscheiden Sie selbst: Sie bestätigen ihn als betroffen und beschreibt, wie das Objekt betroffen sein kann und welche Schutzziele es trifft. Sie verwerfen ihn und begründen, warum. Oder Sie markieren ihn als nicht entscheidbar und halten fest, was dafür fehlt. Erst die Bestätigung macht ein Objekt zum Betroffenen.\n\nIm Beispiel (fiktive Demodaten) liegen vier erreichbare Objekte als Ring um das Startobjekt.",
    points: ["Sie geben vor: Startobjekt und Richtung. Die Anwendung schlägt vor, Sie entscheiden", "Bestätigen mit Wirkung je Schutzziel, Verwerfen und „nicht entscheidbar“ mit Begründung", "Jedes Objekt mit Zustand in Wort und Randform", "Bestätigte Objekte werden zu Risiken oder Teilrisiken"],
    image: "impactGraph",
  },
  {
    id: "risk-path", kicker: "Risiken", title: "Von der Ursache bis zum Restrisiko, auf einer Seite.", wide: true,
    text: "Ein Risiko, das nur als Zeile in einer Tabelle steht, verrät nicht, woher es kommt, was dagegen getan wird und was am Ende übrig bleibt.\n\nDeshalb hat jedes Risiko eine eigene Seite. Sie zeigt in vier Stationen, woher es kommt, wie es bewertet ist, was dagegen getan wird und was danach übrig bleibt. Die Behandlung verweist auf die zugehörige Maßnahme, die mit Fortschritt, einzelnen Schritten, verantwortlicher Person und Frist direkt daneben steht. Das Restrisiko ist die Einschätzung für die Zeit nach der Umsetzung; es braucht die Akzeptanz des Risikoeigentümers und ein Datum für die nächste Prüfung. Die Risikoakte darunter hält fest, welche Objekte aus welcher Ebene betroffen sind.\n\nIm Beispiel (fiktive Demodaten) stehen Ursache, Risiko, Behandlung mit einer Maßnahme in Umsetzung und Restrisiko nebeneinander; darunter folgt die Planfreigabe.",
    points: ["Ursache: die Anforderung, deren Nichterfüllung das Risiko auslöst", "Maßnahme als Verweis mit Status und Schritten, nicht als Freitext", "Skala vorher und nachher, mit Begründung für das Restrisiko", "Betroffene Objekte aus mehreren Ebenen, je mit Art des Bezugs", "Dieselbe Akte als Seitenfenster in der Liste und als eigene Seite"],
    image: ["riskPath", "riskFile"], imageLabels: ["Risikoweg", "Risikoakte"],
  },
  {
    id: "deputy-plan", kicker: "Verantwortung", title: "The ISMS must go on. Sehen, wer fehlt, bevor eine Rolle unbesetzt ist.", wide: true,
    text: "Fällt jemand aus, bleibt im Alltag oft offen, wer seine Rolle übernimmt. Das fällt meist erst auf, wenn eine Aufgabe liegen bleibt.\n\nWer eine Rolle hält, kann für sie eine Vertretung benennen, für jede Rolle eine andere und für einen Zeitraum oder unbefristet. Der Vertretungsplan legt das neben die Abwesenheiten: Je abwesender Person ein Block, darunter eine Bahn je Rolle. Grün zeigt, wer die Vertretung übernimmt. Eine gestrichelte Darstellung bedeutet, dass eine weitere Person dieselbe Rolle innehat und anwesend ist. Rot weist darauf hin, dass niemand die Aufgaben übernimmt. Eine Lücke steht zusätzlich als Warnung über dem Plan, mit Rolle und Zeitraum, solange noch Zeit bleibt, sie zu schließen.\n\nIm Beispiel (fiktive Demodaten) fehlt die Institutionsleitung: Bis zum 19.12. gibt es keine Vertretung, danach vertritt die Stellvertretung.",
    points: ["Vertretung je Rolle und Zeitraum, mit Prüfung auf Funktionstrennung", "Weitreichende Rollen brauchen eine ausdrückliche Bestätigung", "Der Plan zeigt Person und Zeitraum einer Abwesenheit, nie den Grund", "Lücken werden als Warnung benannt, nicht nur eingefärbt"],
    image: "deputyPlan", note: "Der Plan zeigt, was eingetragen ist. Abwesenheiten, die niemand einträgt, kann er nicht kennen. Sie tragen die Person selbst oder die Personalabteilung ein.",
  },
  {
    id: "crisis-run", kicker: "Notfall", title: "Wiederanlauf und Wiederherstellung planen, bevor es ernst wird.", wide: true,
    text: "Fällt ein Standort oder ein Objekt aus, muss schnell entschieden werden, was zuerst wieder anlaufen soll. Mit begrenztem Personal gibt es dafür viele mögliche Reihenfolgen.\n\nSie wählen die ausgefallenen Standorte oder Objekte und geben das verfügbare Personal an. BlueProceedings ISMS plant über die Abhängigkeiten, in welcher Reihenfolge Notbetrieb und Wiederherstellung anlaufen, und vergleicht fünf implementierte Planungsverfahren, von einfachen Heuristiken (Greedy) bis zur exakten Suche (Branch-and-Bound). Als Maßstab dient der modellierte Verlust auf Grundlage der hinterlegten Annahmen, verglichen mit dem Fall, dass im Planungszeitraum nichts wieder anliefe. Das Ergebnis ist ein modellbasierter Planungsvorschlag, keine Entscheidung des Krisenstabs. Unvollständige oder falsche Eingaben verändern es; der Krisenstab prüft die tatsächliche Lage und entscheidet selbst.\n\nIm Beispiel eines Übungslaufs rechnet die Anwendung mit ordinalen Verlusteinheiten, die aus dem Schutzbedarf für die Verfügbarkeit abgeleitet sind. Alle fünf Verfahren kommen dort zum selben Ergebnis; die exakte Suche weist es als optimal aus. Liefern die Verfahren unterschiedliche Ergebnisse, zeigt die Tabelle für jedes den Abstand zum besten berechneten Vorschlag.",
    points: ["Modellierter Verlust je Verfahren und Abstand zum besten berechneten Planungsvorschlag", "Reihenfolge und Zeiten je Notfallprozess", "Als Übung oder echter Krisenlauf speicherbar"],
    image: "crisisRun", note: MODELLHINWEIS,
  },
  {
    id: "continuity", kicker: "Notfall", title: "Notfallvorsorge auf demselben Bestand.", wide: true,
    text: "Notfallvorsorge besteht oft aus getrennten Unterlagen: Analyse, Verfahren, Personal, Übungen. Ob sie zusammenpassen, sieht man selten auf einen Blick.\n\nBusiness-Impact-Analyse, Notfallszenarien und Übungen beziehen sich in BlueProceedings ISMS auf dieselben Prozesse, Komponenten und Standorte wie das übrige ISMS. Das Gesamtbild fasst die Notfallvorsorge in fünf Stationen zusammen: Für welche Prozesse ist festgelegt, wie lange ein Ausfall höchstens dauern darf (die tolerierbare Ausfallzeit)? Gibt es für die zugehörigen Objekte ein Wiederanlauf- und ein Wiederherstellungsverfahren? Reichen Personal und Mittel? Sind Organisation und Kontakte benannt? Und wann wurde zuletzt geübt? Lücken und Hinweise erscheinen genauso deutlich wie das, was vorhanden ist. Eine Gesamtnote gibt es bewusst nicht.\n\nIm Beispiel steht unter den fünf Stationen, was die letzte Übung gezeigt hat und wer im Ernstfall führt und wer vertritt. Das zweite Bild zeigt ein Planspiel zur Verschlüsselung der zentralen Plattformdienste mit Beteiligten, Annahme, Abbruchbedingung, Soll-Zeiten und Erfolgskriterium.",
    points: ["Prozesse nach Dringlichkeit, mit tolerierbarer Ausfallzeit als Balken", "Teams, Mittel und Führung im Ernstfall mit Stellvertretung", "Planspiel, Funktions-, Wiederherstellungs- und Kommunikationstest mit Zielen, Kriterien und Sollzeiten", "Was bei einer Übung auffällt, wird zur Folgearbeit"],
    image: ["preparednessOverview", "exercise"], imageLabels: ["Gesamtbild", "Übung planen"],
  },
  {
    id: "plan-vs-actual", kicker: "Notfall", title: "Ein Plan ohne Übung sagt wenig. Der Lauf zeigt, was er wert ist.", wide: true,
    text: "Wer seinen Wiederanlauf nur auf dem Papier geplant hat, merkt oft erst im Ernstfall, wie schnell aus einer Stunde Verzug eine überschrittene Frist wird. Bei Abläufen mit vielen Schritten in mehreren Teams ist es ohne Werkzeug schwer, nach Stunden noch zu überblicken, was geplant war, was läuft und was überfällig wird.\n\nIm Lagezentrum steht der Plan eines Krisenlaufs neben dem, was im aktuellen Durchlauf tatsächlich geschieht. Jede Zeile ist ein Schritt, gruppiert nach Team mit verantwortlicher Rolle: oben die Planspur, darunter das Ist des laufenden Durchlaufs, also was tatsächlich begonnen, beendet oder gescheitert ist. Schraffiert ist der Verzug, ein früher beendeter Schritt als Vorsprung gekennzeichnet, ein gescheiterter Versuch bleibt sichtbar. Die rechnerische Fortschreibung des aktuell erfassten Stands weist darauf hin, welche tolerierbare Ausfallzeit voraussichtlich überschritten werden könnte. Sie ersetzt keine Lagebeurteilung: Die Anwendung hilft beim Überblick, die Lage beurteilt weiterhin der Krisenstab.\n\nDas Beispiel ist bewusst nicht einfach: eine Funktionsübung „Löschgasauslösung im Rechenzentrum Nord“ fünfeinhalb Stunden nach Beginn, zehn begonnene Schritte in mehreren Teams, ein gescheiterter Versuch, ein Prozess mit überschrittener Frist und eine Information, die überfällig ist.",
    points: ["Verantwortliche Rolle und Teamgröße je Bahn", "Prozesse gegen ihre tolerierbare Ausfallzeit, überschritten oder nach aktuellem Stand voraussichtlich überschritten", "Meldekette je Prozess: läuft wieder, Krisenstab informiert, Verantwortliche informiert", "Überfällige Informationen werden sichtbar, bevor sie vergessen werden", "Die Informationsfrist von 30 Minuten ist eine Annahme der Anwendung; eine Anpassungsmöglichkeit ist vorgesehen"],
    image: "planVsActual",
  },
  {
    id: "incident-timeline", kicker: "Notfall", title: "Ein Vorfall, Schritt für Schritt nachvollziehbar.", wide: true,
    text: "Nach einem Sicherheitsvorfall bleibt selten Energie für Berichte und Klärung. Wird der Ablauf schon während des Vorfalls festgehalten und von der Anwendung unterstützt, bleibt später weniger aus dem Gedächtnis zu rekonstruieren.\n\nDie Zeitlinie sammelt das Material für den Abschlussbericht. Eine passende Berichtsvorlage ist dafür vorgesehen. Jeder Sicherheitsvorfall hat ein nur anhängbares, hashverkettetes Ereignisprotokoll, das als Zeitlinie lesbar ist. Die Anwendung prüft die Kette auf rechnerische Brüche; das Protokoll ersetzt weder einen externen Vertrauensanker noch eine Aufbewahrungsentscheidung des Betreibers. Zu jedem Ereignis stehen Uhrzeit, die Zeit seit Beginn, die handelnde Person mit Rolle und die Gruppe, etwa Feststellung, Eindämmung oder Kommunikation. Eine Hypothese, die sich als falsch erweist, wird nicht überschrieben, sondern durch eine Korrektur ersetzt, und beides bleibt lesbar. Kennzahlen oben auf der Seite zeigen die Zeit von der Erkennung bis zur Lösung und die Anzahl der Korrekturen.\n\nDas Beispiel ist eine gezielte Phishing-Kampagne gegen den Kundenservice: 49 Ereignisse von vier Personen, von der ersten gemeldeten Mail bis zur freigegebenen Nachbesprechung. Eine Hypothese erweist sich als falsch und wird durch eine Korrektur ersetzt. Die Entscheidung über eine Meldung an die Aufsicht wird zunächst zurückgestellt und später mit Begründung getroffen.",
    points: ["Das Material für den Abschlussbericht entsteht während des Vorfalls, nicht erst danach", "Wer hat wann was entschieden, mit Rolle und Zeit seit Beginn", "Korrekturen werden angehängt, nichts wird überschrieben", "Meldeentscheidungen mit Begründung, auch das Zurückstellen", "Einzelschritte „geplant/begonnen“ standardmäßig ausgeblendet, damit die Zeitlinie lesbar bleibt"],
    image: "incidentTimeline", note: "Die Berichtsvorlage für Sicherheitsvorfälle ist noch nicht Teil der Pre-Alpha. Ob ein Bericht vollständig ist, prüfen die Verantwortlichen.",
  },
  {
    id: "effectiveness", kicker: "Überwachung", title: "Erledigt ist nicht wirksam.", wide: true,
    text: "Aus „erledigt“ wird schnell „wirksam“, ohne dass jemand geprüft hat.\n\nMaßnahmen entstehen aus Risiken, Sicherheitsvorfällen, Audit-Feststellungen, Kennzahlen oder neuen Vorgaben. Abgeschlossen ist eine Maßnahme erst, wenn vorab festgelegte Kriterien geprüft sind und ein gültiger Nachweis vorliegt. Bis dahin bleibt der Abschluss gesperrt und sagt, was fehlt. Die Schließung gibt eine zweite Person frei. Im Kleinunternehmen-Modus entfällt nur die personelle Trennung, nicht die Prüfung.\n\nIm Beispiel stammt die Maßnahme aus einer bestätigten Audit-Feststellung und ist in Umsetzung. Die Wirksamkeitsprüfung ist noch offen, mit dem Hinweis „Kriterien festlegen“. Der Abschluss bleibt gesperrt, bis die Wirksamkeitskriterien festgelegt und gespeichert sind.",
    points: ["Messbare Wirksamkeitskriterien, bevor geprüft wird", "Nur akzeptierte, gültige Nachweise schließen ab", "Aus „nicht bestanden“ entsteht die Feststellung automatisch"],
    image: "effectivenessCycle",
  },
];

export const CHAIN = [
  { title: "Prozesse und Informationen", text: "Was die Institution tut und welche Informationen sie dafür braucht" },
  { title: "Komponenten und Dienstleister", text: "Worauf das läuft, mit Abhängigkeiten und Schnittstellen" },
  { title: "Schutzbedarf", text: "Normal oder hoch, je Schutzziel und mit Begründung" },
  { title: "Anforderungen", text: "Aus dem Grundschutz++-Katalog und weiteren Katalogen, je Objekt und mit Herkunft" },
  { title: "Risiken", text: "Bewertet, behandelt, akzeptiert mit Wiedervorlage" },
  { title: "Maßnahmen", text: "Mit Verantwortung, Frist und Meilensteinen" },
  { title: "Nachweise", text: "Geprüft, versioniert und mit Ablaufdatum" },
  { title: "Wirksamkeit", text: "Gegen Kriterien geprüft, nicht nur abgehakt" },
  { title: "Freigabe", text: "Mit vier Augen, Person, Rolle und Zeitpunkt" },
];

export const ROLES = [
  { role: "Informationssicherheit", who: "Informationssicherheitsbeauftragte und ihr Team", question: "Wo steht unser ISMS, und was muss ich als Nächstes anstoßen?", answer: "Die Lage über alle Informationsverbünde nach dem erfassten Stand: offene Nachweise, Fristen und Risiken, veraltete Berichte mit Ursache, Aufgaben bei den Verantwortlichen und Rollen, für die bei Abwesenheit niemand einspringt" },
  { role: "Leitung", who: "Institutionsleitung, Geschäftsführung", question: "Welche Entscheidung braucht jetzt meine Aufmerksamkeit?", answer: "Freigaben, Risikoakzeptanz mit Wiedervorlage und eine Managementbewertung mit vorbelegten Eingaben" },
  { role: "Risikoeigentümer", who: "Wer ein Risiko trägt und über sein Restrisiko entscheidet", question: "Was ist gegen mein Risiko geplant, und was bleibt übrig?", answer: "Eine Seite je Risiko: Ursache, Maßnahme mit Fortschritt und Frist, Restrisiko zur Akzeptanz und der Termin, an dem es erneut geprüft wird" },
  { role: "Fachbereiche", who: "Prozess- und Objektverantwortliche", question: "Was gilt für meinen Prozess, und was ist meine Aufgabe?", answer: "Eigene Aufgaben statt Rundmail, jede Anforderung mit Herkunft und Bezug zum eigenen Verfahren" },
  { role: "Notfallmanagement", who: "Notfallbeauftragte, Krisenstab", question: "Welche Prozesse müssen zuerst wieder laufen, und was brauchen sie dafür?", answer: "BIA mit Wiederanlaufzeiten, Notfallorganisation, Szenarien, Krisenläufe und Übungen auf denselben Abhängigkeiten wie das übrige ISMS" },
  { role: "IT-Betrieb", who: "Betrieb von Systemen, Netzen und Anwendungen", question: "Welche Maßnahmen und Nachweise erwartet man von uns, und bis wann?", answer: "Zugewiesene Maßnahmen mit Frist, Nachweise mit Ablaufdatum und Komponenten mit ihren Abhängigkeiten." },
  { role: "Audit und Revision", who: "Interne Revision, Prüfende", question: "Woraus folgt diese Aussage?", answer: "Die Kette von der Anforderung bis zum Nachweis, Prüfmodus, Prüfpaket als Datei und ein Änderungsprotokoll" },
];

export const FAQ = [
  { q: "Macht mich BlueProceedings ISMS konform oder zertifizierungsbereit?", a: "Nein. BlueProceedings ISMS unterstützt die Vorbereitung: Es hält Anforderungen, Nachweise, Prüfungen und Entscheidungen nachvollziehbar zusammen. Ob eine Institution die Anforderungen erfüllt, beurteilt die prüfende Stelle." },
  { q: "Wo liegen unsere Daten?", a: "Auf Ihrer eigenen Infrastruktur. BlueProceedings ISMS übermittelt im Standardbetrieb keine Produktdaten an BlueProceedings; Zugänge, Netzwerkfreigaben, Datensicherungen und Exporte verantworten Sie als Betreiber. Mehr dazu im Abschnitt „Läuft bei Ihnen“." },
  { q: "Was kostet BlueProceedings ISMS?", a: `${ALPHA_LIZENZ} ${UNTERSTUETZUNG}` },
  { q: "Wann kann ich BlueProceedings ISMS ausprobieren?", a: `Die erste Version ist für Januar 2027 geplant, wenn Grundschutz++ laut BSI zertifizierbar wird. Den letzten Feinschliff machen wir in Teilen öffentlich: Die Beiträge auf LinkedIn zeigen laufend, was fertig wird. Schon seit dem 11.11.2026 läuft die Testphase mit eigenen gehosteten Testinstanzen und Übungsdaten; freie Plätze und die Bewerbung per E-Mail stehen im Abschnitt „Vorher testen“. Die Auswahl erfolgt manuell; eine Bewerbung begründet keinen Anspruch auf Teilnahme, Support oder eine spätere Lizenz.${vorstellungAktiv() ? ` Einen ersten Eindruck gibt es schon vorher: Am ${VORSTELLUNG.datum} um ${VORSTELLUNG.zeit} stellen wir das ISMS-Tool per Videokonferenz vor, wenn genug Interesse besteht. Wer dabei sein will, schreibt am besten eine Nachricht an die LinkedIn-Seite von BlueProceedings oder eine E-Mail an ${SITE.mail}; der Link folgt.` : ""}` },
  { q: "Wir arbeiten noch mit IT-Grundschutz. Passt BlueProceedings ISMS trotzdem?", a: "BlueProceedings ISMS setzt die Methodik Grundschutz++ um und arbeitet mit dem Katalog, den das BSI im OSCAL-Format auf GitHub veröffentlicht. Weitere Kataloge im OSCAL-Format lassen sich zusätzlich importieren. Für den Umstieg gibt es Vorlagen, einen Einrichtungsassistenten, der aus dem tatsächlichen Datenbestand den nächsten Schritt ableitet, und einen Lern-Modus mit eigener Übungsumgebung." },
  { q: "Wir sind ein kleines Team. Ist das nicht zu groß für uns?", a: "Gerade kleine Teams sollen die Arbeit verteilen können: Fachbereiche pflegen ihre Objekte, IT liefert Nachweise, die Leitung entscheidet. Wo es keine zweite Person gibt, lockert der Kleinunternehmen-Modus die personelle Trennung beim Vier-Augen-Prinzip, ohne die fachlichen Prüfungen abzuschalten." },
  { q: "Wie arbeiten wir mit Auditoren zusammen?", a: "Ohne Gastkonten: Sie importieren die Erwartungsliste der prüfenden Stelle, sehen die Lücken und exportieren ein Prüfpaket mit Nachweisen und Prüfsummen. Ergebnisse eines externen Audits lassen sich wieder importieren." },
    { q: "Wer steht hinter BlueProceedings ISMS?", a: "BlueProceedings, ein Einzelunternehmen in Bonn. Mehr dazu steht auf der Seite <a href=\"/ueber/\">Über BlueProceedings ISMS</a>." },
];

export const COMMUNITY_KINDS = [
  {
    id: "blaupausen", kind: "blueprint", name: "Blaupausen", ico: "i-layers", format: "OSCAL-Profil",
    summary: "Anforderungsauswahl für eine Art von Informationsverbund.",
    how: "Eine Blaupause ist eine wiederverwendbare Zusammenstellung von Regeln: Ausschlüsse mit Begründung, zusätzliche Anforderungen und Parameterwerte. Ein Informationsverbund nimmt sie als Ganzes an. Sie ist an Katalogversionen gebunden, und bei einem neuen Katalogstand zeigt BlueProceedings ISMS, was sich ändert. Ausgetauscht wird sie als OSCAL-Profil.",
    shareFor: [
      "Branchentypische Auswahl, etwa für Bürgerportale einer Kommune, Kundenportale von Stadtwerken oder Praxisverwaltungen",
      "Begründete Ausschlüsse, die andere nachvollziehen und übernehmen können",
      "Parameterwerte, die sich bewährt haben, zum Beispiel Prüfintervalle und Fristen",
    ],
    image: ["blueprintOverview", "blueprintRules"], imageLabels: ["Überblick und Umfang", "Ausschlüsse, Parameter, Versionen"],
  },
  {
    id: "informationsverbundvorlagen", kind: "information-domain-template", name: "Informationsverbundvorlagen", ico: "i-file", format: "Vorlagenpaket",
    summary: "Referenz-Sicherheitskonzept für eine Art von Informationsverbund.",
    how: "Die Vorlage legt fest, welche Komponenten und Anforderungen für eine Art von Informationsverbund relevant sind. Sie kopiert keine Komponenten und setzt keinen Umsetzungsstatus. BSI-Vorlagen bleiben schreibgeschützt, eigene Ableitungen sind möglich.",
    shareFor: [
      "Referenz für bekannte Verbünde, zum Beispiel Büro-IT mit Arbeitsplätzen und Fileserver, Abrechnung oder Kundenportal",
      "Lokale Ableitung einer BSI-Vorlage, die zu einer Branche passt",
      "Vorlagen für kleine Institutionen, die mit wenigen Komponenten auskommen",
    ],
    image: "informationDomainTemplates",
  },
  {
    id: "komponentensatzvorlagen", kind: "component-set-template", name: "Komponentensatz-Vorlagen", ico: "i-stack", format: "Vorlagenpaket",
    summary: "Ein bewährter Stack aus mehreren Komponenten.",
    how: "Ein Komponentensatz ist ein Schnappschuss mehrerer Komponenten, etwa eine Virtualisierungsumgebung mit Hosts, Verwaltung, Speicher und Sicherung oder ein Internetportal mit zentraler Anmeldung, WAF und Datenbank. Anwenden erzeugt neue, unabhängige Komponenten. Freigegebene Vorlagen können neuen Anforderungszeilen einen nachvollziehbaren Startstatus mitgeben.",
    shareFor: [
      "Virtualisierungsumgebung im eigenen Rechenzentrum",
      "Standard-Stack für Portale mit externem Zugriff",
      "Fachverfahren mit Datenbank, Dateiablage und Sicherung",
    ],
    image: "componentSetTemplate",
  },
  {
    id: "komponentenvorlagen", kind: "component-template", name: "Komponentenvorlagen", ico: "i-box", format: "Vorlagenpaket",
    summary: "Eine wiederverwendbare Komponente mit Vorbelegungen.",
    how: "Der typische Fall ist die virtuelle Maschine im eigenen Virtualisierungscluster: Eine Komponentenvorlage enthält Beschreibung, Kategorie, Abhängigkeiten, Betriebsmodell und Statusvorbelegungen. Name und Standort werden beim Anlegen bewusst neu festgelegt. Dienstleister erscheinen nur als Archetyp, nie mit Namen.",
    shareFor: [
      "Virtuelle Maschine mit Linux oder Windows Server, gehärtet, gesichert und überwacht",
      "Firewall-Cluster, Mail-Gateway, Identitätsdienst",
      "Typische Cloud-Dienste mit klarer Aufteilung der Verantwortung",
    ],
    image: "componentTemplates",
  },
  {
    id: "berichtsvorlagen", kind: "report-template", name: "Berichtsvorlagen", ico: "i-report", format: "Dokument",
    summary: "Gliederungen und Textbausteine für wiederkehrende Berichte.",
    how: "BlueProceedings ISMS erzeugt Gesamtbericht, Sicherheitskonzept, Prüfpaket und OSCAL-Exporte aus den Daten. Eine Berichtsvorlage legt zusätzlich fest, welche Abschnitte ein Auditbericht enthält, etwa Prüfumfang, Nachweise, Feststellungen, Risiken oder Kennzahlen. Die Vorlage selbst lässt sich als Datei weitergeben und in einer anderen Institution einlesen.\n\nIm Beispiel wird auf der Karte der Vorlage ein Audit gewählt und „Bericht als PDF“ gedrückt. BlueProceedings ISMS setzt die gewählten Abschnitte aus den aktuellen Daten zusammen, und das PDF trägt den Namen der Institution. Die beiden weiteren Bilder zeigen, wie solche Berichte aussehen können.",
    shareFor: [
      "Managementbewertung auf wenigen Seiten",
      "Quartalsbericht zur Sicherheitslage für die Leitung",
      "Gliederung für das interne Audit",
    ],
    image: ["reportTemplateCards", "reportTemplates", "reportLeadership"], imageLabels: ["Vorlagen", "Beispiel: Kurzbericht", "Beispiel: Bericht für die Leitung"],
  },
  {
    id: "erfahrungen", kind: "experience", name: "Erfahrungen", ico: "i-chat", format: "Diskussion",
    summary: "Was funktioniert hat und was nicht.",
    how: "Erfahrungen gehören in die Diskussionen: Umstellung auf Grundschutz++, Schutzbedarf mit Fachbereichen erheben, vier Augen im kleinen Team. Fragen zur Methodik und Wünsche für Vorlagen haben eigene Kategorien.",
    shareFor: [
      "Womit Sie bei der Umstellung auf Grundschutz++ angefangen haben",
      "Wie Sie Fachbereiche zur Pflege ihrer Objekte gebracht haben",
      "Vier Augen ohne zweite Sicherheitsrolle",
      "Wie Sie Kontext, interessierte Parteien und Compliance-Verpflichtungen knapp und doch nachvollziehbar halten (BSI-Standard 300-1, Kapitel 2.1 bis 2.4)",
      "Wie Sie Zusicherungen von Dienstleistern und Subdienstleistern im Blick behalten",
    ],
  },
];

export const SUBMISSION_STEPS = [
  { title: "Lokal freigeben", text: "Nur eine mit vier Augen freigegebene Version einer Vorlage kann eingereicht werden." },
  { title: "Redaktion prüfen", text: "Der Assistent sucht muster- und regelbasiert in Freitexten nach möglichen Namen, Kontaktdaten, IP-Adressen, Hostnamen und Geheimnissen. Jede Fundstelle braucht eine Entscheidung. Nicht erkannte Angaben bleiben möglich; Sie kontrollieren die vollständige Datei vor der Weitergabe." },
  { title: "Paket erzeugen", text: "Mit Lizenz, Rechteerklärung und vier Bestätigungen entsteht ein Einreichungspaket samt maschinenlesbarem Prüfbericht." },
  { title: "Moderation", text: "Die Einreichung läuft als Pull Request im Community-Repository auf GitHub. Die Moderation prüft Einreichungen nach veröffentlichten formalen, technischen und plausibilitätsbezogenen Kriterien. Dazu gehören die Vollständigkeit der Erklärungen, erkennbare personenbezogene oder institutionelle Angaben und technisch auffällige Inhalte. Die Prüfung ersetzt keine rechtliche Beratung, Herkunftsgarantie oder vollständige Sicherheitsprüfung." },
  { title: "Signiert veröffentlichen", text: "Angenommene Pakete werden nach dem veröffentlichten Signaturverfahren signiert. Die Signatur bestätigt die Herkunft aus dem Community-Repository und die Unverändertheit seit der Signierung, nicht die fachliche Eignung oder Fehlerfreiheit. Beim Import entsteht immer ein lokaler Entwurf, den Sie selbst prüfen und freigeben." },
];

export const LIABILITY = "Auch eine sorgfältige Moderation kann Fehler und schädliche Inhalte nicht ausschließen. Jede Vorlage ist eine lesbare Textdatei, die Sie vor dem Import vollständig ansehen können. Der Import erzeugt nur einen lokalen Entwurf, den Sie selbst prüfen und freigeben. Für den Inhalt einer Einreichung ist verantwortlich, wer sie einreicht; ob eine Vorlage zur eigenen Institution passt, entscheidet, wer sie importiert. BlueProceedings stellt die Vorlagen unentgeltlich und ohne Gewähr bereit.";

export const SUBMISSION_PRIVACY = [
  { title: "Öffentlich über GitHub", text: "Einreichungen laufen als Pull Request. Dafür brauchen Sie ein GitHub-Konto; Benutzername, Zeitpunkt und Beitrag sind öffentlich sichtbar. Für Ihr Konto ist GitHub verantwortlich." },
  { title: "Nennung nach Ihrer Wahl", text: "CC BY-SA 4.0 sieht eine Nennung vor. Sie entscheiden, ob Ihr Name, ein Pseudonym oder nur Ihr GitHub-Benutzername erscheint, und können die Nennung später entfernen lassen." },
  { title: "Keine Daten Dritter", text: "Vorlagen enthalten keine Namen, Kontaktdaten oder Angaben, die auf Personen oder Ihre Institution schließen lassen. Wer für eine Institution einreicht, klärt vorher, ob die Vorlage geteilt werden darf." },
  { title: "Rücknahme mit Grenzen", text: "Auf Wunsch nehmen wir einen Beitrag aus dem aktuellen Stand. Die Lizenz lässt sich nicht widerrufen, und die Versionsgeschichte sowie bereits erstellte Kopien bleiben bestehen. Prüfen Sie deshalb vor dem Einreichen, was Sie teilen." },
];

export const DISCUSSION_CATEGORIES = ["Ankündigungen", "Erfahrungen", "Fragen zur Methodik", "Ideen und Wünsche", "Vorlagen-Wünsche"];

export const INDEPENDENCE = "BlueProceedings ISMS ist ein unabhängiges Projekt und macht keine Aussage über Zertifizierung oder Konformität. Es unterstützt die Vorbereitung.";
