# Talmud Yerushalmi in paragraphs (ירושלמי בפסקאות)

Where each halacha of the Yerushalmi divides into paragraphs: question, answer, the next opinion. All 39 masechtos.
In twelve (Berakhot, Peah, Shekalim, Yoma, Sukkah, Rosh Hashanah, Beitzah, Taanit, Megillah, Moed Katan, Chagigah,
Sanhedrin) the places were set by people. In the other 27 a program that learned from those twelve found them
(`"found_by": "program"`): tried on masechtos it had not seen, 84% of its places were theirs and it found 78% of theirs.
The divisions follow the flow of the text: where a question, an answer or another opinion begins.

One file per masechta. `cuts` gives, for each of Sefaria's segments ("perek:halacha:segment"), the places a new
paragraph begins, each as the 4 words before it (`b`) and the 5 words after it (`a`) in the text named by `from`.
`editions` gives the same places as found in each other edition at Sefaria (by its versionTitle), whose spelling and
wording differ (`found_in`: how many of the places were found in each).
