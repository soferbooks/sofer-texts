# Sofer texts

Free texts edited, translated and checked by [Sofer](https://soferbooks.com), for anyone to use, including
Sefaria and other libraries.

Each folder is one sefer, in [Sefaria's export format](https://github.com/Sefaria/Sefaria-Export) (one JSON file
per edition, the text shaped as Sefaria's own edition of that book, so it can be imported beside it).

## To read on a phone

Each translation also has a page of its own, with its footnotes. Opened once, it can be read without internet, and it
keeps itself up to date:

- [The Vilna Gaon on Mishlei](https://soferbooks.github.io/sofer-texts/gra-mishlei/)
- [Moreh Nevuchim](https://soferbooks.github.io/sofer-texts/moreh-nevuchim/)
- [Ben Ish Chai, Halachot](https://soferbooks.github.io/sofer-texts/ben-ish-chai/)
- [Tzelem Elokim](https://soferbooks.github.io/sofer-texts/tzelem-elokim/)
- [Tur and Beis Yosef, Choshen Mishpat 371](https://soferbooks.github.io/sofer-texts/tur-cm-371/)
- [Nefesh HaChaim](https://soferbooks.github.io/sofer-texts/nefesh-hachaim/)
- [Pinot HaMerkavah](https://soferbooks.github.io/sofer-texts/pinos-hamerkavah/)
- [Sefer HaHiggayon](https://soferbooks.github.io/sofer-texts/sefer-hahiggayon/)
- [Moreh BeEtzba](https://soferbooks.github.io/sofer-texts/moreh-beetzba/)
- [Tziporen Shamir](https://soferbooks.github.io/sofer-texts/tziporen-shamir/)
- [Kesher Gudal](https://soferbooks.github.io/sofer-texts/kesher-gudal/)
- [Kaf Achat](https://soferbooks.github.io/sofer-texts/kaf-achat/)
- [Yosef BeSeder](https://soferbooks.github.io/sofer-texts/yosef-beseder/)
- [Sansan LeYair](https://soferbooks.github.io/sofer-texts/sansan-leyair/)
- [Shomer Yisrael](https://soferbooks.github.io/sofer-texts/shomer-yisrael/)
- [Birkon, nusach Edot HaMizrach](https://soferbooks.github.io/sofer-texts/birkon-edot-hamizrach-linear/)

## Translations

Each has our English beside the Hebrew we checked (`english.json`, `hebrew.json`).

| Sefer | Files | What we did |
|---|---|---|
| Moreh BeEtzba (מורה באצבע), the Chida | [moreh-beetzba](moreh-beetzba) | `hebrew.json`: the Livorno 1842 text, vowelled (Dicta's Nakdan, checked word by word), with typing errors corrected (checked against Hebrew Wikisource's copy of the same printing), abbreviations written out, and sources added in round brackets (every quoted pasuk, Chazal, Zohar line and named book, each checked). `english.json`: a complete translation into contemporary English (modern Sefardi pronunciation), translated with AI and checked passage by passage against the Hebrew, with the same sources. |
| Six parts of Avodat HaKodesh (עבודת הקודש), the Chida: Tziporen Shamir (צפורן שמיר), Kesher Gudal (קשר גודל), Kaf Achat (כף אחת), Yosef BeSeder (יוסף בסדר), Sansan LeYair (סנסן ליאיר), Shomer Yisrael (שומר ישראל) | [tziporen-shamir](tziporen-shamir), [kesher-gudal](kesher-gudal), [kaf-achat](kaf-achat), [yosef-beseder](yosef-beseder), [sansan-leyair](sansan-leyair), [shomer-yisrael](shomer-yisrael) | `hebrew.json`: the Pressburg 1859 text (from Sefaria), vowelled (Dicta's Nakdan, checked passage by passage), its slips corrected (compared word by word with another old print; `corrections.json` lists them, each with its evidence), abbreviations written out, and sources added in round brackets. `english.json`: a complete translation into contemporary English (modern Sefardi pronunciation), translated with AI and checked passage by passage against the Hebrew, with the same sources. |
| Sefer HaHiggayon (ספר ההגיון), the Ramchal | [sefer-hahiggayon](sefer-hahiggayon) | `hebrew.json`: the Jerusalem 1948 text with its own nikud (public domain), its vowel and typing errors corrected, abbreviations written out, and sources added in round brackets. `english.json`: an elucidated translation in classic English (Sefardi pronunciation) - the literal words in bold, short explanations in plain type - translated with AI and checked phrase by phrase against the Hebrew. |
| Pinot HaMerkavah (פנות המרכבה), the Ramchal | [pinos-hamerkavah](pinos-hamerkavah) | `hebrew.json`: the text from On Your Way (ובלכתך בדרך), checked and corrected, vowelled (Dicta's Nakdan, corrected by Sofer), with sources added in round brackets. `english.json`: an elucidated translation in classic English (Sefardi pronunciation) - the literal words in bold, short explanations in plain type - with 417 notes (as footnotes) and the book's charts, translated with AI and checked phrase by phrase against the Hebrew. `insights-on-pinot-hamerkavah.json`: our insights on it, a short commentary in English, each on its passage (`schema_record` is its index record). |
| Moreh Nevuchim (מורה נבוכים), the Rambam, Ibn Tibbon's translation | [moreh-nevuchim](moreh-nevuchim) | The whole sefer, all three parts. `hebrew.json`: Ibn Tibbon's Hebrew as Sefaria has it, checked and corrected (the letters only here). `english.json`: an elucidated translation in classic English with footnotes and charts, translated with AI and checked phrase by phrase against the Hebrew. `insights-on-the-guide-for-the-perplexed.json`: our insights on it, each on its passage. |
| The Vilna Gaon on Mishlei (ביאור הגר״א על משלי) | [gra-mishlei](gra-mishlei) | `hebrew.json`: the peirush as his talmid R' Menachem Mendel wrote it down, by perek and pasuk, doubtful words checked in the Vilna 1882 print, vowelled (Dicta's Nakdan, checked), with sources added in round brackets. `english.json`: an elucidated translation in Yeshiva English - the literal words in bold, short explanations in plain type - with notes, translated with AI and checked phrase by phrase against the Hebrew. |
| Ben Ish Chai (בן איש חי), the Halachot of both years, Rabbenu Yosef Chaim of Baghdad | [ben-ish-chai](ben-ish-chai) | `hebrew.json`: the text from Hebrew Wikisource, corrected by the 1932 print, vowelled (Dicta's Nakdan, checked), with sources added in round brackets. `english.json`: an elucidated translation in Yeshiva English (Sefardi pronunciation) - the literal words in bold, short explanations in plain type - with notes giving each halachah's place in the Shulchan Aruch, translated with AI and checked phrase by phrase against the Hebrew. |
| Tzelem Elokim (צלם אלהים), Rabbi Eliezer Ben-David | [tzelem-elokim](tzelem-elokim) | `english.json`: an elucidated translation in Yeshiva English - the literal words in bold, short explanations in plain type - with notes, translated with AI and checked phrase by phrase against the Hebrew. `insights-on-tzelem-elokim.json`: our insights on it, each on its passage. |
| Nefesh HaChaim (נפש החיים), Rabbi Chaim of Volozhin | [nefesh-hachaim](nefesh-hachaim) | `hebrew.json`: the Vilna 1874 text (from Sefaria), corrected, vowelled (Dicta's Nakdan, checked), with sources added in round brackets. `english.json`: an elucidated translation in Yeshiva English - the literal words in bold, short explanations in plain type - with notes, translated with AI and checked phrase by phrase against the Hebrew. `insights-on-nefesh-hachaim.json`: our insights on it, each on its passage. |

## Hebrew texts

Our own editions of the Hebrew and Aramaic: corrected, vowelled or marked.

| Sefer | Files | What we did |
|---|---|---|
| Targumim with their additions in bold (תרגומים, התוספות באות מודגשת) | [targumim-additions-in-bold](targumim-additions-in-bold) | Onkelos, Yonasan on the Torah and on Nevi'im, the Yerushalmi, and the Targumim on Iyov, Mishlei, Tehillim, Rus and Divrei HaYamim, in public-domain texts, with every word that is not a plain translation of the pasuk in bold: what the Targum adds, and where it explains rather than translates. How each word is decided: [RULES.md](targumim-additions-in-bold/RULES.md). Made with the help of a resource from CAL, the Comprehensive Aramaic Lexicon ([cal.huc.edu](https://cal.huc.edu)). |
| Sofer Tanach (תנ״ך סופר) | [sofer-tanach](sofer-tanach) | Miqra according to the Masorah, with the corrections we made. One file per sefer. |
| Tanach in the printed tradition (נוסח הדפוסים) | [tanach-printed-tradition](tanach-printed-tradition) | The same text with the readings of the printed Chumashim, after the Minchas Shai, where they differ from the manuscripts. |
| Talmud Yerushalmi, Shekalim (ירושלמי שקלים) | [shekalim-vilna](shekalim-vilna) | The text of the Vilna Shas's page, checked word by word against two scans of it, abbreviations written out, punctuated, with nikud. |
| Talmud Yerushalmi in paragraphs (ירושלמי בפסקאות) | [yerushalmi-paragraphs](yerushalmi-paragraphs) | Where each halacha of all 39 masechtos divides into paragraphs (question, answer, the next opinion; in 27 of them found by a program), marked by the words around each place, in every free edition at Sefaria. |
| The Vilna Shas, line for line (צורת הדף, ש״ס וילנא) | [tzuras-hadaf-vilna](tzuras-hadaf-vilna) | What stands on every line of the classic Vilna daf: the Gemara, Rashi and Tosafos (the Rashbam, the Ran and the Mefaresh where the Vilna has them); and, in [sides](tzuras-hadaf-vilna/sides), what stands around them: Masores HaShas, Ein Mishpat, Torah Ohr, Gilyon HaShas, Hagahos HaBach, Rabbeinu Chananel and the other Rishonim. All 37 masechtos, 5,350 amudim. Its own format, not Sefaria's. |
| Rashi inside the Gemara (רש״י בתוך הגמרא) | [rashi-inline](rashi-inline) | The Talmud Bavli with Rashi woven between its words, each piece beside what it explains. All 36 masechtos that have Rashi, in two versions: corrected, with nikud (on Rashi by computer), and the Vilna's words. Placed by computer: some comments may stand in the wrong spot. [Read it here](https://soferbooks.com/daf/rashi). Its own format, not Sefaria's. |
| The Gemara's labels (תוויות לש״ס בבלי) | [gemara-labels](gemara-labels) | Every passage of the Talmud Bavli labelled: question, answer, difficulty and so on; Mishnah, beraisa (with parallels), memra or the Gemara itself; and the sages named, with generation and place. Computer generated; each label says whether it is sure. Its own format, not Sefaria's. |
| Sefer Kiddush, nusach Edot HaMizrach (ברכון נוסח עדות המזרח) | [sefer-kiddush-edot-hamizrach](sefer-kiddush-edot-hamizrach) | A birkon for Shabbos and Yom Tov: Kiddush, Birkas Hamazon, zemiros, Havdalah and the mishnayos for the meals. |
| Aderet Eliyahu on Nach (אדרת אליהו על נ״ך), the Gra | [aderet-eliyahu-on-nach](aderet-eliyahu-on-nach) | The Vilna 1871 text from Dicta's library, arranged by sefer, perek and pasuk. |
| Midrash Rabbah, Ibn Ezra and Rashbam from Daat, corrected (מדרש רבה, אבן עזרא ורשב״ם, מאתר דעת) | [daat-corrected](daat-corrected) | The texts of [Daat](https://www.daat.ac.il) with typing errors corrected; abbreviations written out and sources added in places. Midrash Rabbah on the Torah (five sefarim), Ibn Ezra on eleven sefarim of Nach, Rashbam on Shemos to Devarim. The texts are public domain (Vayikra, Bamidbar and Devarim Rabbah from Daat's own pages, the rest by way of Sefaria) and stay so: the licence below does not apply to this folder. Please credit Daat. |

## Drafts (טיוטות)

[ocr-drafts](ocr-drafts): some ninety files a program read from old printings - Hagahos HaBach, the Mordechai, Shitah Mekubetzes, Hagahos Maimoniyos,
Rabbeinu Yonah on Mishlei and others. **Not finished editions:** they have mistakes, and doubtful words are marked `[?]`.

## Licence

All except `daat-corrected` (public domain) are released under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/): free to share and adapt,
also commercially, with credit to "Sofer (soferbooks.com)" and under the same licence. The base texts are in the public domain, except Miqra according to the Masorah, Dicta's text of Aderet Eliyahu, the Gemara of the labels and of the Vilna Shas's lines (Wikisource, with parts of the commentaries), and the Gemara of Rashi inside the Gemara (Dicta and Wikisource, with Rashi on Sanhedrin),
which are themselves CC BY-SA. The Livorno 1842 text of Moreh BeEtzba and the Pressburg 1859 text of Avodat HaKodesh are in the public domain. The books are divided into the printed book's own simanim by their heading lines.

The nikud began as Dicta's Nakdan's (dicta.org.il), used with their permission, and was corrected by Sofer.

Corrections are welcome: open an issue, or write through the contact form on soferbooks.com.
