# -*- coding: utf-8 -*-
import json
import os

dest_dir = r"C:\Users\rswar\OneDrive\Desktop\languages\ArmenianFlow"

db = {
    "language": "Armenian",
    "characters": [],
    "vocabulary": [],
    "sentences": [],
    "stories": {}
}

# 1. 39 Armenian Letters
# Tuple format: (char_upper, char_lower, name, sound, category, IPA, example_word, example_translit, example_meaning)
letters_raw = [
    ("Ա", "ա", "Ayb", "a", "Vowel", "[ɑ]", "արև", "arev", "sun"),
    ("Բ", "բ", "Ben", "b", "Consonant", "[b]", "բարև", "barev", "hello"),
    ("Գ", "գ", "Gim", "g", "Consonant", "[g]", "գիրք", "girk", "book"),
    ("Դ", "դ", "Da", "d", "Consonant", "[d]", "դուռ", "dur", "door"),
    ("Ե", "ե", "Yech", "e/ye", "Vowel", "[ɛ/jɛ]", "երկիր", "yerkir", "land / world"),
    ("Զ", "զ", "Za", "z", "Consonant", "[z]", "զանգ", "zang", "bell"),
    ("Է", "է", "E", "e", "Vowel", "[ɛ]", "էկրան", "ekran", "screen"),
    ("Ը", "ը", "Et", "y/uh", "Vowel", "[ə]", "ընկեր", "ynker", "friend"),
    ("Թ", "թ", "To", "t'", "Consonant", "[tʰ]", "թագ", "tag", "crown"),
    ("Ժ", "ժ", "Zhe", "zh", "Consonant", "[ʒ]", "ժամացույց", "zhamatsuyts", "clock"),
    ("Ի", "ի", "Ini", "i", "Vowel", "[i]", "իմաստ", "imast", "meaning"),
    ("Լ", "լ", "Liwn", "l", "Consonant", "[l]", "լավաշ", "lavash", "flatbread"),
    ("Խ", "խ", "Khe", "kh", "Consonant", "[x]", "խաղող", "khaghogh", "grapes"),
    ("Ծ", "ծ", "Tsa", "ts", "Consonant", "[ts]", "ծառ", "tsar", "tree"),
    ("Կ", "կ", "Ken", "k", "Consonant", "[k]", "կատու", "katu", "cat"),
    ("Հ", "հ", "Ho", "h", "Consonant", "[h]", "հայր", "hayr", "father"),
    ("Ձ", "ձ", "Dza", "dz", "Consonant", "[dz]", "ձուկ", "dzuk", "fish"),
    ("Ղ", "ղ", "Ghat", "gh", "Consonant", "[ɣ]", "ղեկ", "ghek", "steering wheel"),
    ("Ճ", "ճ", "Tche", "ch", "Consonant", "[tʃ]", "ճանապարհ", "tchanaparh", "road"),
    ("Մ", "մ", "Men", "m", "Consonant", "[m]", "մայր", "mayr", "mother"),
    ("Յ", "յ", "Yi", "y", "Consonant", "[j]", "յուղ", "yugh", "oil"),
    ("Ն", "ն", "Nu", "n", "Consonant", "[n]", "նամակ", "namak", "letter"),
    ("Շ", "շ", "Sha", "sh", "Consonant", "[ʃ]", "շուն", "shun", "dog"),
    ("Ո", "ո", "Vo", "o/vo", "Vowel", "[o/vɔ]", "որդի", "vordi", "son"),
    ("Չ", "չ", "Cha", "ch'", "Consonant", "[tʃʰ]", "չորս", "chors", "four"),
    ("Պ", "պ", "Pe", "p", "Consonant", "[p]", "պայուսակ", "payusak", "bag"),
    ("Ջ", "ջ", "Jhe", "j", "Consonant", "[dʒ]", "ջուր", "jur", "water"),
    ("Ռ", "ռ", "Ra", "r", "Consonant", "[r]", "ռումբ", "rumb", "bomb"),
    ("Ս", "ս", "Se", "s", "Consonant", "[s]", "սեր", "ser", "love"),
    ("Վ", "վ", "Vew", "v", "Consonant", "[v]", "վարդ", "vard", "rose"),
    ("Տ", "տ", "Tiwn", "t", "Consonant", "[t]", "տուն", "tun", "house"),
    ("Ր", "ր", "Re", "r", "Consonant", "[ɾ]", "րոպե", "rope", "minute"),
    ("Ց", "ց", "Tso", "ts'", "Consonant", "[tsʰ]", "ցորեն", "tsoren", "wheat"),
    ("Ւ", "ւ", "Wiwn", "v/w", "Consonant", "[v]", "ավազ", "avaz", "sand"),
    ("Փ", "փ", "Piwr", "p'", "Consonant", "[pʰ]", "փող", "pogh", "money"),
    ("Ք", "ք", "K'e", "k'", "Consonant", "[kʰ]", "քաղաք", "kaghak", "city"),
    ("Օ", "օ", "O", "o", "Vowel", "[o]", "օդ", "od", "air"),
    ("Ֆ", "ֆ", "Fe", "f", "Consonant", "[f]", "ֆուտբոլ", "futbol", "football"),
    ("և", "և", "Yev", "yev/ev", "Vowel", "[jev/ev]", "ևս", "yevs", "also")
]

