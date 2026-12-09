# Accordion Item

Einzelnes auf- und zuklappbares Element innerhalb eines [Accordions](../guidelines.md), bestehend aus einem Header und ausklappbarem Inhalt.

## Regeln

1. Jedes Item auf ein Thema beschränken. Was nicht zum Header passt, wird dort nicht gesucht.
2. `defaultOpen` nur setzen, wenn der Inhalt für die meisten Nutzer:innen sofort relevant ist. Jedes geöffnete Item verringert den Platzvorteil des Accordions.
3. Bei `disabled` neben dem Accordion nennen, warum das Item nicht verfügbar ist, etwa mit einem [Infotext](../../infotext/guidelines.md). Der Inhalt lässt sich nicht öffnen und der Header ist abgeblendet, ohne Hinweis bleibt der Grund unklar.

## Zusätzliche Informationen

- Der Header kommt über den Header Slot mit dem [Accordion Item Header](../accordion-item-header/guidelines.md). Children oder `text` nehmen den ausklappbaren Inhalt auf.
- `defaultOpen` setzt nur den Initialzustand, `open` steuert den Zustand fortlaufend von außen.
- Der Browser ändert den Zustand auch ohne Klick, etwa wenn bei `behavior` mit dem Wert `single` ein anderes Item öffnet. `onToggle` meldet jede Änderung, ein über `open` gesteuertes Item übernimmt sie nur, wenn `open` daraus nachgeführt wird.
- Variante und Position des Chevrons erbt das Item vom [Accordion](../guidelines.md).
- `disabled` verhindert das Öffnen über Maus, Tastatur und die Suche auf der Seite. Der Header bleibt fokussierbar und wird als nicht verfügbar ausgegeben, der Inhalt ist nicht bedienbar. Ein bereits geöffnetes Item bleibt offen.
- `headline` und `headlinePlain` sind deprecated und entfallen mit dem nächsten Major Release.
