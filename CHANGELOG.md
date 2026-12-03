# Changelog

## 2.1.0 (in Arbeit)

### Neu
- Die *Weihnachtsrolle* enthält zusätzlich vierstimmige Sätze aus dem Liederbuch der
  Heilsarmee: Welch ein Jubel, welche Freude (456), Nun singet und seid froh (457),
  Mit den Hirten will ich gehen (458), Es ist ein Ros entsprungen (462)
- Neue *Heilsarmeerolle* mit Liedern der Heilsarmee (ohne Weihnachtslieder):
  O Meer voller Liebe (158, Gründerlied), Möchtest du los sein vom Banne der Sünd? (105),
  Brausen wild die Lebensstürme (194), Freud, freud, freud (437), Storm the Forts of Darkness
- `tools/drehorgel_audio.py` liest jetzt MIDI-Dateien ein und erkennt Vorspiel und Strophen
  (`analyze`)
- Eigene Webseite: https://paradoxianer.github.io/drehorgel/ (mit Web-Version)

### Geändert
- Web-Version: Notenrollen werden als normale mp3-URL gestreamt statt als data-URI
  geladen, und jede Rolle bekommt einen frischen Player. Behebt, dass nach einem
  Rollenwechsel die alte Rolle weiterlief.
- Web-Version: Startbild mit Ladeanzeige, das sofort erscheint und beim ersten
  Frame der App ausgeblendet wird; `.htaccess` für Komprimierung, richtige
  MIME-Typen und Browser-Cache.
- Der Teilen-Text verlinkt auf die neue Webseite statt auf die alte Seite des Korps.
  Die Web-Version auf heilsarmee.de verweist beim Teilen auf sich selbst.
- Der Spenden-Dialog zieht sich auf Tablets nicht mehr über die ganze Breite.
- Info-Dialog: Florian Walz wird für Design und Grafik genannt (mit Link), der tote Link bei Daniel Matzeit ist entfernt.

## 2.0.0 (2026-11)

### Neu
- **Querformat-Szene** nach der Original-Illustration: Drehorgel, zwei
  Salutisten und Spendentopf mit Tafel. Im **Hochformat** nur die Drehorgel.
- **Echte Drehorgel-Mechanik:** Die Kurbelgeschwindigkeit bestimmt das Tempo
  (stufenlos, ohne dass sich die Tonhöhe ändert). Langsames Kurbeln macht die
  Orgel leiser und tiefer, beim Anhalten sackt der letzte Ton ab wie bei
  einem leeren Blasebalg.
- **Notenrollen:** *Weihnachtsrolle* (Stille Nacht, We Wish You a Merry
  Christmas, O Tannenbaum, Jingle Bells, Morgen kommt der Weihnachtsmann) und
  *Standardrolle* (Amazing Grace, When the Saints Go Marching In, Ode an die
  Freude, Michael, Row the Boat Ashore) – mit mehreren Strophen, einzelne
  Lieder anwählbar.
- **Fallendes Geld:** Pro Umdrehung fällt eine Münze in den Spendentopf –
  im Hochformat in den Schlitz der Drehorgel, mit Betragsschild an der Orgel.

### Geändert
- Neuer, eigener Drehorgelklang (SoundFont, zwei schwebende Register,
  Tremulant) statt einer einzelnen mp3.
- Realistischere Sammelbeträge: meist Cent-Münzen statt ganzer Euros.
- Spendenformular: Betrag wird vorbelegt und der Spendenzweck fest auf das
  Korps Chemnitz-Kaßberg gesetzt (die Spendenseite nutzt jetzt Twingle).
  Mindestbetrag 5 €.
- Spenden-Button heißt jetzt „Echt spenden“ und erklärt vorher, dass das
  erorgelte Geld nur gespielt ist und die Spende extern über die Webseite der
  Heilsarmee abgewickelt wird.
- Unnötige Berechtigung „Alle Pakete abfragen“ entfernt.

### Behoben
- Die Kurbel saß je nach Gerät neben der Drehorgel.
- Der Spenden-Link übernahm Betrag und Korps nicht mehr – und der
  Spendenzweck stand standardmäßig auf einem anderen Korps.

### Technisch
- Android-Projekt auf aktuelle Flutter-Vorlage gehoben (minSdk 24 wegen
  FluidSynth, targetSdk aktuell).
- Debug-Builds (`de.heilsarmee.orgel.debug`) lassen sich neben der
  Play-Store-Version installieren.