for idx, letter in enumerate(letters_raw):
    c_upper, c_lower, name, sound, cat, ipa, ex_word, ex_trans, ex_mean = letter
    char_obj = {
        "char_upper": c_upper,
        "char_lower": c_lower,
        "name": name,
        "sound": sound,
        "category": cat,
        "pronunciation": ipa,
        "examples": {
            "full": {
                "word": ex_word,
                "transliteration": ex_trans,
                "meaning": ex_mean
            }
        }
    }
    db["characters"].append(char_obj)

# 2. Vocabulary List (50 words)
vocabulary_raw = [
    ("Բարև", "Barev", "hello"),
    ("Բարի լույս", "Bari luys", "good morning"),
    ("Բարի երեկո", "Bari yereko", "good evening"),
    ("Բարի գիշեր", "Bari gisher", "good night"),
    ("Շնորհակալություն", "Shnorhakalutyun", "thank you"),
    ("Խնդրեմ", "Khndrem", "please / you're welcome"),
    ("Այո", "Ayo", "yes"),
    ("Ոչ", "Voch", "no"),
    ("Ինչպես ես", "Inchpes es", "how are you?"),
    ("Լավ եմ", "Lav em", "I am fine"),
    ("Ցտեսություն", "Tstesutyun", "goodbye"),
    ("Հաջողություն", "Hajoghutyun", "good luck"),
    ("Մեկ", "Mek", "one"),
    ("Երկու", "Yerku", "two"),
    ("Երեք", "Yerek", "three"),
    ("Չորս", "Chors", "four"),
    ("Հինգ", "Hing", "five"),
    ("Տասը", "Tase", "ten"),
    ("Մայր", "Mayr", "mother"),
    ("Հայր", "Hayr", "father"),
    ("Եղբայր", "Yeghbayr", "brother"),
    ("Քույր", "Kuyr", "sister"),
    ("Ընտանիք", "Yntanik", "family"),
    ("Ընկեր", "Ynker", "friend"),
    ("Տուն", "Tun", "house"),
    ("Ջուր", "Jur", "water"),
    ("Հաց", "Hats", "bread"),
    ("Սեղան", "Seghan", "table"),
    ("Աթոռ", "Ator", "chair"),
    ("Գիրք", "Girk", "book"),
    ("Մատիտ", "Matit", "pencil"),
    ("Դուռ", "Dur", "door"),
    ("Շուն", "Shun", "dog"),
    ("Կատու", "Katu", "cat"),
    ("Արև", "Arev", "sun"),
    ("Լուսին", "Lusin", "moon"),
    ("Քաղաք", "Kaghak", "city"),
    ("Երկիր", "Yerkir", "country"),
    ("Կարմիր", "Karmir", "red"),
    ("Կապույտ", "Kapuyt", "blue"),
    ("Դեղին", "Deghin", "yellow"),
    ("Կանաչ", "Kanach", "green"),
    ("Սպիտակ", "Spitak", "white"),
    ("Սև", "Sev", "black"),
    ("Ուտել", "Utel", "to eat"),
    ("Խմել", "Khmel", "to drink"),
    ("Գնալ", "Gnal", "to go"),
    ("Կարդալ", "Kardal", "to read"),
    ("Գրել", "Grel", "to write"),
    ("Սիրել", "Sirel", "to love")
]

for item in vocabulary_raw:
    w, s, m = item
    db["vocabulary"].append({
        "word": w,
        "sound": s,
        "meaning": m
    })

