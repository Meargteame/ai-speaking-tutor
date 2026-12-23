# Unit 5 stories: review notes

Read these before applying `content/drafts/it/stories-5.json`. The checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic warnings
None.

## Review
The Italian is natural and the question answer indices are all correct. Two things need fixing before a final read: the Spanish spelling 'Ana', and the unclear 'È lontano?' in story 2, which also leaves question 3 relying on a station the text never mentions. Story 2's Saturday plan also overlaps with, and contradicts, story 1's plan, so it is worth changing.

### Errors
- **Both stories, hero name 'Ana' (and glossary entry 'ana'):** 'Ana' is the Spanish/Portuguese spelling. The Italian name is 'Anna', which is also the form in the taught phrase 'Sono Anna'. An Italian voice actor reading 'Ana' will sound foreign.
  Fix: Rename the hero to 'Anna' in every line, intro and question, and change the glossary entry to {"word":"anna","meaning":"Anna (a name)"}.
- **Story 2, line 7 (Paolo: 'È lontano?'):** 'È lontano?' has no clear referent, because the station is never mentioned. Only 'il treno' was just said, and a train is not 'far'. Question 3 then asks about 'the station', which the text never names.
  Fix: Change the line to "La stazione è lontana?" / "Is the station far?". Keep Anna's reply "No, è vicina. Vado a piedi." / "No, it's close. I'm walking." ('vicina' agrees with 'stazione').

### Suggestions
- **Glossary, 'vicino':** If line 8 of story 2 becomes 'è vicina' (agreeing with 'la stazione'), the glossary needs the feminine form.
  Fix: Change the meaning to "near, close (vicina = feminine)", or add a separate entry {"word":"vicina","meaning":"near, close (feminine)"}.
- **Story 2, lines 9–11 (plan for Saturday at seven at the bar):** This repeats story 1's plan almost exactly: same two people, Saturday, the bar. It also contradicts story 1, where they settled on 8:30 because Paolo works at seven. The two stories feel like the same situation.
  Fix: Make story 2's plan different. Change line 9 to "Ci vediamo domani?" / "Shall we meet tomorrow?". Change line 10 to "Domani lavoro. Sabato sera?" / "Tomorrow I'm working. Saturday evening?". Change line 11 to "Sì, certo! Alle otto, al bar." / "Yes, of course! At eight, at the café." (spoken by Paolo). Reassign the speakers so the lines alternate correctly.
- **Glossary, 'ecco':** In the story, the word appears only in 'Ecco a Lei', which means 'here you are'. The gloss 'here is' misses that sense.
  Fix: Change the meaning to "here is, here are (ecco a Lei = here you are)".
- **Glossary, 'vediamo':** 'ci vediamo = shall we meet' only fits the question form. The phrase literally means 'we see each other' and is also used as 'see you'.
  Fix: Change the meaning to "we see (from vedere); ci vediamo = we'll meet, see you (as a question: shall we meet?)".
