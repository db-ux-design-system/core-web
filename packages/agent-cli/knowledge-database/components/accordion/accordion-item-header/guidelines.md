# Accordion Item Header

Subkomponente für den Header eines [Accordion Items](../accordion-item/guidelines.md). Nimmt den Text, optionale Icons und ergänzende Inhalte in Start Slot und End Slot auf.

## Regeln

1. Keine Überschriften und keine interaktiven Elemente wie Buttons, Links oder Eingabefelder in den Header setzen. Der Header wird als Button ausgegeben, darin verlieren sie ihre Semantik und sind nicht eigenständig bedienbar.
2. Immer einen Text vergeben, über `text` oder in Children. Er ist der zugängliche Name des Items, Icons werden von Screenreadern nicht ausgegeben.
3. Den Text kurz und konkret nach dem Inhalt des Items benennen, nicht generisch wie „Information 1" oder „Weitere Details". Ohne unterscheidbare Header muss jedes Item geöffnet werden, um den gesuchten Inhalt zu finden.
4. **sollte** In Start Slot und End Slot nur Elemente mit Bezug zum Inhalt des Items aufnehmen, etwa ein [Badge](../../badge/guidelines.md). Inhalte in den Slots werden Teil des zugänglichen Namens und bei jedem Item mit ausgegeben.

## Zusätzliche Informationen

- `iconLeading` und `iconTrailing` setzen Icons vor und hinter den Text. `showIconLeading` und `showIconTrailing` mit dem Wert `false` blenden sie aus. Icons werden darüber gesetzt und nicht über Start Slot oder End Slot.
- Der Chevron ist nicht Teil des Headers. Seine Position wird für alle Items über `chevronPosition` am [Accordion](../guidelines.md) gesetzt.