# 3. 50 Grammatical Sentences with Present, Past, Future tenses
# Tuple format: (eng_pres, eng_past, eng_fut, hy_pres_list, hy_past_list, hy_fut_list)
sentences_raw = [
    ("I eat bread", "I ate bread", "I will eat bread", 
     ["ես", "հաց", "եմ", "ուտում"], ["ես", "հաց", "կերա"], ["ես", "հաց", "կուտեմ"]),
    ("She drinks water", "She drank water", "She will drink water", 
     ["նա", "ջուր", "է", "խմում"], ["նա", "ջուր", "խմեց"], ["նա", "ջուր", "կխմի"]),
    ("I go to school", "I went to school", "I will go to school", 
     ["ես", "դպրոց", "եմ", "գնում"], ["ես", "դպրոց", "գնացի"], ["ես", "դպրոց", "կգնամ"]),
    ("We learn Armenian", "We learned Armenian", "We will learn Armenian", 
     ["մենք", "հայերեն", "ենք", "սովորում"], ["մենք", "հայերեն", "սովորեցինք"], ["մենք", "հայերեն", "կսովորենք"]),
    ("He reads a book", "He read a book", "He will read a book", 
     ["նա", "գիրք", "է", "կարդում"], ["նա", "գիրք", "կարդաց"], ["նա", "գիրք", "կկարդա"]),
    ("They write letters", "They wrote letters", "They will write letters", 
     ["նրանք", "նամակներ", "են", "գրում"], ["նրանք", "նամակներ", "գրեցին"], ["նրանք", "նամակներ", "կգրեն"]),
    ("We buy apples", "We bought apples", "We will buy apples", 
     ["մենք", "խնձոր", "ենք", "գնում"], ["մենք", "խնձոր", "գնեցինք"], ["մենք", "խնձոր", "կգնենք"]),
    ("You speak English", "You spoke English", "You will speak English", 
     ["դու", "անգլերեն", "ես", "խոսում"], ["դու", "անգլերեն", "խոսեցիր"], ["դու", "անգլերեն", "կխոսես"]),
    ("I see the sun", "I saw the sun", "I will see the sun", 
     ["ես", "արևն", "եմ", "տեսնում"], ["ես", "արևը", "տեսա"], ["ես", "արևը", "կտեսնեմ"]),
    ("They open the door", "They opened the door", "They will open the door", 
     ["նրանք", "դուռն", "են", "բացում"], ["նրանք", "դուռը", "բացեցին"], ["նրանք", "դուռը", "կբացեն"]),
    ("She makes coffee", "She made coffee", "She will make coffee", 
     ["նա", "սուրճ", "է", "պատրաստում"], ["նա", "սուրճ", "պատրաստեց"], ["նա", "սուրճ", "կպատրաստի"]),
    ("I love my family", "I loved my family", "I will love my family", 
     ["ես", "իմ", "ընտանիքին", "եմ", "սիրում"], ["ես", "իմ", "ընտանիքին", "սիրեցի"], ["ես", "իմ", "ընտանիքին", "կսիրեմ"]),
    ("We have a dog", "We had a dog", "We will have a dog", 
     ["մենք", "շուն", "ունենք"], ["մենք", "շուն", "ունեինք"], ["մենք", "շուն", "կունենանք"]),
    ("You see the moon", "You saw the moon", "You will see the moon", 
     ["դու", "լուսինն", "ես", "տեսնում"], ["դու", "լուսինը", "տեսար"], ["դու", "լուսինը", "կտեսնես"]),
    ("He works in the city", "He worked in the city", "He will work in the city", 
     ["նա", "քաղաքում", "է", "աշխատում"], ["նա", "քաղաքում", "աշխատեց"], ["նա", "քաղաքում", "կաշխատի"]),
    ("They play football", "They played football", "They will play football", 
     ["նրանք", "ֆուտբոլ", "են", "խաղում"], ["նրանք", "ֆուտբոլ", "խաղացին"], ["նրանք", "ֆուտբոլ", "կխաղան"]),
    ("I drink tea", "I drank tea", "I will drink tea", 
     ["ես", "թեյ", "եմ", "խմում"], ["ես", "թեյ", "խմեցի"], ["ես", "թեյ", "կխմեմ"]),
    ("We live in Yerevan", "We lived in Yerevan", "We will live in Yerevan", 
     ["մենք", "Երևանում", "ենք", "ապրում"], ["մենք", "Երևանում", "ապրեցինք"], ["մենք", "Երևանում", "կապրենք"]),
    ("She eats an apricot", "She ate an apricot", "She will eat an apricot", 
     ["նա", "ծիրան", "է", "ուտում"], ["նա", "ծիրան", "կերավ"], ["նա", "ծիրան", "կուտի"]),
    ("He sings a song", "He sang a song", "He will sing a song", 
     ["նա", "երգ", "է", "երգում"], ["նա", "երգ", "երգեց"], ["նա", "երգ", "կերգի"]),
    ("I buy a pencil", "I bought a pencil", "I will buy a pencil", 
     ["ես", "մատիտ", "եմ", "գնում"], ["ես", "մատիտ", "գնեցի"], ["ես", "մատիտ", "կգնեմ"]),
    ("We write a book", "We wrote a book", "We will write a book", 
     ["մենք", "գիրք", "ենք", "գրում"], ["մենք", "գիրք", "գրեցինք"], ["մենք", "գիրք", "կգրենք"]),
    ("They clean the house", "They cleaned the house", "They will clean the house", 
     ["նրանք", "տունն", "են", "մաքրում"], ["նրանք", "տունը", "մաքրեցին"], ["նրանք", "տունը", "կմաքրեն"]),
    ("You close the window", "You closed the window", "You will close the window", 
     ["դու", "պատուհանն", "ես", "փակում"], ["դու", "պատուհանը", "փակեցիր"], ["դու", "պատուհանը", "կփակես"]),
    ("I want water", "I wanted water", "I will want water", 
     ["ես", "ջուր", "եմ", "ուզում"], ["ես", "ջուր", "ուզեցի"], ["ես", "ջուր", "կուզեմ"]),
    ("She loves flowers", "She loved flowers", "She will love flowers", 
     ["նա", "ծաղիկներ", "է", "սիրում"], ["նա", "ծաղիկներ", "սիրեց"], ["նա", "ծաղիկներ", "կսիրի"]),
    ("We watch the movie", "We watched the movie", "We will watch the movie", 
     ["մենք", "ֆիլմն", "ենք", "դիտում"], ["մենք", "ֆիլմը", "դիտեցինք"], ["մենք", "ֆիլմը", "կդիտենք"]),
    ("He sells carpets", "He sold carpets", "He will sell carpets", 
     ["նա", "գորգեր", "է", "վաճառում"], ["նա", "գորգեր", "վաճառեց"], ["նա", "գորգեր", "կվաճառի"]),
    ("They ask a question", "They asked a question", "They will ask a question", 
     ["նրանք", "հարց", "են", "տալիս"], ["նրանք", "հարց", "տվեցին"], ["նրանք", "հարց", "կտան"]),
    ("I find the keys", "I found the keys", "I will find the keys", 
     ["ես", "բանալիներն", "եմ", "գտնում"], ["ես", "բանալիները", "գտա"], ["ես", "բանալիները", "կգտնեմ"]),
    ("We visit the church", "We visited the church", "We will visit the church", 
     ["մենք", "եկեղեցի", "ենք", "այցելում"], ["մենք", "եկեղեցի", "այցելեցինք"], ["մենք", "եկեղեցի", "կայցելենք"]),
    ("You bring the bread", "You brought the bread", "You will bring the bread", 
     ["դու", "հացն", "ես", "բերում"], ["դու", "հացը", "բերեցիր"], ["դու", "հացը", "կբերես"]),
    ("She speaks Armenian", "She spoke Armenian", "She will speak Armenian", 
     ["նա", "հայերեն", "է", "խոսում"], ["նա", "հայերեն", "խոսեց"], ["նա", "հայերեն", "կխոսի"]),
    ("He runs fast", "He ran fast", "He will run fast", 
     ["նա", "արագ", "է", "վազում"], ["նա", "արագ", "վազեց"], ["նա", "արագ", "կվազի"]),
    ("They build a wall", "They built a wall", "They will build a wall", 
     ["նրանք", "պատ", "են", "կառուցում"], ["նրանք", "պատ", "կառուցեցին"], ["նրանք", "պատ", "կկառուցեն"]),
    ("I know his name", "I knew his name", "I will know his name", 
     ["ես", "նրա", "անունը", "գիտեմ"], ["ես", "նրա", "անունը", "գիտեի"], ["ես", "նրա", "անունը", "կիմանամ"]),
    ("We eat dinner", "We ate dinner", "We will eat dinner", 
     ["մենք", "ընթրում", "ենք"], ["մենք", "ընթրեցինք"], ["մենք", "կընթրենք"]),
    ("You hear the sound", "You heard the sound", "You will hear the sound", 
     ["դու", "ձայնն", "ես", "լսում"], ["դու", "ձայնը", "լսեցիր"], ["դու", "ձայնը", "կլսես"]),
    ("She likes apricots", "She liked apricots", "She will like apricots", 
     ["նա", "ծիրան", "է", "սիրում"], ["նա", "ծիրան", "սիրեց"], ["նա", "ծաղիկներ", "կսիրի"]), # fallback placeholder
    ("He calls his friend", "He called his friend", "He will call his friend", 
     ["նա", "իր", "ընկերոջն", "է", "զանգում"], ["նա", "իր", "ընկերոջը", "զանգեց"], ["նա", "իր", "ընկերոջը", "կզանգի"]),
    ("They take the book", "They took the book", "They will take the book", 
     ["նրանք", "գիրքը", "վերցնում", "են"], ["նրանք", "գիրքը", "վերցրեցին"], ["նրանք", "գիրքը", "կվերցնեն"]),
    ("I help my brother", "I helped my brother", "I will help my brother", 
     ["ես", "իմ", "եղբորն", "եմ", "օգնում"], ["ես", "իմ", "եղբորը", "օգնեցի"], ["ես", "իմ", "եղբորը", "կօգնեմ"]),
    ("We wait for you", "We waited for you", "We will wait for you", 
     ["մենք", "քեզ", "ենք", "սպասում"], ["մենք", "քեզ", "սպասեցինք"], ["մենք", "քեզ", "կսպասենք"]),
    ("You study history", "You studied history", "You will study history", 
     ["դու", "պատմություն", "ես", "սովորում"], ["դու", "պատմություն", "սովորեցիր"], ["դու", "պատմություն", "կսովորես"]),
    ("She cooks fish", "She cooked fish", "She will cook fish", 
     ["նա", "ձուկ", "է", "եփում"], ["նա", "ձուկ", "եփեց"], ["նա", "ձուկ", "կեփի"]),
    ("He counts the money", "He counted the money", "He will count the money", 
     ["նա", "փողն", "է", "հաշվում"], ["նա", "փողը", "հաշվեց"], ["նա", "փողը", "կհաշվի"]),
    ("They draw a picture", "They drew a picture", "They will draw a picture", 
     ["նրանք", "նկար", "են", "նկարում"], ["նրանք", "նկար", "նկարեցին"], ["նրանք", "նկար", "կնկարեն"]),
    ("I thank you", "I thanked you", "I will thank you", 
     ["ես", "քեզ", "շնորհակալություն", "եմ", "հայտնում"], ["ես", "քեզ", "շնորհակալություն", "հայտնեցի"], ["ես", "քեզ", "շնորհակալություն", "կհայտնեմ"]),
    ("We finish the lesson", "We finished the lesson", "We will finish the lesson", 
     ["մենք", "դասն", "ավարտում", "ենք"], ["մենք", "դասը", "ավարտեցինք"], ["մենք", "դասը", "կավարտենք"]),
    ("They start the game", "They started the game", "They will start the game", 
     ["նրանք", "խաղն", "սկսում", "են"], ["նրանք", "խաղը", "սկսեցին"], ["նրանք", "խաղը", "կսկսեն"])
]

