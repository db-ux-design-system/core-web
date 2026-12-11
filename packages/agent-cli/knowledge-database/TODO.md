# Knowledge-Database — Offene Punkte

> Diese Datei führt ausschließlich **offene** Punkte. Erledigtes wird hier **entfernt**, nicht als „erledigt" vermerkt, abgehakt oder als „nicht mehr enthalten" aufgezählt — der Nachweis steht im Commit und im geänderten Artefakt. Wird ein Teil eines Punkts erledigt, wird nur dieser Teil gestrichen; der Rest beschreibt allein das Offene.

## Components

### 1. `code.json` für alle Komponenten ausrollen

Aktuell nur als Prototyp bei Button vorhanden. Muss von Dev für alle Komponenten angelegt werden. Format-Vorschlag und Generierungskonzept siehe `components/button/code.json`.

### 2. Button: Regel zur Varianten-Hierarchie in Button-Gruppen

Explizite Regel für die Kombination `filled` + `ghost` als primär + sekundär ergänzen? Steckt bisher implizit in Regel 2 von `components/button/guidelines.md`.

### 3. Link: Regel 4 verifizieren

Icon-Konvention und `target="_blank"`-Verhalten für externe Links konkretisieren (`components/link/guidelines.md`, Regel 4).

### 4. Section: Regel zu den `width`-Optionen

Einsatzkriterien für `full`, `large`, `medium` und `small` ergänzen? Alternativ eher im Layout-Kontext abhandeln statt an der Komponente. Hängt mit den `width`-Kriterien von Control Panel Desktop und Footer zusammen (siehe „Control Panel Desktop: Kriterien für `width` bei Top" und „Footer: Kriterien für `width`").

### 5. Guidelines für die noch offenen Komponenten ausarbeiten

Diese Komponenten haben eine leere `guidelines.md` und sind in ihrer `meta.json` mit `guidelines: "pending"` markiert. Regeln und Beschreibung müssen mit Design und Dev festgelegt werden:

- `custom-button`

Nach der Ausarbeitung entfällt das Feld `guidelines` in der jeweiligen `meta.json`.

### 6. Footer: Dev-Handoff

Betrifft `components/footer`, `components/footer/footer-content` und `components/footer/footer-meta`. Die Figma-Daten sind aus dem Main-File erfasst; Desktop und Mobile sind dort getrennte Komponenten, Footer Content und Footer Meta haben je eine zusätzliche Mobile-Komponente.

- **`code` und `description` in allen drei `properties.json` füllen.** Die `model.ts` existiert auf `main`: `DBFooter` erbt `width` über `ContainerWidthProps`, `DBFooterMeta` hat `copyright` mit JSDoc, `DBFooterContent` hat keine eigenen Properties. Beim Abgleich klären, wie `showFooterContent`, `showFooterMeta`, `showCopyright` und `showChildren` im Code abgebildet sind, und ob der Default von `copyright` (in Figma `© Deutsche Bahn AG`, im Code ohne Default, das Symbol wird vorangestellt) als Abweichung in `inconsistencies.md` gehört.

### 7. Footer: Kriterien für `width`

Ausgeklammert, bis die Section-Breiten überarbeitet sind. `components/footer/properties.json` führt `🔀 Width` mit `(Def) Full`, `Large 1440`, `Medium 1024` und `Small 768`. Ein Auswahlkriterium für die vier Werte fehlt in `guidelines.md` bewusst, weil es voraussichtlich an derselben Section-Breite hängt wie bei Control Panel Desktop Top. Nach der Section-Überarbeitung gemeinsam mit Section und Control Panel Desktop klären, damit die Kriterien konsistent formuliert werden.

### 8. Control Panel Desktop: Kriterien für `width` bei Top

`components/control-panel/control-panel-desktop/properties.json` führt `🔀 Width` am Top-Set mit `(Def) Full`, `Small`, `Medium` und `Large`. Zu den vier Werten gibt es in keiner Shell- oder Control-Panel-Guideline ein Auswahlkriterium.

