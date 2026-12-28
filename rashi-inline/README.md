# Rashi inside the Gemara (רש״י בתוך הגמרא)

The Gemara of the Talmud Bavli with Rashi woven between its words, so that the two read as one: each piece of Rashi stands right after the word
or phrase it explains. His opening words (דיבור המתחיל), and words of the Gemara that he only says again, are left out, since the Gemara beside
them has them already.

> הֶקְטֵר חֲלָבִים **[של כל קרבנות]** וְאֵבָרִים **[של קרבנות שנזרק דמן ביום, של עולה,]** מִצְוָתָן **[להעלות כל הלילה. ואינן נפסלים בלינה]** עַד שֶׁיַּעֲלֶה עַמּוּד הַשַּׁחַר

(Rashi in brackets here; Berachos 2a.) To read it: [soferbooks.com/daf/rashi](https://soferbooks.com/daf/rashi).

**Placed by computer.** A program decides where each comment stands; in about 95 of 100 it was sure. A person has looked over only a small part, so
some comments stand by the wrong word, and here and there a word of Rashi's is left out that should have stayed. For Rashi's own full text, use Rashi.

## The files

36 masechtos, every one with Rashi (Tamid has none), in two versions:

| Folder | The Gemara | Rashi |
|---|---|---|
| `corrected` | Dicta's: uncensored, abbreviations written out, with nikud | corrected by Sofer: censored words put back, slips mended, abbreviations written out; with nikud |
| `vilna` | the words as the Vilna Shas has them, no nikud | the same |

One JSON file for each masechta:

```json
{"title": "Berakhot", "heTitle": "ברכות", "version": "corrected", "license": "CC BY-SA 4.0", "sources": ["..."],
 "amudim": {"2a": ["<a line>", "<a line>"], "2b": ["..."]}}
```

- The lines of an amud are the segments of the Gemara as Sefaria divides it, in the same order and number, so each can be put beside Sefaria's.
  A line that is empty (35 in `corrected`) is a segment that this Gemara text does not have.
- `<span class="r">`: Rashi. Everything outside it is the Gemara, every word of it, in its order.
- **The nikud on Rashi is made by computer** and is not proofread, so there are mistakes in it; a few of his words, and a few whole comments, have none.
  To take it off, remove U+05B0 to U+05BC, U+05C1, U+05C2 and U+05C7 inside the `r` spans; the letters are the same without it.
- `<b>` inside Rashi: the Gemara's words that he takes up again in a second explanation.
- `<img>` inside Rashi: one of his drawings, held in the file itself.
- Bava Basra has Rashi as far as he goes, to 29a; from there on it is the Gemara alone. The Rashbam is not here.
- References in brackets are left out, and so is a reading (הכי גרסינן) that is the same as the Gemara's here.
- Where Rashi breaks off a phrase with the Gemara's sentence still going on, the punctuation follows the two read together.

## Made with

- The Gemara: `corrected`, Dicta's [Talmud Bavli with Nikud](https://github.com/Dicta-Israel-Center-for-Text-Analysis/Talmud-Bavli-with-Nikud) (CC BY-SA);
  `vilna`, Hebrew Wikisource's Talmud Bavli (CC BY-SA), by way of Sefaria, from which `corrected` also has the closing lines of the perakim.
- Rashi: the Vilna edition, by way of Sefaria (public domain; Sanhedrin from Wikisource, CC BY-SA).
- The nikud on Rashi (`corrected` only): by computer, with Dicta's free tools.
- The punctuation, in both, is computer generated.

## Licence

[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/): free to share and adapt, also commercially, with credit to
"Sofer (soferbooks.com)", and for the Gemara to Dicta or Wikisource, and under the same licence. Corrections are welcome: open an issue.
