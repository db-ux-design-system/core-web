# Table

Strukturierte Datenanzeige in Zeilen und Spalten, mit der Nutzende Datensätze überblicken, vergleichen und bearbeiten. Setzt sich aus Table Caption, Table Head, Table Body, Table Footer, Table Row, Table Header Cell und Table Data Cell zusammen.

## Regeln

1. Table nur für Datensätze mit gleichen Attributen einsetzen, nicht für die Anordnung unzusammenhängender Inhalte. Für das Seitenlayout stattdessen [Grid](../../lab-components/grid/guidelines.md) (Lab-Komponente) oder [Stack](../stack/guidelines.md) nutzen. Screenreader geben Zeilen und Spalten aus, der Inhalt wird sonst schwer verständlich.
2. **sollte** Zebra für breite Tables mit vielen Spalten verwenden, damit Nutzende eine Zeile über die gesamte Breite verfolgen können. Bei wenigen Spalten und Zeilen bringt Zebra kaum Vorteile, Flat eignet sich dort besser.
3. Wenn die Spalten nicht in die Viewport-Breite passen, die mobile Variante List verwenden. Werden viele Spalten in einen schmalen Viewport gezwängt, werden sie zu schmal und Inhalte abgeschnitten.
4. **sollte** Große Datenmengen mit [Pagination](../pagination/guidelines.md) auf Seiten aufteilen. Sehr lange Tables erfordern viel Scrollen. Werden trotzdem viele Zeilen gezeigt, den Sticky Header nutzen, damit die Spaltentitel sichtbar bleiben.

## Zusätzliche Informationen

- `variant` bietet Flat (Standard), Zebra und Spaced. Die Varianten unterscheiden sich nur optisch, Spaced braucht mehr Platz als Flat. Alle Zellen und Zeilen folgen der Variante der Table. _(Example-Kandidat)_
- `size` bietet Small, Medium (Standard) und Large und bestimmt Höhe und Abstände der Zeilen. Small eignet sich für dichte Daten, Large für Tables mit wenigen Zeilen oder mit Fokus auf Lesbarkeit. _(Example-Kandidat)_
- `mobileVariant` bietet Table (Standard) und List. Table behält Zeilen und Spalten bei, List zeigt jede Zeile als Block aus Titel-Wert-Paaren. In List enthält eine optionale Head-Zeile eine [Checkbox](../checkbox/guidelines.md), um alle Zeilen auszuwählen. _(Example-Kandidat)_
- `stickyHeader` hält den [Table Head](table-head/guidelines.md) beim Scrollen sichtbar. Die Property gibt es nur in der Entwicklung.
