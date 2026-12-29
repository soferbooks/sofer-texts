# What stands around the daf (המפרשים שסביב הדף)

What stands around the Gemara, Rashi and Tosafos on the Vilna daf, amud by amud: about 119,000 comments and references in all 37 masechtos,
with the place in the Gemara each belongs to, where it is known.

- `json/<masechta>.json`: for programs.
- `txt/<masechta>.txt`: the same to read, without the places and the bold.

| In the files | What it is | Where |
|---|---|---|
| `masores` | Masores HaShas | all |
| `ein_mishpat` | Ein Mishpat, Ner Mitzvah | all (on Sukkah without the Semag, which the links lack; the Tur stands there with the Shulchan Aruch, as in print) |
| `torah_ohr` | Torah Ohr, with the whole pasuk | all |
| `gilyon` | Gilyon HaShas | all but Tamid |
| `bach` | Hagahos HaBach | all |
| `chananel` | Rabbeinu Chananel | 18 masechtos |
| `nissim` | Rav Nissim Gaon | Berakhot, Shabbat, Eruvin |
| `gershom` | Rabbeinu Gershom | 10 masechtos |
| `tosafos`, `perush_rosh` | Tosafos and the Rosh | Nedarim; Nedarim, Nazir, Tamid |
| `shantz`, `yeshanim`, `mikamai`, `rid`, `ri_hazaken`, `tosrosh` | Tosafos Shantz, Yeshanim, Chad Mikamai, Rid, Ri HaZaken, HaRosh | the masechtos that have them |
| `shitah` | Shitah Mekubetzes | 7 masechtos of Kodashim |

```json
{"title": "Makkot", "heTitle": "מכות",
 "works": {"masores": {"name": "Masores HaShas", "heName": "מסורת הש״ס", "from": "..."}},
 "amudim": {"13b": {"masores": [{"text": "...", "passage": 3, "by": "...", "line": 6}]}}}
```

| Key | What it is |
|---|---|
| `text` | the comment; `<b>` is its bold |
| `passage` | the passage of the Gemara it belongs to, counted from 1 in the amud, as the Gemara is divided at Sefaria |
| `by` | that passage's first words |
| `line` | the line of `gemara` in [../json](../json) the passage begins on, counted from 1 |

A comment without `passage` is known only by its amud: all of Hagahos HaBach and the Shitah, and some of the others.

## Please know

- **Masores HaShas and Ein Mishpat are not the Vilna's own printed lists.** They are the references of the open links between the texts at
  Sefaria, written out as the Vilna writes them, so some will differ.
- **Hagahos HaBach and the Shitah Mekubetzes were read from the page by computer** and corrected in part. They still have mistakes.
- The places were tied to the Gemara by computer. The commentaries printed at the back of the volumes are not here.

Each file's `works` says where each text is from. The texts are old printings, in the public domain; the digital text of Rabbeinu Chananel on
Shabbat and of Rav Nissim Gaon on Eruvin came with no licence named. The pesukim are Miqra according to the Masorah's (CC BY-SA).

[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), credit to "Sofer (soferbooks.com)". Found a mistake? Please open an issue.