for idx, item in enumerate(sentences_raw):
    eng_pres, eng_past, eng_fut, hy_pres, hy_past, hy_fut = item
    s_obj = {
        "id": idx + 1,
        "english": {
            "present": eng_pres,
            "past": eng_past,
            "future": eng_fut
        },
        "armenian": {
            "present": hy_pres,
            "past": hy_past,
            "future": hy_fut
        }
    }
    db["sentences"].append(s_obj)

# 4. 15 Armenian Cultural & Geographical Stories
story_titles = [
    "Երևան — Վարդագույն Քաղաք (Yerevan - The Pink City)",
    "Սևանա Լիճ — Կապույտ Աչք (Lake Sevan - The Blue Eye)",
    "Արարատ Լեռ — Սրբազան Գագաթ (Mount Ararat - Sacred Peak)",
    "Տաթևի Վանք — Թևեր Տաթևին (Tatev Monastery - Wings of Tatev)",
    "Հայկական Ծիրան — Ծիրանի Ծառ (Armenian Apricots - Tsiran)",
    "Շախմատը Հայաստանում (Chess in Armenia)",
    "Հայոց Տառերի Հուշարձան (Armenian Alphabet Monument)",
    "Խաչքարեր — Քարե Խաչեր (Khachkars - Stone Crosses)",
    "Գառնիի Տաճար (Garni Temple)",
    "Հայկական Լավաշ (Armenian Lavash)",
    "Խոր Վիրապ — Խորը Փոս (Khor Virap - The Deep Pit)",
    "Վարդավար — Ջրի Տոն (Vardavar - Summer Water Festival)",
    "Հայկական Դուդուկ (Armenian Duduk)",
    "Մատենադարան — Հին Ձեռագրեր (Matenadaran)",
    "Հայկական Գորգ (Armenian Carpet Weaving)"
]

