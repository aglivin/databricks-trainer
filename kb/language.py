import re

import snowballstemmer

STEMMERS = {
    "ru": snowballstemmer.stemmer("russian"),
    "en": snowballstemmer.stemmer("english"),
    "de": snowballstemmer.stemmer("german"),
}
STOPWORDS = {
    "ru": "а без был была были было быть в вам вас ваш вы где да для до его ее если есть еще же за и из или им их к "
    "как какая какие какой какую когда кто ли либо мне мы на над надо наш не него нет ни но ну о об он она они "
    "от по под почему при про с сам себя со так такое там то тогда того тоже только том тут ты у уже чем через "
    "что чтобы эта эти это этот я мой моя мои мою меня нужно можно делать сделать",
    "en": "a about am an and any are as at be been but by can could did do does for from get had has have how i if in "
    "into is it its me my no not of on or our should so some than that the their them then there these they this to "
    "was we were what when where which who why will with would you your",
    "de": "aber als am an auch auf aus bei bin bis da damit das dass dein dem den denn der des die dies diese dieser "
    "doch ein eine einem einen einer er es für hat habe haben ich ihr im in ist ja kann kein keine mal man mein meine "
    "mich mir mit nach nicht noch nur ob oder ohne sein sich sie sind so soll um und uns unser vom von vor wann warum "
    "was weil welche welcher welches wenn wer werden wie wir wird wo zu zum zur",
}
STOPWORD_SETS = {lang: frozenset(words.split()) for lang, words in STOPWORDS.items()}


def words_of(text: str) -> list[str]:
    return re.findall(r"\w+", text.lower())


def detect_language(text: str) -> str:
    if re.search(r"[а-яё]", text, re.IGNORECASE):
        return "ru"
    words = words_of(text)
    german = sum(word in STOPWORD_SETS["de"] for word in words) + bool(re.search(r"[äöüß]", text.lower()))
    english = sum(word in STOPWORD_SETS["en"] for word in words)
    return "de" if german > english else "en"


def search_prefixes(text: str) -> list[str]:
    lang = detect_language(text)
    prefixes = []
    for word in words_of(text):
        if word in STOPWORD_SETS[lang] or len(word) < 2:
            continue
        stemmer = STEMMERS["ru" if re.search(r"[а-яё]", word) else "de" if lang == "de" else "en"]
        stem = stemmer.stemWord(word)
        prefixes.append(stem if word.startswith(stem) and len(stem) > 2 else word)
    return list(dict.fromkeys(prefixes))


def fts_query(text: str) -> str:
    return " OR ".join(f'"{prefix}"*' if len(prefix) > 2 else f'"{prefix}"' for prefix in search_prefixes(text))
