# Accordion

Liste ausklappbarer Abschnitte, die optionale Details hinter einem Header zusammenfassen und bei Bedarf einblenden.

## Regeln

1. Accordion nur für optionale Inhalte verwenden. Müssen Inhalte gleichzeitig sichtbar sein oder verglichen werden, stattdessen [Section](../section/guidelines.md) oder [Card](../card/guidelines.md) nutzen. Eingeklappte Inhalte werden leicht übersehen.
2. Accordion nicht zur Gliederung der Seite einsetzen, stattdessen unter eine Überschrift setzen, die den Abschnitt benennt. Die Header der Items erscheinen nicht in der Überschriftenstruktur und lassen sich darüber nicht anspringen.
3. Accordions nicht ineinander verschachteln. Jede weitere Ebene verbirgt Inhalte zusätzlich und erschwert die Orientierung.
4. Innerhalb eines Seitenbereichs nur eine `variant` verwenden, `divider` oder `card`. Gemischte Varianten erschweren das Scannen und schwächen die Hierarchie.
5. **sollte** `behavior` mit dem Wert `single` nur wählen, wenn immer nur ein Item gebraucht wird. Schließt das Öffnen ein anderes Item, springt der Inhalt aus dem Sichtbereich, bei Bildschirmlupen besonders weit.

## Zusätzliche Informationen

- `chevronPosition` setzt den Chevron für alle Items an das Ende (`end`, Default) oder an den Anfang (`start`) des Headers. Eine Abweichung je Item gibt es nicht. Der Chevron behält seine Drehung auch bei Schreibrichtung von rechts nach links. _(Example-Kandidat)_
- `variant` wird am Accordion gesetzt und gilt für alle Items: `divider` trennt die Items mit einer Linie, `card` stellt jedes Item als Fläche dar.
- `behavior` mit dem Wert `single` lässt nur ein geöffnetes Item gleichzeitig zu: das Öffnen eines Items schließt die übrigen.
- `initOpenIndex` öffnet Items beim Laden über ihren Index, als Array oder als JSON-String.
- Die Items kommen entweder als Children mit [Accordion Item](accordion-item/guidelines.md) oder über `items` als Array. Den Header eines Eintrags in `items` beschreibt ein `header`-Objekt mit den Properties des [Accordion Item Headers](accordion-item-header/guidelines.md).
- Öffnen, Schließen, Tastaturbedienung und die Suche auf der Seite übernimmt das native `details`-Element des Browsers.
- Das Accordion ist eine Liste. Einen Gruppennamen erhält es optional über `aria-label` oder `aria-labelledby`, zum Beispiel mit Verweis auf die umgebende Überschrift.
