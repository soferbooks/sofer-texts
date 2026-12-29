# The Vilna Shas, line for line (צורת הדף, ש״ס וילנא)

What stands on every line of the classic Vilna daf: the Gemara, Rashi and Tosafos, and whoever stands in their place - the Rashbam
(Pesachim from 99b, Bava Basra from 29a), the Ran on Nedarim, the Mefaresh on Tamid, and the second Rashi (רש״י כתב יד) of Menachos and
Bechoros. Every line begins and ends with the word it begins and ends with in the Vilna.

All 37 masechtos, 5,350 amudim.

## The files

- `json/<masechta>.json`: for programs.
- `txt/<masechta>.txt`: the same to read, without the bold.
- [`sides`](sides): what stands around them on the daf - Masores HaShas, Ein Mishpat, Torah Ohr, Gilyon HaShas, Hagahos HaBach, Rabbeinu Chananel
  and the other Rishonim - with files of its own.

```json
{"title": "Makkot", "heTitle": "מכות", "amudim": {
  "2a": {"gemara":  ["<big>כיצד</big> העדים נעשים זוממין מעידין אנו באיש", "..."],
         "rashi":   ["..."],
         "tosafos": ["..."]}}}
```

| Key | What it is |
|---|---|
| `gemara`, `rashi`, `tosafos` | the lines, from the top of the amud down |
| `rashbam`, `ran`, `mefaresh` | the same, where the Vilna has them |
| `rashi_ktav_yad` | the second Rashi, on some amudim of Menachos and Bechoros |
| `gloss` | a הגה״ה or a gloss ("גי׳", "גליון") printed in small letters beside Rashi or Tosafos (17 amudim, 12 of them in Niddah) |

- `<b>` is a comment's opening words (דיבור המתחיל); `<big>` is the large first word of a masechta or a perek.
- "הדרן עלך" is a line of its own.
- Where a commentary has two columns on an amud, the first comes whole and then the second.
- A comment the Vilna prints before the one it follows is left where the Vilna has it.
- A line that a small drawing parts is given as one line; the drawings are not here.
- An amud with no Rashi or no Tosafos has no such key.

## Where it is from

The words are from free digital texts of the Vilna Shas; where each line breaks was read from the printed page by computer and
checked against it, the doubtful places by eye. It is the ordinary Vilna, with the censor's changes. What stands in the margins
is in [`sides`](sides), from other sources (see there). If you find a line that differs from the Vilna, please open an issue.

[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), credit to "Sofer (soferbooks.com)". The Gemara is Hebrew Wikisource's text
(CC BY-SA), and so are some words of the commentaries; the rest of the commentaries' text is in the public domain, but for Sanhedrin's (CC BY-SA).