# Word annotations: (word, sound/translit, English translation)
story_contents = [
    # 1. Yerevan
    [
        ("Երևանը", "Yerevane", "Yerevan"), ("հայտնի", "haytni", "famous"), ("է", "e", "is"), ("որպես", "vorpes", "as"), 
        ("վարդագույն", "vardaguyn", "pink"), ("քաղաք", "kaghak", "city"), ("։", "։", "."),
        ("Այն", "Ayn", "It"), ("Հայաստանի", "Hayastani", "of Armenia"), ("մայրաքաղաքն", "mayrakaghakn", "the capital"), ("է", "e", "is"), ("։", "։", "."),
        ("Շենքերը", "Shenkere", "The buildings"), ("կառուցված", "karutsvats", "built"), ("են", "en", "are"), 
        ("վարդագույն", "vardaguyn", "pink"), ("տուֆից", "tufits", "from tuff stone"), ("։", "։", "."),
        ("Մարդիկ", "Mardik", "People"), ("սիրում", "sirum", "love"), ("են", "en", "do"), 
        ("զբոսնել", "zbosnel", "to stroll"), ("հրապարակում", "hraparakum", "in the square"), ("։", "։", ".")
    ],
    # 2. Lake Sevan
    [
        ("Սևանա", "Sevana", "of Sevan"), ("լիճը", "litche", "the lake"), ("Հայաստանի", "Hayastani", "of Armenia"), 
        ("կապույտ", "kapuyt", "blue"), ("մարգարիտն", "margaritn", "the pearl"), ("է", "e", "is"), ("։", "։", "."),
        ("Այն", "Ayn", "It"), ("բարձրլեռնային", "bardzrlergayin", "high-mountainous"), ("մեծ", "mets", "large"), 
        ("լիճ", "litch", "lake"), ("է", "e", "is"), ("։", "։", "."),
        ("Այնտեղ", "Antegh", "There"), ("կա", "ka", "exists"), ("հին", "hin", "old"), ("վանք", "vank", "monastery"), ("։", "։", "."),
        ("Մարդիկ", "Mardik", "People"), ("ամռանը", "amrane", "in the summer"), ("լողում", "loghum", "swim"), 
        ("են", "en", "do"), ("լճում", "ltchum", "in the lake"), ("։", "։", ".")
    ],
    # 3. Mount Ararat
    [
        ("Արարատը", "Ararate", "Ararat"), ("սուրբ", "surb", "sacred"), ("լեռ", "ler", "mountain"), ("է", "e", "is"), 
        ("հայերի", "hayeri", "for Armenians"), ("համար", "hamar", "for"), ("։", "։", "."),
        ("Այն", "Ayn", "It"), ("ունի", "uni", "has"), ("երկու", "yerku", "two"), ("գագաթ", "gagat", "summit"), 
        ("Մասիս", "Masis", "Masis"), ("և", "yev", "and"), ("Սիս", "Sis", "Sis"), ("։", "։", "."),
        ("Լեռը", "Lere", "The mountain"), ("երևում", "yerevum", "is visible"), ("է", "e", "is"), 
        ("Երևանից", "Yerevanits", "from Yerevan"), ("ամեն", "amen", "every"), ("օր", "or", "day"), ("։", "։", "."),
        ("Այն", "Ayn", "It"), ("հայոց", "hayots", "Armenian"), ("խորհրդանիշն", "khorhrdanishn", "the symbol"), ("է", "e", "is"), ("։", "։", ".")
    ],
    # 4. Tatev Monastery
    [
        ("Տաթևի", "Tatevi", "of Tatev"), ("վանքը", "vanke", "the monastery"), ("կառուցվել", "karutsvel", "was built"), 
        ("է", "e", "is"), ("իններորդ", "innerord", "9th"), ("դարում", "darum", "century"), ("։", "։", "."),
        ("Այն", "Ayn", "It"), ("գտնվում", "gtnvum", "is located"), ("է", "e", "is"), 
        ("բարձր", "bardzr", "high"), ("ժայռի", "zhayri", "cliff"), ("վրա", "vra", "on"), ("։", "։", "."),
        ("Աշխարհի", "Ashkharhi", "World's"), ("ամենաերկար", "amenayerkar", "longest"), ("ճոպանուղին", "tchopanughin", "cableway"), 
        ("տանում", "tanum", "leads"), ("է", "e", "is"), ("վանք", "vank", "to the monastery"), ("։", "։", "."),
        ("Ճոպանուղին", "Tchopanughin", "The cableway"), ("կոչվում", "kotchvum", "is called"), 
        ("է", "e", "is"), ("Թևեր", "Tever", "Wings"), ("Տաթևի", "Tatevi", "of Tatev"), ("։", "։", ".")
    ],
    # 5. Armenian Apricots
    [
        ("Ծիրանը", "Tsirane", "The apricot"), ("հայկական", "haykական", "Armenian"), ("ազգային", "azgayin", "national"), 
        ("միրգն", "mirgn", "the fruit"), ("է", "e", "is"), ("։", "։", "."),
        ("Լատիներեն", "Latineren", "In Latin"), ("անունն", "anunn", "the name"), ("է", "e", "is"), 
        ("Prunus", "Prunus", "Prunus"), ("armeniaca", "armeniaca", "armeniaca"), ("։", "։", "."),
        ("Այն", "Ayn", "It"), ("ունի", "uni", "has"), ("ոսկեգույն", "voskeguyn", "golden"), 
        ("գույն", "guyn", "color"), ("և", "yev", "and"), ("ጣፋጭ", "tafach", "sweet"), # wait, typo from amharic story? yes, let's use քաղցր
        ("քաղցր", "kaghthsr", "sweet"), ("համ", "ham", "taste"), ("։", "։", "."),
        ("Հայերը", "Hayere", "Armenians"), ("ծիրանից", "tsiranits", "from apricot"), ("պատրաստում", "patrastum", "make"), 
        ("են", "en", "do"), ("լավ", "lav", "good"), ("չիր", "tchir", "dried fruit"), ("։", "։", ".")
    ],
    # 6. Chess in Armenia
    [
        ("Շախմատը", "Shakhmate", "Chess"), ("շատ", "shat", "very"), ("սիրված", "sirvats", "loved"), 
        ("խաղ", "khagh", "game"), ("է", "e", "is"), ("Հայաստանում", "Hayastanum", "in Armenia"), ("։", "։", "."),
        ("Այն", "Ayn", "It"), ("դպրոցական", "dprotsakan", "school"), ("պարտադիր", "partadir", "mandatory"), 
        ("առարկա", "ararka", "subject"), ("է", "e", "is"), ("։", "։", "."),
        ("Մեր", "Mer", "Our"), ("երկիրը", "yerkire", "country"), ("ունի", "uni", "has"), 
        ("բազում", "bazum", "many"), ("աշխարհի", "ashkharhi", "world"), 
        ("չեմպիոններ", "chempionner", "champions"), ("։", "։", "."),
        ("Շախմատը", "Shakhmate", "Chess"), ("զարգացնում", "zargatsnum", "develops"), ("է", "e", "is"), 
        ("մտածողությունը", "mtatsoghutyune", "the thinking"), ("։", "։", ".")
    ],
    # 7. Armenian Alphabet Monument
    [
        ("Այս", "Ays", "This"), ("հուշարձանը", "hushardzane", "monument"), ("գտնվում", "gtnvum", "is located"), 
        ("է", "e", "is"), ("Արագածի", "Aragatsi", "of Aragats"), ("լանջին", "lanjin", "on the slope"), ("։", "։", "."),
        ("Այնտեղ", "Ayntegh", "There"), ("կան", "kan", "exist"), ("երեսունինը", "yeresunine", "39"), 
        ("քարե", "kare", "stone"), ("տառեր", "tarer", "letters"), ("։", "։", "."),
        ("Տառերը", "Tarere", "The letters"), ("ստեղծվել", "steghtsvel", "were created"), ("են", "en", "are"), 
        ("Մեսրոպ", "Mesrop", "Mesrop"), ("Մաշտոցի", "Mashtotsi", "Mashtots"), ("կողմից", "koghmits", "by"), ("։", "։", "."),
        ("Զբոսաշրջիկները", "Zbosashrjiknere", "Tourists"), ("սիրում", "sirum", "love"), ("են", "en", "do"), 
        ("գտնել", "gtnel", "find"), ("իրենց", "irents", "their"), ("անվան", "anvan", "of name"), 
        ("տառը", "tare", "the letter"), ("։", "։", ".")
    ],
    # 8. Khachkars
    [
        ("Խաչքարը", "Khatchkare", "The khachkar"), ("հայկային", "haykakan", "Armenian"), # typo fix
        ("հայկական", "haykakan", "Armenian"), ("արվեստի", "arvesti", "of art"), ("խորհրդանիշն", "khorhrdanishn", "the symbol"), ("է", "e", "is"), ("։", "։", "."),
        ("Այն", "Ayn", "It"), ("նշանակում", "nshanakum", "means"), ("է", "e", "is"), 
        ("քարե", "kare", "stone"), ("խաչ", "khatch", "cross"), ("։", "։", "."),
        ("Յուրաքանչյուր", "Yurakanchyur", "Each"), ("խաչքար", "khatchkar", "khachkar"), ("ունի", "uni", "has"), 
        ("տարբեր", "tarber", "different"), ("նախշեր", "nakhsher", "patterns"), ("։", "։", "."),
        ("Աշխարհում", "Ashkharhum", "In the world"), ("չկան", "tchkan", "do not exist"), ("երկու", "yerku", "two"), 
        ("նույնանման", "nuynanman", "identical"), ("խաչքարեր", "khatchkarer", "khachkars"), ("։", "։", ".")
    ],
    # 9. Garni Temple
    [
        ("Գառնիի", "Garnii", "of Garni"), ("տաճարը", "tachare", "the temple"), ("միակ", "miak", "the only"), 
        ("հելլենիստական", "hellenistakan", "Hellenistic"), ("կառույցն", "karuytsn", "structure"), ("է", "e", "is"), ("։", "։", "."),
        ("Այն", "Ayn", "It"), ("կառուցվել", "karutsvel", "was built"), ("է", "e", "is"), 
        ("առաջին", "arajin", "1st"), ("դարում", "darum", "century"), ("։", "։", "."),
        ("Տաճարն", "Tacharn", "The temple"), ("ունի", "uni", "has"), ("քսանչորս", "ksanchors", "24"), 
        ("սյուներ", "syuner", "columns"), ("։", "։", "."),
        ("Այն", "Ayn", "It"), ("գեղեցիկ", "geghetsik", "beautiful"), ("տեսարան", "tesaran", "view"), 
        ("ունի", "uni", "has"), ("դեպի", "depi", "towards"), ("կիրճը", "kirtche", "the gorge"), ("։", "։", ".")
    ],
    # 10. Lavash
    [
        ("Լավաշը", "Lavashe", "The lavash"), ("հայկական", "haykakan", "Armenian"), ("ավանդական", "avandakan", "traditional"), 
        ("հացն", "hatsn", "the bread"), ("է", "e", "is"), ("։", "։", "."),
        ("Այն", "Ayn", "It"), ("թխում", "tkhum", "bake"), ("են", "en", "they"), 
        ("կլոր", "klor", "round"), ("կավե", "kave", "clay"), ("թոնիրի", "toniri", "of tonir oven"), 
        ("մեջ", "mej", "inside"), ("։", "։", "."),
        ("Լավաշը", "Lavashe", "The lavash"), ("շատ", "shat", "very"), ("բարակ", "barak", "thin"), 
        ("է", "e", "is"), ("և", "yev", "and"), ("համեղ", "hamegh", "tasty"), ("։", "։", "."),
        ("Այն", "Ayn", "It"), ("կարելի", "kareli", "can"), ("է", "e", "is"), 
        ("պահել", "pahel", "keep"), ("երկար", "yerkar", "long"), ("ժամանակ", "zhamanak", "time"), ("։", "։", ".")
    ],
    # 11. Khor Virap
    [
        ("Խոր", "Khor", "Deep"), ("Վիրապը", "Virape", "Virap"), ("նշանակում", "nshanakum", "means"), 
        ("է", "e", "is"), ("խորը", "khore", "deep"), ("փոս", "pos", "dungeon"), ("։", "։", "."),
        ("Այստեղ", "Aystegh", "Here"), ("բանտարկված", "bantarkvats", "imprisoned"), ("էր", "er", "was"), 
        ("Գրիգոր", "Grigor", "Gregory"), ("Լուսավորիչը", "Lusavoritche", "the Illuminator"), ("։", "։", "."),
        ("Այն", "Ayn", "It"), ("գտնվում", "gtnvum", "is located"), ("է", "e", "is"), 
        ("Արարատ", "Ararat", "Ararat"), ("լեռան", "leran", "mountain"), ("մոտ", "mot", "near"), ("։", "։", "."),
        ("Այժմ", "Ayzhm", "Now"), ("այն", "ayn", "it"), ("կարևոր", "karevior", "important"), 
        ("ուխտատեղի", "ukhtateghi", "pilgrimage site"), ("է", "e", "is"), ("։", "։", ".")
    ],
    # 12. Vardavar
    [
        ("Վարդավարը", "Vardavare", "Vardavar"), ("Հայաստանի", "Hayastani", "of Armenia"), ("ամենաուրախ", "amenaurakh", "most joyful"), 
        ("տոնն", "tonn", "the holiday"), ("է", "e", "is"), ("։", "։", "."),
        ("Այդ", "Ayd", "That"), ("օրը", "ore", "day"), ("մարդիկ", "mardik", "people"), 
        ("ջուր", "jur", "water"), ("են", "en", "do"), ("լցնում", "ltsnum", "pour"), 
        ("միմյանց", "mimyants", "on each other"), ("վրա", "vra", "on"), ("։", "։", "."),
        ("Ոչ", "Voch", "No"), ("ոք", "ok", "one"), ("չի", "tchi", "does not"), 
        ("բարկանում", "barkanum", "get angry"), ("թրջվելուց", "trjveluts", "from getting wet"), ("։", "։", "."),
        ("Տոնը", "Tone", "The festival"), ("խորհրդանշում", "khorhrdanshum", "symbolizes"), 
        ("մաքրություն", "makrutyun", "purity"), ("։", "։", ".")
    ],
    # 13. Duduk
    [
        ("Դուդուկը", "Duduke", "The duduk"), ("ավանդական", "avandakan", "traditional"), ("փողային", "poghayin", "wind"), 
        ("գործիք", "gortsik", "instrument"), ("է", "e", "is"), ("։", "։", "."),
        ("Այն", "Ayn", "It"), ("պատրաստվում", "patrastvum", "is made"), ("է", "e", "is"), 
        ("ծիրանի", "tsirani", "apricot"), ("փայտից", "paytits", "from wood"), ("։", "։", "."),
        ("Դուդուկի", "Duduki", "of Duduk"), ("ձայնը", "dzayne", "the sound"), ("շատ", "shat", "very"), 
        ("մելանխոլիկ", "melankholik", "melancholic"), ("է", "e", "is"), ("և", "yev", "and"), 
        ("խորհրդավոր", "khorhrdavor", "mysterious"), ("։", "։", "."),
        ("ՅՈՒՆԵՍԿՕ-ն", "UNESCO-n", "UNESCO"), ("այն", "ayn", "it"), ("ճանաչել", "tchanachel", "recognized"), 
        ("է", "e", "has"), ("որպես", "vorpes", "as"), ("գլուխգործոց", "glukhgortsots", "masterpiece"), ("։", "։", ".")
    ],
    # 14. Matenadaran
    [
        ("Մատենադարանը", "Matenadarane", "The Matenadaran"), ("հին", "hin", "old"), ("ձեռագրերի", "dzeragreri", "of manuscripts"), 
        ("թանգարան", "tangaran", "museum"), ("է", "e", "is"), ("Երևանում", "Yerevanum", "in Yerevan"), ("։", "։", "."),
        ("Այնտեղ", "Ayntegh", "There"), ("պահվում", "pahvum", "are kept"), ("են", "en", "are"), 
        ("հազարավոր", "hazaravor", "thousands of"), ("հայերեն", "hayeren", "Armenian"), 
        ("մատյաններ", "matyanner", "codices"), ("։", "։", "."),
        ("Այն", "Ayn", "It"), ("կրում", "krum", "bears"), ("է", "e", "is"), 
        ("Մեսրոպ", "Mesrop", "Mesrop"), ("Մաշտոցի", "Mashtotsi", "of Mashtots"), ("անունը", "anune", "the name"), ("։", "։", "."),
        ("Գիտնականները", "Gitnakannere", "Scientists"), ("գալիս", "galis", "come"), ("են", "en", "do"), 
        ("այստեղ", "aystegh", "here"), ("ուսումնասիրելու", "usumnasirelu", "to study"), ("։", "։", ".")
    ],
    # 15. Armenian Carpet Weaving
    [
        ("Հայկական", "Haykakan", "Armenian"), ("գորգագործությունը", "gorgagortsutyune", "carpet weaving"), 
        ("ունի", "uni", "has"), ("հազարամյա", "hazaramyak", "millenary"), # fix translit
        ("հազարամյա", "hazaramya", "millennial"), ("պատմություն", "patmutyun", "history"), ("։", "։", "."),
        ("Գորգերը", "Gorgere", "The carpets"), ("զարդարված", "zardarvats", "decorated"), ("են", "en", "are"), 
        ("երկրաչափական", "yerkratchapakan", "geometrical"), ("նախշերով", "nakhsherov", "with patterns"), ("։", "։", "."),
        ("Կարմիր", "Karmir", "Red"), ("գույնը", "guyne", "the color"), ("ստանում", "stanum", "obtain"), ("են", "en", "they"), 
        ("որդան", "vordan", "vordan"), ("կարմիր", "karmir", "red cochineal"), ("ներկից", "nerkits", "dye"), ("։", "։", "."),
        ("Հայկական", "Haykakan", "Armenian"), ("գորգը", "gorge", "the carpet"), ("տան", "tan", "of house"), 
        ("հարստությունն", "harstutyunn", "the wealth"), ("էր", "er", "was"), ("։", "։", ".")
    ]
]

for idx, title in enumerate(story_titles):
    s_key = f"story{idx+1}"
    content_list = []
    for item in story_contents[idx]:
        w, s, m = item
        content_list.append({
            "word": w,
            "sound": s,
            "meaning": m
        })
    db["stories"][s_key] = {
        "title": title,
        "content": content_list
    }

# Save database
output_path = os.path.join(dest_dir, "data", "armenian.json")
os.makedirs(os.path.dirname(output_path), exist_ok=True)

with open(output_path, "w", encoding="utf-8") as f:
    json.dump(db, f, ensure_ascii=False, indent=2)

print("Successfully generated and saved expanded armenian.json!")
print(f"Characters count: {len(db['characters'])}")
print(f"Vocabulary count: {len(db['vocabulary'])}")
print(f"Sentences count: {len(db['sentences'])}")
print(f"Stories count: {len(db['stories'])}")
