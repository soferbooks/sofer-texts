# The Gemara's labels (תוויות לש״ס בבלי)

Every passage of the Talmud Bavli, all 37 masechtos, labelled: what it does (question, answer, difficulty ...), where its words come from
(Mishnah, beraisa, memra, the Gemara itself) and which sages are named, with their generation and place. Labels only, no explanations.
Each layer can be used alone or with the others, for example to colour a page.

**Computer generated.** Every label says whether the program is
sure of it (`sure`); please show the others as doubtful, or leave them out. How often it was right: below.

## The files

One JSON file for each masechta, one label on a line. In each perek (`perakim`):

| List | What it holds |
|---|---|
| `types` | `type`: `statement`, `question`, `answer`, `kushya` (קושיא), `terutz` (תירוץ), `proof` (ראיה). `kind`: the finer kind, below. `status: hava_amina`: an initial suggestion |
| `aggadah` | Stretches of aggadah, each as one piece (the types inside it are also in `types`). `sure`: the Ein Yaakov prints it; the others go on from such a piece |
| `marks` | The closing words `teiku` (תיקו) and `tiyuvta` (תיובתא) |
| `sources` | `source`: `mishnah`, `beraisa`, `memra`, `gemara` (סתמא דגמרא). A beraisa has `parallels`: similar wording found in the Tosefta, Mechilta, Sifra, Sifrei or Yerushalmi, with the place. `by: reference`: the place is one that a scholar or Mesoras HaShas names for that page, and the wording there was found alike; `by: wording`: found by the wording alone |
| `pesukim` | Pesukim quoted |
| `sages` | Each name: `sage`, `generation`, `place_of_sage` (`bavel`, `eretz_yisrael`). `group`: Beis Shammai or Beis Hillel. `place_by: title`: his place is not recorded and was taken from the title (Rav or Rabbi). `beside`: he shares his name with others, and was told apart by this sage who speaks with him |

- **Where:** `from` and `to` are daf : segment : word, counted from 1, both included, in the Wikisource Talmud Bavli as Sefaria has it.
  `words` are the words themselves, so a label can be put on another text.
- **How:** `how` in `types` and `sources` is `read` (an AI reader went over the passage) or `program`.
- **Generations:** T1-T5 tannaim, A0 the generation between, A1-A8 amoraim, Z1-Z5 the zugos. "A2 / A4": the sources differ. `null`: not known,
  or several sages have the name.
- **Sages of one name** (four Rav Kahanas, two Ravinas, three Rav Asis ...) are told apart by whom each one speaks with. Where nobody beside him shows
  which he is, the label is not `sure`; where it could be one of two, the generation gives both ("A1-A2").
- `sages.json`: every name found, with its generation, place and where each came from.

## The kinds

After the parts of the Gemara's discussion in Rav Shmuel HaNagid's Mevo HaTalmud:

| Type | Kinds |
|---|---|
| statement | `mishnah` (each Mishnah, whole), `shemaata` (a halacha; the usual one), `perush`, `maaseh`, `hagadah`, `hilchesa`, `hatzrachah`, `shitah` |
| question, answer | `perush` (מאי, מאי טעמא; the usual ones); `sheelah` and `teshuvah` (a doubt in halacha: איבעיא להו) |
| kushya | `kushya`, `rumya` (ורמינהי), `iskafta` (מתקיף לה) |
| terutz | `piruk`, `shinuy` (הא מני רבי פלוני היא), `hatzrachah` |
| proof | `siyua` |

## How often it is right

Measured on 417 passages from eight masechtos that the program never learned from:

| | Right |
|---|---|
| Type | 89% |
| Type, where it says it is sure (9 passages in 10) | 93% |
| Where a passage begins | 94% |
| Source (by words) | 92% |
| Kind (measured on 220 of the passages) | 86% |

- By masechta the type ranges from 81% (Taanis, with its many stories) to over 90%.
- The right answers were also written by AI, reading with Rashi, so this measures agreement between readings. Where a statement or an answer
  begins is partly a matter of judgment.
- Sages: on 173 names in a blind test, 94% found and rightly identified; of the "sure" ones 99%.
- A **parallel** is similar wording, not proof that it is the very beraisa. Of the "sure" ones about 9 in 10 were real; of the others about half.
  An empty list means only that the program found none.
- Aggadah follows the Ein Yaakov, which in Berachos has some halacha too. A story it does not print has the kind `maaseh`.

## In numbers

107,550 passages (98% sure; about 20,000 gone over by an AI reader), 3,701 stretches of aggadah (2,872 of them sure),
84,873 names of sages (95% with a generation), 17,178 pesukim, 11,154 beraisos, 6,137 of them with a sure parallel.

Version 1.5 (2026-12-24): each Mishnah is now a `statement` (before, it had a source and no type). A beraisa of several opinions is a `statement`
for each; where it is brought as a proof, only the opinion that proves is `proof`. A difficulty raised from a beraisa stays whole. Rabban Gamliel
was missing and is now named: with nothing added he is the one of Yavneh (Tosafos, Niddah 6b), and the places where that is disputed are not
`sure`; so were many places of Hillel and Shammai, and a few of Rebbi, Rabbi Afes and Rabbi Mona. The table above was measured before these changes.

Version 1.4 (2026-12-24): the 12,358 passages the program was not sure of were each read by an AI reader with Rashi, Tosafos and the
Rishonim on the page; those the reader found clear are now `sure`, the others stay doubtful. The table above measures the program, before this
reading. Two readers who each read the same 26 such places on their own agreed in 15 of the 16 that were called clear.

Version 1.3 (2026-12-24): `sure` in `types` now means at least 80% sure on average over the passage (before: 90% of every word), so
that most of a page can be coloured; aggadah now follows the Ein Yaakov; all the types and sources were made anew.

## Made with

- The text: Wikisource's Talmud Bavli (CC BY-SA), from Sefaria.
- The program: Dicta's BEREL 3.0 language model (Apache 2.0), taught on our reviewed pages, with hints from existing study aids; none of
  their words are here.
- Aggadah: the text of the Ein Yaakov (Daat, public domain), from Sefaria's library.
- Generations and places: Hebrew Wikipedia (CC BY-SA; page and revision in `sages.json`) and Sefaria's topics; for about 330 lesser-known sages, facts learned from the
  Rabbinic Citation Network (Satlow and Sperling) and checked against the sages beside them in the Gemara.
- Where to look for parallels: Mesoras HaShas and other links in Sefaria's library, Lieberman's Masoret HaTosefta and Tosefta Kifshutah (CC BY), and a
  modern commentary on the Yerushalmi; from all these only the places were taken. The Yerushalmi was also searched in the Venice and Mechon Mamre
  texts, whose spelling is nearer to the Gemara's.
- The wording of the parallels: the Tosefta, ed. Lieberman (CC BY) and Vilna; the Yerushalmi, ed. Guggenheimer (CC BY); the Mechilta and Sifrei
  Bamidbar from Wikisource (CC BY-SA); the Sifra (Venice 1545), Sifrei Devarim, Sifrei Zuta, Mechilta of Rabbi Shimon bar Yochai and Midrash
  Tannaim, in the public domain.

## Licence

[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/): free to share and adapt, also commercially, with credit to
"Sofer (soferbooks.com)" and under the same licence. Corrections are welcome: open an issue.
