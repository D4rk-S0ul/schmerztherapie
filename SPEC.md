# SPEC.md --- App für individualisierte Schmerztherapie

## 1. Projektdaten

  Feld           Angabe
  -------------- -------------------------------------------
  Projekttitel   App für individualisierte Schmerztherapie
  Projektteam    Bruno Bittrich & Julius Klempert
  Datum          10.12.2026
  Projekttyp     Softwareprojekt

## 2. Ziel

Im Rahmen der postoperativen Schmerztherapie werden Schmerzen bei
einigen Patienten nicht ausreichend reduziert, da sie sich zu selten für
eine Bolusgabe entscheiden. Neben unnötigem Leiden steigt dadurch das
Risiko für chronische Schmerzen sowie für Lungenentzündungen, wenn
Patienten schmerzbedingt zu selten husten und zu flach atmen.

Aktives Abfragen soll dazu beitragen, dass die Bolusgabe nicht vergessen
wird. Eine Empfehlung soll als Entscheidungshilfe dienen,
Entscheidungssicherheit schaffen und die Angst vor einer Überdosierung
vermindern. Patienten sollen dadurch davon abgehalten werden, Schmerzen
lediglich auszuhalten oder die Notwendigkeit eines Bolus zu
unterschätzen.

Ziel ist es, das akute postoperative Schmerzmanagement zu verbessern und
dadurch das Risiko für die Entwicklung chronischer Schmerzen zu
reduzieren.

## 3. Intended Use (Zweckbestimmung)

  -----------------------------------------------------------------------
  Aspekt                              Beschreibung
  ----------------------------------- -----------------------------------
  Medizinischer Zweck                 Verbesserung und Individualisierung
                                      der postoperativen Schmerztherapie
                                      mit Schmerzkatheter

  Nutzergruppe                        Patienten nach Setup durch
                                      ärztliches Personal

  Einsatzumgebung                     Station

  Verarbeitete Daten                  Schmerzanamnese. **Noch zu
                                      spezifizieren:** Welche Daten
                                      werden verarbeitet, woher stammen
                                      sie und werden sie mit oder ohne
                                      Personenbezug verarbeitet?

  Nicht vorgesehen für                Vollständige postoperative
                                      Schmerzanamnese; Einschätzung des
                                      Chronifizierungsrisikos; Wahl der
                                      geeigneten Schmerzmedikation;
                                      Bestimmung der maximalen bzw.
                                      minimalen Dosis
  -----------------------------------------------------------------------

## 4. Funktionale Anforderungen

Die Prioritäten sind als **Muss**, **Soll** und **Kann** angegeben. Die
Erfüllungskriterien geben an, wann die jeweilige Anforderung als erfüllt
gilt.

  ------------------------------------------------------------------------------------
  ID                Anforderung             Priorität         Erfüllungskriterium
  ----------------- ----------------------- ----------------- ------------------------
  A-01              Erfassung des aktuellen Muss              Bei NRS 8 wird der Wert
                    Schmerzempfindens über                    8 für den aktuellen
                    kombinierte VAS und NRS                   Zeitpunkt gespeichert.

  A-02              Erfassung, ob Hüsteln   Muss              Die Entscheidung
                    aktuell schmerzbedingt                    (Ja/Nein) wird für den
                    möglich ist                               aktuellen Zeitpunkt
                                                              gespeichert.

  A-03              Erfassung, ob tiefe     Muss              Die Entscheidung
                    Atmung aktuell                            (Ja/Nein) wird für den
                    schmerzbedingt möglich                    aktuellen Zeitpunkt
                    ist                                       gespeichert.

  A-04              Regelmäßige Erinnerung  Muss              Der Patient erhält eine
                    an die Schmerzanamnese                    Benachrichtigung,
                    durch                                     wenn eine
                    Benachrichtigung                          Schmerzanamnese fällig
                                                              ist.

  A-05              Adaptierende            Kann              Das Zeitintervall wird
                    Zeitintervalle für die                    erhöht, wenn mehrmals
                    Schmerzanamnese                           hintereinander kein
                                                              Bolus empfohlen wird. Es
                                                              sinkt, wenn mehrmals
                                                              hintereinander ein Bolus
                                                              empfohlen wird und das
                                                              Zeitintervall größer als
                                                              das Sperrintervall ist.

  A-06              Ermittlung der          Muss              Eine Empfehlung zur
                    korrekten Empfehlung                      Bolusgabe erfolgt bei
                    auf Basis der Eingaben                    NRS \> 3 oder bei
                                                              Schmerzen beim Hüsteln
                                                              oder bei tiefer Atmung.

  A-07              Ausgabe der Empfehlung  Muss              Der Patient sieht nach
                    zur Bolusgabe nach                        abgeschlossener
                    vollständiger                             Schmerzanamnese eine
                    Schmerzanamnese                           Empfehlung zur Bolusgabe
                                                              (Ja/Nein).

  A-08              Empfehlung zur          Soll              Das behandelnde Personal
                    Anpassung der                             erhält eine Empfehlung
                    Grundflussrate auf                        zur Anpassung der
                    Basis der Häufigkeit                      Grundflussrate, wenn die
                    der Empfehlung zur                        Bolusgabe häufiger oder
                    Bolusgabe des letzten                     seltener als der
                    Tages                                     Sollwert empfohlen wird.

  A-09              Automatische Anpassung  Kann              Die Grundflussrate wird
                    der Grundflussrate an                     automatisch innerhalb
                    die Häufigkeit der                        der ärztlich
                    Bolusgabe am letzten                      festgelegten Minimal-
                    Tag                                       und Maximalwerte
                                                              angepasst.

  A-10              Automatische Anpassung  Kann              Die Bolusdosis wird
                    der Bolusdosis nach                       automatisch innerhalb
                    aktuellem                                 der ärztlich
                    Schmerzempfinden                          festgelegten Minimal-
                                                              und Maximalwerte
                                                              angepasst.
  ------------------------------------------------------------------------------------

## 5. Abgrenzung und nicht vorgesehene Funktionen

Die Anwendung ist kein Ersatz für:

-   eine vollständige postoperative Schmerzanamnese,
-   die Einschätzung des Chronifizierungsrisikos,
-   die Wahl der geeigneten Schmerzmedikation (Verordnung durch einen
    Arzt; nur Anpassung im Rahmen der Bedarfsmedikation),
-   Analgesie nach dem umgekehrten WHO-Stufenschema,
-   die Bestimmung der maximalen bzw. minimalen Dosis.