Mit Dev zu klären, was die Werte bewirken und wann welcher zu wählen ist. Danach entscheiden, ob daraus eine Regel wird oder eine Zusatzinformation. Vergleichbare Lage wie bei Section (siehe „Section: Regel zu den `width`-Optionen").

Das Auswahlkriterium ist die Breite der Section im Inhaltsbereich: das Control Panel Top wird passend dazu gewählt, damit Navigation und Inhalt auf derselben Kante liegen. Sobald die Zuordnung der vier Werte zu den Section-Breiten geklärt ist, wird daraus eine Regel mit Do und Dont — der Fehlerfall ist gut zeigbar, nämlich ein Control Panel, dessen Kante gegen die Section versetzt ist.

### 9. Shell und Control Panel: offene Punkte aus dem Property-Review

Drei Punkte aus dem Property-Review hängen an Dev:

- `secondLine` bei Control Panel Brand hat in der `model.ts` keinen JSDoc und bleibt deshalb ohne `description`, siehe README-Abschnitt „`description` nur bei vorhandener Code-Property". Sobald der JSDoc existiert, den Wortlaut übernehmen.
- Der `📦 Logo`-Slot existiert in Figma nur im Set `Logozusatz`, im Code gibt es keinen `logo`-Slot. Die Abweichung ist gewollt und in `inconsistencies.md` vermerkt. Offen ist, wie das Logo im Code gesetzt wird — Dev muss das dokumentieren, danach gehört die Antwort als Note an die Property.
- Shell Sub Navigation ist noch offen: welche Properties die Komponente überhaupt führt, ist unklar. In Figma tragen die Sets `Desktop - Top` und `Mobile` keine Properties, nur `Desktop - Left` hat `🔀 Variant` und `🔀 Expanded`, im Code hat `DBShellSubNavigation` kein `variant`. Beim Bearbeiten klären, ob `variant` in Figma oder im Code entfällt, und die `properties.json` entsprechend füllen.

### 10. Shell Content: unquantifiziertes Mengenwort in Regel 3

Regel 3 von `components/shell/shell-content/guidelines.md` steuert eine Mengenentscheidung über ein Wort statt über einen Wert (kompakt, überfüllen, zu große, unbrauchbare). Damit ist die Grenze unbestimmt und beim Generieren der `documentation.json` müsste für das `dont` eine Zahl erfunden werden. Beim Bearbeiten der Datei entscheiden, ob ein Wert festgelegt wird oder ob ein anderes Kriterium die Menge ersetzt.

### 11. Loading Indicator: Dev-Handoff

- **`description` beim Dev-Handoff füllen.** Nur ein Teil der Properties trägt einen JSDoc in der `model.ts`, die übrigen bleiben ohne `description`, siehe README-Abschnitt „`description` nur bei vorhandener Code-Property". Sobald die JSDocs existieren, den Wortlaut übernehmen.

### 12. Pagination: Properties gegen `main` prüfen

Betrifft `components/pagination` und `components/pagination/pagination-item`, angelegt aus dem Figma Feature Branch `feat--pagination-beta` (fileKey `FCa6P77h0VdXbs3bY9a4UD`, Branch von core-components `mlJ6R0GkfR15a93KSlqXtB`) und dem Umsetzungsstand aus dem Core-Web-Pull-Request #7939 zur Beta-Komponente.

- **Verbleib des vormaligen Helper-Sets prüfen.** Ob `🛟 Pagination Truncation Item - Small` endgültig verschwunden ist, ist offen: es hatte nach dem Zusammenlegen keinen Parent mehr und lag auf keiner Seite, wurde von der Plugin-API aber nicht als entfernt gemeldet. Auf der Seite `Pagination (Beta)` im Main-File liegt es nicht; ohne Node ID lässt sich ein seitenloser Rest nicht ausschließen.
- **Property-Namen und Defaults gegen `main` prüfen.** Die `properties.json` beider Ordner ist aus der `model.ts` und den `useDefaultProps` des Feature-Branch gefüllt. Der Pull Request ist gemergt; Namen und Defaults gegen den Stand auf `main` abgleichen.

### 13. Breadcrumb: Properties und Doku nach dem Merge prüfen

Betrifft `components/breadcrumb`, `components/breadcrumb/breadcrumb-item` und `components/breadcrumb/breadcrumb-popover-item`, angelegt aus dem Figma Feature Branch `feat--breadcrumb-beta` (fileKey `zFGhOx7Lt6gkJsvQXO3ZNe`, Branch von core-components `mlJ6R0GkfR15a93KSlqXtB`) und dem Umsetzungsstand aus dem Pull Request #8191 (Branch `feat-breadcrumb`).

- **Property-Namen und Defaults gegen `main` prüfen.** Die `properties.json` der drei Ordner ist aus der `model.ts`, den `useDefaultProps` und den Templates des Feature-Branch gefüllt. Der Pull Request ist gemergt; Namen und Defaults gegen den Stand auf `main` abgleichen. Offen ist dabei auch, ob `separator` eine Property der Breadcrumb bleibt, während Figma ihn je Item tauscht.
- **Mobile-Reduktion gegen das SCSS prüfen.** Die Zusatzinformation, dass sich die Breadcrumb auf Mobile auf die aktuelle Seite und die Ebene darüber reduziert, stammt aus dem Figma-Doku-Text und ist nicht gegen `breadcrumb.scss` verifiziert.
- **Tippfehler in der Doku-Seite melden.** Die Guideline-Seite im Doku-File `o2INCfqNJAbAIvNuHwgxsg` heißt „Consistent seperator" statt „separator" (Nodes `4017-40` und `4017-41`).

### 14. Paragraph und Text Group: Properties und Doku nach dem Merge prüfen

Betrifft `components/paragraph` und `components/text-group`, angelegt aus dem Figma Feature Branch `feat--paragraph---text-group-beta` (fileKey `Pa2VnEqbnbkTmDEC8i6Gz1`, Branch von core-components `mlJ6R0GkfR15a93KSlqXtB`) und dem Umsetzungsstand aus dem Pull Request #8328 (Branch `feat-text-components`).

- **Property-Namen und Defaults gegen `main` prüfen.** Beide `properties.json` sind aus der `model.ts`, den `useDefaultProps` und den Templates des Feature-Branch gefüllt. Der Pull Request ist gemergt; Namen und Defaults gegen den Stand auf `main` abgleichen.
- **Doku-Guideline „Text Group vs Paragraph" umbenennen.** Der Guideline-Titel und der Einleitungstext im Doku-File `osMRGfMob0Zg1Oib7E7bob` stellen Text Group gegen Paragraph. Die Entscheidung läuft aber zwischen Text Group und einem Container oder Stack mit festem Gap: aus der Zeilenhöhe abgeleiteter Abstand gegen festes `spacing`-Token. Titel und Einleitungstext in Figma auf diese Achse umstellen, so wie sie in `guidelines.md` und `documentation.json` steht.
- **`fontWeight` in Figma entscheiden.** Die Code-Property führt `black` und `regular`, Figma kennt bisher nur den Default `regular`. Ob die Komponente den Wert `black` bekommt, ist noch offen. Bis dahin wird die Inline-Auszeichnung in Fett oder Kursiv im Design direkt am Text eingestellt.

### 15. Dialog: offene Klärungen am Code

Betrifft `components/dialog`, `components/dialog/dialog-header` und `components/dialog/dialog-footer`.

- **Property-Namen und Defaults gegen den Code auf `main` prüfen.** Die drei `properties.json` sind ursprünglich aus der `model.ts`, den `useDefaultProps` und dem SCSS des Figma Feature Branch gefüllt. Ein Abgleich gegen den gemergten Code-Stand hat noch nicht stattgefunden.
- **Umstellung des Titels von `<h2>` auf `<p>` nachziehen.** `DBDialogHeader` und `DBDrawerHeader` geben `text` auf `origin/main` weiterhin als `<h2>` aus. Dev stellt auf `<p>` mit Bodytext im Bold-Schnitt als Default um; die Änderung ist noch nicht auf `main` angekommen. Danach prüfen: die Zusatzinformation zum Bold-Schnitt in `dialog-header/guidelines.md` und `drawer-header/guidelines.md`, ob der zugängliche Name weiter über die Verknüpfung des Titels entsteht, und ob die Größennormalisierung der Heading-Ebenen in `%dialog-header-content-shared` ihren Zweck nur verschiebt (Children-Fall) statt zu entfallen.
- **Backdrop-Klick.** Der Klick außerhalb schließt bei vorhandenem Backdrop immer (`closedby="any"`), eine Property dafür gibt es nicht. Absichern lässt sich das nur über `onCancel` mit `preventDefault()`. Entscheiden, ob das eine Property braucht; bis dahin gehört der Hinweis in die `docs/*.md` der Komponente und nicht in die Guidelines.

### 16. Drawer: Platzierung und Custom-Größe mit Dev klären

Betrifft `components/drawer`. Die Punkte stammen aus dem Abgleich der veröffentlichten Doku-Seite mit dem Code auf `main`. Bis zur Klärung bleibt die Platzierungs-Regel unverändert.

- **Platzierung gegen `position` und `variant` klären.** Regel 3 verlangt, dass der Drawer immer die gesamte Seite überlagert und nicht auf einen Seitenbereich beschränkt wird. Der Code bietet genau das aber an: `position` mit dem Wert `absolute` rendert über `show()` statt `showModal()`, setzt `position: absolute` und das Elternelement auf `position: relative`, und `variant` mit dem Wert `inside` ist laut `isNotModal()` ebenfalls nicht-modal. Beide Properties haben in `properties.json` kein Figma-Pendant (`design: null`). Entweder gilt die Regel nur für den modalen Default und die beiden Varianten werden dokumentiert, oder sie sind aus Design-Sicht nicht vorgesehen.
- **Fehlende Regel zum Fokus-Trap entscheiden.** In allen nicht-modalen Konfigurationen (`position` `absolute`, `variant` `inside`, `backdrop` `none`) gibt es keinen Fokus-Trap, und Escape erreicht den Drawer nur, wenn der Fokus darin liegt. Der Dialog hat dafür eine eigene Regel, der Drawer bisher keine. Hängt an der Entscheidung zur Platzierung.
- **`custom` als Größe klären.** Die veröffentlichte Doku-Seite nennt `Custom` zweimal im Abschnitt zur Größe, im Code gibt es den Wert nicht: `DrawerContainerSizeList` führt `small`, `medium`, `large` und `full`. In Figma existiert `Custom`, in `properties.json` ist er korrekt als design-only Wert erfasst. Den Weg im Code gibt es trotzdem, nur über die CSS Custom Property `--db-drawer-max-width`, die bisher ausschließlich in den `docs/*.md` der Komponente steht. Entweder wird `custom` zur Code-Property, oder die Guideline nennt den Override-Weg, oder `Custom` entfällt in Figma und in der Doku-Seite.

### 17. Accordion: Properties und Visuals nach dem Merge

Betrifft `components/accordion`, `components/accordion/accordion-item` und die neue Subkomponente `components/accordion/accordion-item-header`, angelegt aus dem Figma Feature Branch `EandC0xEbrJgJyrH5nwRx2` (Branch von core-components `mlJ6R0GkfR15a93KSlqXtB`) und dem Umsetzungsstand aus dem Pull Request #8922 (Branch `feat-accordion-stable`).

- **Property-Namen und Defaults gegen `main` prüfen.** Die drei `properties.json` sind aus der `model.ts` und den Templates des Feature-Branch gefüllt. Der Pull Request ist gemergt; Namen und Defaults gegen den Stand auf `main` abgleichen.
- **Library-Update der Visuals nach dem Merge.** Alle Visuals im Doku-File `LMNsFNqNZRD6Ey1D1paqCV` verwenden die Instanzen aus dem Komponenten-Branch `EandC0xEbrJgJyrH5nwRx2`, nicht die publizierten Komponenten. Nach Merge und Publish der Komponenten die Library im Doku-File aktualisieren und die Visuals stichprobenartig prüfen.

### 18. `related[]` bei Shell, Control Panel und Footer gegen die neue Konvention prüfen

Betrifft `components/shell`, `components/control-panel` und `components/footer`. Die Verweise auf Eltern, Kinder oder Geschwister derselben Elternkomponente sind noch nicht gegen die Konvention „`related[]` nennt bevorzugt fremde Komponenten" (README) geprüft. Pro Fall entscheiden: entfernen (reine Nachbarschaft ohne eigenen Wert) oder als begründete Ausnahme behalten (echte Verwendungsbeziehung, die über die Nähe im Baum hinausgeht).

Eltern-Kind (eine Ebene versetzt):

- `control-panel-navigation` → `control-panel-navigation-item`

Geschwister:

- `shell-desktop` → `shell-sub-navigation`
- `shell-mobile` → `shell-desktop`, `shell-sub-navigation`
- `shell-sub-navigation` → `shell-desktop`
- `control-panel-actions` → `control-panel-brand`, `control-panel-flat-icon`
- `control-panel-brand` → `control-panel-actions`
- `control-panel-desktop` → `control-panel-mobile`, `control-panel-navigation`
- `control-panel-flat-icon` → `control-panel-navigation`
- `control-panel-meta` → `control-panel-navigation`, `control-panel-actions`
- `control-panel-mobile` → `control-panel-desktop`, `control-panel-navigation`
- `footer-content` → `footer-meta`

Kind einer Geschwisterkomponente:

- `control-panel-flat-icon` → `control-panel-navigation-item`

Elternkomponente auf ihre Subkomponente:

- `footer` → `footer-content`, `footer-meta`

### 19. Heading: Properties gegen Code und Figma abgleichen

Betrifft `components/heading`. Die `figma.json` ist aus dem Main-File erfasst, die `properties.json` auf Figma-Seite nachgezogen (`✏️ Text`, `📦 Start Slot`, `📦 End Slot`, `👁️ Show Start Slot`, `👁️ Show End Slot`, Font Weight `Wide ExtraBlack`).

- **`code` und `description` füllen.** Die `model.ts` existiert auf `main`, alle Properties stehen bisher mit `code: null`.
- **`fontWeight` zwischen Design und Code klären.** Figma führt `(Def) Black`, `Light`, `Regular` und `Wide ExtraBlack` (nur bei `h1`), `HeadingFontWeightList` im Code nur `black` und `light`. `Wide ExtraBlack` hat im Code keine Entsprechung, für `Regular` ist offen, ob es über die `p-*`-Größen von `visualSize` entsteht. Danach entscheiden, ob `inconsistencies.md` einen Eintrag bekommt.
- **Zusatzinformation zu `fontWeight` in `guidelines.md` prüfen.** Sie nennt Black, Light und Regular, aber nicht `Wide ExtraBlack`. Die Änderung betrifft die `documentation.json` und wird deshalb erst nach der Klärung oben vorgenommen.

## Foundations

### 20. Auswahlkriterien innerhalb der Skalen ergänzen

Für `border-radius` und `container` ist geregelt, dass ausschließlich Tokens verwendet werden, und bei `border-radius` zusätzlich, dass `full` der Pill-/Kreisfall ist. Offen bleibt, welche Stufe der Skala wann zu wählen ist — das ist eine Design-Entscheidung.

Als Anhaltspunkt, wie Core die Stufen aktuell belegt:

- `border-radius` — `2xs` bei Checkbox, `xs` bei Tag, List Item, Tooltip und Fokusringen, `sm` bei Accordion, Tab, Navigation, Drawer und Card. `3xs` und `md`–`3xl` sind unbelegt.
- `container` — `xs` bei Popover, Tooltip und Navigation-Submenu, `xs`/`lg`/`3xl` als Drawer-Größen. Der Rest ist unbelegt.

## Icons

### 21. Anleitung zur lokalen Einbindung ergänzen

Von Dev: Wie werden Icons lokal eingebunden/installiert (inner source, Font-Setup)?

## Tooling

### 22. `lint:codespell` für die deutschsprachige Wissensbasis klären

Von Dev zu entscheiden, sobald klar ist, wo die Wissensbasis dauerhaft liegt.

Die cspell-Konfiguration (`.config/cspell.config.ts`) bindet kein deutsches Wörterbuch ein und schließt `packages/agent-cli/` nicht aus. Rechtschreibprüfung ist für die Quelldateien damit faktisch nicht vorhanden — allein `components/badge/guidelines.md` und `foundations/colors/guidelines.md` erzeugen 128 Meldungen.

Zwei Optionen:

- deutsches Wörterbuch in die cspell-Konfiguration aufnehmen und die Quelldateien mitprüfen
- das Verzeichnis in `ignorePaths` aufnehmen und die Prüfung auf die generierten Endtexte verlagern

## Generierung und Doku-Konventionen

### 23. Property-Werte in Guidelines konsequent in Backticks setzen

Die Konvention steht bereits in `writing-conventions.md` („Property-Werte werden mit ihrem kanonischen Namen in Backticks referenziert"), ist aber in den Guidelines von Shell und Control Panel noch nicht durchgesetzt: dort stehen Variantenwerte wie `Popover`, `Tree`, `Drill Down`, `Flat Icon`, `Fixed`, `Auto`, `Top`, `Left`, `Logozusatz` noch als Fließtextwörter ohne Backticks. Betroffene Dateien: `shell-desktop`, `shell-mobile`, `shell-sub-navigation`, `control-panel` und dessen Sub-Components (`control-panel-flat-icon`, `-brand`, `-desktop`, `-mobile`, `-actions`, `-navigation`, `control-panel-navigation-item`).

Pro Vorkommen entscheiden, nicht pauschal ersetzen: Nur echte Property-Werte bekommen Backticks. Komponentennamen (z. B. Popover als Komponente), Markdown-Links und reine Richtungsangaben bleiben unquotiert. Variantenwerte und Component-Set-Namen werden mit Leerzeichen geschrieben (`Drill Down`, `Flat Icon`).

### 24. `documentation.json` für alle Stable- und Beta-Komponenten erstellen

Muss für alle Komponenten mit Status `stable` oder `beta` aus der jeweiligen `guidelines.md` generiert werden. Noch ohne `documentation.json` sind:

- `stable`: `badge`, `checkbox`, `infotext`, `input`, `link`, `notification`, `radio`, `select`, `stack`, `switch`, `textarea`
- `beta`: `backdrop`, `card`, `custom-button`, `custom-select` mit `custom-select-dropdown`, `custom-select-form-field`, `custom-select-list` und `custom-select-list-item`, `divider`, `popover`, `section`, `tabs` mit `tab-item`, `tab-list` und `tab-panel`, `tag`, `tooltip`

Voraussetzung: `guidelines.md` ist ausgearbeitet (nicht `pending`). Vorgehen siehe README-Abschnitt „Generierung der documentation.json".

Ausgenommen sind Komponenten mit `deprecation: "deprecated"` in der `meta.json` (`header`, `navigation`/`navigation-item`, `brand`, `page`) — sie bekommen trotz Status `stable`/`beta` keine `documentation.json` mehr.

### 25. Nachgelagerte Artefakte aus der Wissensbasis erzeugen

Welche Artefakte sich zukünftig aus der Wissensbasis generieren lassen, anstatt parallel gepflegt zu werden — z.B. Storybook-Dokumentation (Props-Tabellen, Controls, Beschreibungen) oder Teile der Plattform-Dokumentation. Voraussetzung: Props, Slots, Events und Guidelines vollständig in der Wissensbasis.

### 26. Konzept für Accessibility-Hinweise

Barrierefreiheits-Anforderungen lassen sich oft nicht als Do-Dont-Paar im Layout zeigen, weil sie an Werten hängen, die im Screenshot nicht sichtbar sind. Für solche Hinweise gibt es bisher weder auf der Platform noch in der KDB einen Ort. Das Konzept muss klären, wo sie stehen und wie sie ohne Visual funktionieren, und zwar auf zwei Ebenen: komponentenspezifische Hinweise und übergreifende Hinweise, die für mehrere oder alle Komponenten gelten. Offen ist dabei auch, ob die übergreifenden Hinweise in der KDB liegen.

Der Prozess „Beta zu Stable“ im Repo `core-team` verlangt in Schritt 2.2 Accessibility-Hinweise in der Doku und verweist für den Ort auf dieses Konzept.

Bis dahin bleibt eine Anforderung dieser Art aus den Guidelines heraus. Betroffen ist bei `control-panel-navigation-item` die Regel, für jedes Flat Icon Navigation Item einen beschreibenden Text anzugeben: er dient zugleich als zugängliches Label, und bei ausgeblendetem Label identifiziert der Tooltip den Eintrag als Einziges. Ein Dont-Visual dazu ist in Figma nicht darstellbar, weil der Tooltip bei Hover immer eingeblendet wird — zeigen ließe sich nur das Property-Panel, und das ist Werkzeugwissen und für Entwickler:innen ohne Entsprechung.

Bei `loading-indicator` sind es zwei Anforderungen. Erstens `label` auch bei `showLabel` mit dem Wert `false` zu setzen: es ist der zugängliche Name des Vorgangs und wird von Screenreadern ausgegeben. Ein Dont-Visual dazu ist nicht darstellbar, weil ein Indikator ohne sichtbares Label genauso aussieht wie die zulässige Nutzung, der Verstoß liegt allein im fehlenden Textwert. Zweitens das Verhalten bei `prefers-reduced-motion`, das noch mit Dev zu klären ist und ebenfalls kein Visual trägt.

Beim `accordion` liegt der Inhalt schon vor, nur nicht als Regel: Die `## Zusätzliche Informationen` von `accordion`, `accordion-item` und `accordion-item-header` beschreiben das native `details`-Element, die Suche auf der Seite und den Gruppennamen über `aria-label` oder `aria-labelledby`. In die `documentation.json` gelangen diese Aussagen nicht, weil dort nur Regeln und Examples abgebildet werden. Ein Entwurf als eigener Abschnitt „Accessibility“ auf der Doku-Seite stand im Platform-Pull-Request db-ux-design-system.github.io#997. Übernommen wird stattdessen #1005, der diesen Abschnitt nicht enthält. Bisher hat keine Komponentenseite einen solchen Abschnitt.

Mit dem Konzept zugleich entscheiden, ob der Abschnitt „Development“ der Doku-Seite über die Storybook-Verweise hinaus Prosa und ein Codebeispiel tragen soll, wie es #997 für `DBAccordionItemHeader` und `chevronPosition` vorgesehen hatte. Bisher zeigt keine Komponentenseite dort mehr als `ComponentCode`. Deprecations gehören nicht in diesen Abschnitt, sondern in Release Notes und Migration Guide.

Bei der Umsetzung des Konzepts diese Regeln als erste Einträge übernehmen und prüfen, welche weiteren Komponenten Anforderungen tragen, die aus demselben Grund bisher fehlen.

### 27. Figma-Learn-Einträge und Verweise darauf

Manche Aussagen sind Werkzeugwissen für Figma und gehören nicht in die Komponenten-Doku, sondern nach Figma Learn. Die Komponentenseite verweist dann darauf, statt den Inhalt zu wiederholen.

- **`multiline` des Loading Indicators.** `🔀 Multiline` liegt an den beiden Circular-Sets und stellt das Umbruchverhalten längerer Labels ein. Die Property existiert nur in Figma, im Code bricht das Label über das Layout um. Wann sie zu setzen ist, gehört deshalb nach Figma Learn und nicht in die Komponenten-Doku.

Beim Anlegen der Learn-Einträge prüfen, welche weiteren Aussagen aus den Guidelines dorthin gehören, statt in `## Zusätzliche Informationen` zu stehen.

### 28. Regelformulierung über alle Komponenten hinweg vereinheitlichen

Die Regeln sind im Bestand in drei Stilen geschrieben. `writing-conventions.md` gibt unter „Formulierung in `## Regeln`" den eigenen Satz für Begründungen vor; ein Teil der Dateien folgt dem nicht.

- **Begründung als eigener Satz** (konventionskonform): `loading-indicator`, `pagination`.
- **Begründung mit Komma am selben Satz**: `shell-desktop`, `footer`, `control-panel-navigation-item`.
- **Ohne Begründung, teils verblose Telegramme nach `**sollte**`**: `button`, `link`, `badge`, `checkbox`, `infotext`, `notification`, `section`. Diese Dateien formulieren überwiegend Auswahlkriterien statt Verbote, wo das Kriterium den Inhalt trägt und kein Warum nötig ist.

Beim Durchgehen entscheiden, ob der eigene Satz die Zielform bleibt oder die Komma-Variante, und die abweichenden Dateien darauf umstellen. Fällt die Entscheidung gegen die Konvention, wird zuerst `writing-conventions.md` geändert.

**Aus diesem Punkt dürfen sich keine inhaltlichen Änderungen ergeben, die die Texte der `documentation.json` betreffen.** Zulässig sind Satzbau, Zeichensetzung und die Konstruktion nach dem `**sollte**`-Marker. Nicht zulässig sind das Ergänzen oder Streichen von Begründungen, das Zusammenlegen oder Teilen von Regeln und geänderte Schwellwerte, weil daraus andere Do-, Dont- und Caution-Texte entstehen.

Die fehlenden Begründungen der älteren Dateien sind deshalb kein Teil dieses Punkts. Sie werden erst entschieden, wenn für die jeweilige Komponente die `documentation.json` erzeugt wird, siehe Punkt 24.

## Platform-Repo

### 29. Tonalitätsregeln aus `_platform-steering/` zurückspielen

Der Ordner [`_platform-steering/`](_platform-steering/README.md) enthält eine temporäre Arbeitskopie der Steering-Dateien aus `db-ux-design-system.github.io`. Lücken, die beim Generieren der `documentation.json` auffallen, werden dort ergänzt und gesammelt in das Platform-Repo integriert, statt pro Fund zwischen den Repos zu wechseln.

Offene Änderungen und das Vorgehen beim Zurückspielen stehen im README des Ordners. Nach der Integration entfällt der Ordner samt den beiden Einträgen in `.prettierignore` und `.markdownlintignore`, und der Verweis in `writing-conventions.md` richtet sich wieder auf das Platform-Repo.
