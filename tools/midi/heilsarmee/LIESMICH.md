# MIDI-Dateien für die Heilsarmee-Rolle

Hier die MIDI-Dateien (`.mid`) ablegen, aus denen die neue Notenrolle entsteht.
`tools/drehorgel_audio.py` liest sie ein und baut daraus Rolle, Index und mp3.

Bitte nur Lieder, die gemeinfrei sind oder für die eine Erlaubnis vorliegt –
das gilt für Melodie, Text-Titel **und** das MIDI-Arrangement selbst.

## Neue Lieder aufnehmen

1. Datei hier ablegen, Name `<Liednummer>_<kurzer_titel>.mid`.
2. Strophenlänge ermitteln:
   `python3 tools/drehorgel_audio.py analyze tools/midi/heilsarmee/<datei>.mid`
   – der erste Vorschlag mit ~100 % Übereinstimmung ist meist richtig.
3. In `tools/drehorgel_audio.py` unter `MIDI_SONGS` eintragen und in `ROLLS`
   mit Strophenzahl einreihen: Weihnachtslieder auf die Weihnachtsrolle, alle
   anderen auf die Heilsarmeerolle (die bewusst keine Weihnachtslieder hat).
4. `python3 tools/drehorgel_audio.py midi` und `… mp3` ausführen.

Erwarteter Aufbau der Dateien: kurzes Vorspiel, danach alle Strophen gleich lang
hintereinander (so wie die Begleitsätze aus dem Liederbuch).
