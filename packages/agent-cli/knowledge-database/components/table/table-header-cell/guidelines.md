# Table Header Cell

Zelle mit dem Titel einer Spalte oder Zeile. Legt für Nutzende und Assistenztechnologien die Bedeutung der zugehörigen Table Data Cells fest.

## Regeln

1. Header Cell genauso ausrichten wie die Data Cells ihrer Spalte, z. B. End für Zahlen. Bei unterschiedlicher Ausrichtung geht der Bezug zwischen Titel und Werten verloren.
2. Innerhalb einer Table für alle Sub-Header-Zellen dieselbe Hervorhebung verwenden. Weak und Strong in derselben Sub-Header-Zeile suggerieren eine Hierarchie, die es nicht gibt.
3. Bei sortierbaren Spalten das Sortier-Element in Children der Header Cell platzieren und die aktuelle Sortierrichtung anzeigen. Ohne sichtbare Sortierrichtung erkennen Nutzende nicht, wie die Daten sortiert sind.

## Zusätzliche Informationen

- Sub-Header-Zellen gibt es in den Hervorhebungen None (Standard), Weak und Strong. Die Variante Zebra unterstützt nur None und Strong, weil sich Weak nicht von den grauen Zebra-Zeilen abhebt. _(Example-Kandidat)_
- Die Hervorhebung unterscheidet Sub-Header-Zellen nur optisch von der Hauptkopfzeile und hat keine semantische Bedeutung.
- Die Table sortiert Daten nicht selbst. Die Sortierung wird in der Anwendung implementiert.
- Children nimmt ergänzende Elemente auf, z. B. eine [Checkbox](../../checkbox/guidelines.md) oder ein Sortier-Element.
