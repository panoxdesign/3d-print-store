---
name: commit-message
description: Defines the structure of a commit message
---

Es soll sich strikt an conventional commits gehalten werden.

## Konvention

<type>[optional scope]: <description>

[optional body]

[optional footer(s)]

## Typ

Verwende nur die unten aufgelisteten Typen:

- **feat**: Wenn ein neues Feature hinzugefügt wird
- **fix**: Wenn ein bugfix hinzugefügt wird
- **doc**: Wenn nur die Dokumentation bearbeitet/hinzugefügt wird.
- **refactor**: Nur wenn bestehender code angepasst wird und weder ein feature hinzugefügt noch ein bug gefixed wird

## Description

- maximal 50 Zeichen lang
- Kurze zusammenfassung der wichtigsten änderungen
- verwende imperativ, also "Fügt hinzu", anstatt "fügte hinzu"

## Body

- Sollte nur verwendet werden, wenn die Description zu ungenau oder nicht alles wesentliche erfasst werden kann

## Footer

- Soll entweder die Ticket Nummer oder Arbeitspaket enthalt mit vorangestellten "#". Beispiel "#AP01"
