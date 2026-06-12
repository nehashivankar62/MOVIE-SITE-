#!/usr/bin/env python3
"""Cast/crew data batch 1: movies 1-60"""

data = {
"all-about-my-wife": {
    "runtime": 117,
    "cast": [{"name": "Im Soo-jung", "role": "Jung-in"}, {"name": "Lee Sun-kyun", "role": "Sung-hyun"}, {"name": "Ryu Seung-ryong", "role": "Doo-hyun"}, {"name": "Song Ji-hyo", "role": "Ji-young"}, {"name": "Moon So-ri", "role": "Cameo"}],
    "crew": {"writer": "Min Kyu-dong", "cinematographer": "Kim Hyun-seok", "editor": "Kim Sang-bum", "composer": "Mowg", "producer": "Oh Jung-wan"},
    "studios": ["Showbox", "Zip Cinema"],
    "country": ["South Korea"],
    "streamingOn": [{"platform": "Viki", "type": "Subscription"}]
},
"shawshank-redemption": {
    "runtime": 142,
    "cast": [{"name": "Tim Robbins", "role": "Andy Dufresne"}, {"name": "Morgan Freeman", "role": "Ellis Boyd 'Red' Redding"}, {"name": "Bob Gunton", "role": "Warden Norton"}, {"name": "William Sadler", "role": "Heywood"}, {"name": "Clancy Brown", "role": "Captain Hadley"}, {"name": "James Whitmore", "role": "Brooks Hatlen"}],
    "crew": {"writer": "Frank Darabont", "cinematographer": "Roger Deakins", "editor": "Richard Francis-Bruce", "composer": "Thomas Newman", "producer": "Niki Marvin"},
    "studios": ["Castle Rock Entertainment"],
    "country": ["USA"],
    "streamingOn": [{"platform": "Max", "type": "Subscription"}, {"platform": "Netflix", "type": "Subscription"}]
},
"the-godfather": {
    "runtime": 175,
    "cast": [{"name": "Marlon Brando", "role": "Vito Corleone"}, {"name": "Al Pacino", "role": "Michael Corleone"}, {"name": "James Caan", "role": "Sonny Corleone"}, {"name": "Robert Duvall", "role": "Tom Hagen"}, {"name": "Diane Keaton", "role": "Kay Adams"}, {"name": "Talia Shire", "role": "Connie Corleone"}],
    "crew": {"writer": "Mario Puzo & Francis Ford Coppola", "cinematographer": "Gordon Willis", "editor": "William Reynolds & Peter Zinner", "composer": "Nino Rota", "producer": "Albert S. Ruddy"},
    "studios": ["Paramount Pictures"],
    "country": ["USA"],
    "streamingOn": [{"platform": "Paramount+", "type": "Subscription"}, {"platform": "Prime Video", "type": "Rent/Buy"}]
},
"seven-samurai": {
    "runtime": 207,
    "cast": [{"name": "Takashi Shimura", "role": "Kambei Shimada"}, {"name": "Toshiro Mifune", "role": "Kikuchiyo"}, {"name": "Yoshio Inaba", "role": "Gorobei"}, {"name": "Seiji Miyaguchi", "role": "Kyuzo"}, {"name": "Minoru Chiaki", "role": "Heihachi"}, {"name": "Daisuke Kato", "role": "Shichiroji"}],
    "crew": {"writer": "Akira Kurosawa & Shinobu Hashimoto & Hideo Oguni", "cinematographer": "Asakazu Nakai", "editor": "Akira Kurosawa", "composer": "Fumio Hayasaka", "producer": "Sojiro Motoki"},
    "studios": ["Toho"],
    "country": ["Japan"],
    "streamingOn": [{"platform": "Criterion Channel", "type": "Subscription"}, {"platform": "HBO Max", "type": "Rent/Buy"}]
},
"come-and-see": {
    "runtime": 142,
    "cast": [{"name": "Aleksei Kravchenko", "role": "Florya Gaishun"}, {"name": "Olga Mironova", "role": "Glasha"}, {"name": "Liubomiras Laucevicius", "role": "Kosach"}, {"name": "Vladas Bagdonas", "role": "Roubej"}, {"name": "Jüri Lumiste", "role": "Yaska"}],
    "crew": {"writer": "Elem Klimov & Ales Adamovich", "cinematographer": "Aleksei Rodionov", "editor": "Valeriya Belova", "composer": "Oleg Yanchenko", "producer": "Elem Klimov"},
    "studios": ["Mosfilm", "Belarusfilm"],
    "country": ["Soviet Union"],
    "streamingOn": [{"platform": "Criterion Channel", "type": "Subscription"}, {"platform": "MUBI", "type": "Subscription"}]
},
"city-of-god": {
    "runtime": 130,
    "cast": [{"name": "Alexandre Rodrigues", "role": "Rocket"}, {"name": "Leandro Firmino", "role": "Li'l Zé"}, {"name": "Phellipe Haagensen", "role": "Bené"}, {"name": "Douglas Silva", "role": "Li'l Dice"}, {"name": "Jonathan Haagensen", "role": "Shaggy"}, {"name": "Seu Jorge", "role": "Mané Galinha"}],
    "crew": {"writer": "Bráulio Mantovani", "cinematographer": "César Charlone", "editor": "Daniel Rezende", "composer": "Ed Côrtes & Antonio Pinto", "producer": "Andrea Barata Ribeiro & Mauricio Andrade Ramos"},
    "studios": ["O2 Filmes", "VideoFilmes"],
    "country": ["Brazil"],
    "streamingOn": [{"platform": "Netflix", "type": "Subscription"}, {"platform": "Prime Video", "type": "Rent/Buy"}]
},
"lord-of-the-rings-return-of-the-king": {
    "runtime": 201,
    "cast": [{"name": "Elijah Wood", "role": "Frodo Baggins"}, {"name": "Ian McKellen", "role": "Gandalf"}, {"name": "Viggo Mortensen", "role": "Aragorn"}, {"name": "Sean Astin", "role": "Samwise Gamgee"}, {"name": "Andy Serkis", "role": "Gollum"}, {"name": "Orlando Bloom", "role": "Legolas"}],
    "crew": {"writer": "Fran Walsh & Philippa Boyens & Peter Jackson", "cinematographer": "Andrew Lesnie", "editor": "Jamie Selkirk", "composer": "Howard Shore", "producer": "Barrie M. Osborne & Fran Walsh & Peter Jackson"},
    "studios": ["New Line Cinema", "WingNut Films"],
    "country": ["New Zealand", "USA"],
    "streamingOn": [{"platform": "Max", "type": "Subscription"}, {"platform": "Prime Video", "type": "Rent/Buy"}]
},
"schindlers-list": {
    "runtime": 195,
    "cast": [{"name": "Liam Neeson", "role": "Oskar Schindler"}, {"name": "Ben Kingsley", "role": "Itzhak Stern"}, {"name": "Ralph Fiennes", "role": "Amon Göth"}, {"name": "Caroline Goodall", "role": "Emilie Schindler"}, {"name": "Jonathan Sagall", "role": "Poldek Pfefferberg"}, {"name": "Embeth Davidtz", "role": "Helen Hirsch"}],
    "crew": {"writer": "Steven Zaillian", "cinematographer": "Janusz Kamiński", "editor": "Michael Kahn", "composer": "John Williams", "producer": "Steven Spielberg & Gerald R. Molen & Branko Lustig"},
    "studios": ["Universal Pictures", "Amblin Entertainment"],
    "country": ["USA"],
    "streamingOn": [{"platform": "Peacock", "type": "Subscription"}, {"platform": "Prime Video", "type": "Rent/Buy"}]
},
"the-dark-knight": {
    "runtime": 152,
    "cast": [{"name": "Christian Bale", "role": "Bruce Wayne / Batman"}, {"name": "Heath Ledger", "role": "The Joker"}, {"name": "Aaron Eckhart", "role": "Harvey Dent"}, {"name": "Michael Caine", "role": "Alfred"}, {"name": "Maggie Gyllenhaal", "role": "Rachel Dawes"}, {"name": "Gary Oldman", "role": "Lt. Jim Gordon"}],
    "crew": {"writer": "Jonathan Nolan & Christopher Nolan", "cinematographer": "Wally Pfister", "editor": "Lee Smith", "composer": "Hans Zimmer & James Newton Howard", "producer": "Emma Thomas & Christopher Nolan & Charles Roven"},
    "studios": ["Warner Bros.", "Legendary Pictures", "Syncopy"],
    "country": ["USA", "UK"],
    "streamingOn": [{"platform": "Max", "type": "Subscription"}, {"platform": "Netflix", "type": "Subscription"}]
},
"cinema-paradiso": {
    "runtime": 155,
    "cast": [{"name": "Philippe Noiret", "role": "Alfredo"}, {"name": "Jacques Perrin", "role": "Salvatore as Adult"}, {"name": "Salvatore Cascio", "role": "Salvatore as Child"}, {"name": "Marco Leonardi", "role": "Salvatore as Teen"}, {"name": "Agnese Nano", "role": "Elena"}, {"name": "Enzo Cannavale", "role": "Spaccafico"}],
    "crew": {"writer": "Giuseppe Tornatore", "cinematographer": "Blasco Giurato", "editor": "Mario Morra", "composer": "Ennio Morricone", "producer": "Franco Cristaldi"},
    "studios": ["Cristaldifilm", "RAI"],
    "country": ["Italy", "France"],
    "streamingOn": [{"platform": "Criterion Channel", "type": "Subscription"}, {"platform": "Prime Video", "type": "Rent/Buy"}]
},
"grave-of-the-fireflies": {
    "runtime": 89,
    "cast": [{"name": "Tsutomu Tatsumi", "role": "Seita (voice)"}, {"name": "Ayano Shiraishi", "role": "Setsuko (voice)"}, {"name": "Akemi Yamaguchi", "role": "Mother (voice)"}, {"name": "Yoshiko Shinohara", "role": "Aunt (voice)"}],
    "crew": {"writer": "Isao Takahata", "cinematographer": "Nobuo Koyama", "editor": "Takeshi Seyama", "composer": "Michio Mamiya", "producer": "Ryoichi Sato"},
    "studios": ["Studio Ghibli"],
    "country": ["Japan"],
    "streamingOn": [{"platform": "Max", "type": "Subscription"}, {"platform": "Prime Video", "type": "Rent/Buy"}]
},
"pather-panchali": {
    "runtime": 125,
    "cast": [{"name": "Kanu Bannerjee", "role": "Harihar Ray"}, {"name": "Karuna Bannerjee", "role": "Sarbajaya Ray"}, {"name": "Subir Banerjee", "role": "Apu"}, {"name": "Uma Das Gupta", "role": "Durga (older)"}, {"name": "Chunibala Devi", "role": "Indir Thakrun"}],
    "crew": {"writer": "Satyajit Ray", "cinematographer": "Subrata Mitra", "editor": "Dulal Dutta", "composer": "Ravi Shankar", "producer": "Government of West Bengal"},
    "studios": ["Government of West Bengal"],
    "country": ["India"],
    "streamingOn": [{"platform": "Criterion Channel", "type": "Subscription"}, {"platform": "MUBI", "type": "Subscription"}]
},
"aparajito": {
    "runtime": 110,
    "cast": [{"name": "Kanu Bannerjee", "role": "Harihar Ray"}, {"name": "Karuna Bannerjee", "role": "Sarbajaya Ray"}, {"name": "Pinaki Sen Gupta", "role": "Apu (young)"}, {"name": "Smaran Ghosal", "role": "Apu (adolescent)"}, {"name": "Ramani Sen Gupta", "role": "Uncle"}],
    "crew": {"writer": "Satyajit Ray", "cinematographer": "Subrata Mitra", "editor": "Dulal Dutta", "composer": "Ravi Shankar", "producer": "Satyajit Ray"},
    "studios": ["Epic Films"],
    "country": ["India"],
    "streamingOn": [{"platform": "Criterion Channel", "type": "Subscription"}, {"platform": "MUBI", "type": "Subscription"}]
},
"the-world-of-apu": {
    "runtime": 106,
    "cast": [{"name": "Soumitra Chatterjee", "role": "Apu"}, {"name": "Sharmila Tagore", "role": "Aparna"}, {"name": "Shapan Mukherjee", "role": "Pulu"}, {"name": "S. Aloke Chakravarty", "role": "Kajal"}],
    "crew": {"writer": "Satyajit Ray", "cinematographer": "Subrata Mitra", "editor": "Dulal Dutta", "composer": "Ravi Shankar", "producer": "Satyajit Ray"},
    "studios": ["Satyajit Ray Productions"],
    "country": ["India"],
    "streamingOn": [{"platform": "Criterion Channel", "type": "Subscription"}, {"platform": "MUBI", "type": "Subscription"}]
},
"devi": {
    "runtime": 93,
    "cast": [{"name": "Sharmila Tagore", "role": "Doyamoyee"}, {"name": "Soumitra Chatterjee", "role": "Umaprasad"}, {"name": "Chhabi Biswas", "role": "Kalikinkar Roy"}, {"name": "Purnendu Mukherjee", "role": "Taraprasad"}, {"name": "Karuna Bannerjee", "role": "Harasundari"}],
    "crew": {"writer": "Satyajit Ray", "cinematographer": "Subrata Mitra", "editor": "Dulal Dutta", "composer": "Ali Akbar Khan", "producer": "Satyajit Ray"},
    "studios": ["Satyajit Ray Productions"],
    "country": ["India"],
    "streamingOn": [{"platform": "Criterion Channel", "type": "Subscription"}, {"platform": "MUBI", "type": "Subscription"}]
},
"kanchenjungha": {
    "runtime": 102,
    "cast": [{"name": "Chhabi Biswas", "role": "Indranath Roy"}, {"name": "Karuna Bannerjee", "role": "Labanya"}, {"name": "Anil Chatterjee", "role": "Anil"}, {"name": "Subrata Sen", "role": "Shankar"}, {"name": "Sibani Singh", "role": "Monisha"}],
    "crew": {"writer": "Satyajit Ray", "cinematographer": "Subrata Mitra", "editor": "Dulal Dutta", "composer": "Satyajit Ray", "producer": "N.C. Sippy"},
    "studios": ["N.C. Sippy Productions"],
    "country": ["India"],
    "streamingOn": [{"platform": "Criterion Channel", "type": "Subscription"}, {"platform": "MUBI", "type": "Subscription"}]
},
"charulata": {
    "runtime": 117,
    "cast": [{"name": "Soumitra Chatterjee", "role": "Amal"}, {"name": "Madhabi Mukherjee", "role": "Charulata"}, {"name": "Sailen Mukherjee", "role": "Bhupati"}, {"name": "Shyamal Ghosal", "role": "Umapada"}],
    "crew": {"writer": "Satyajit Ray", "cinematographer": "Subrata Mitra", "editor": "Dulal Dutta", "composer": "Satyajit Ray", "producer": "R.D. Bansal"},
    "studios": ["R.D.B. & Co."],
    "country": ["India"],
    "streamingOn": [{"platform": "Criterion Channel", "type": "Subscription"}, {"platform": "MUBI", "type": "Subscription"}]
},
"nayak-the-hero": {
    "runtime": 120,
    "cast": [{"name": "Uttam Kumar", "role": "Arindam Mukherjee"}, {"name": "Sharmila Tagore", "role": "Aditi Sengupta"}, {"name": "Bireswar Sen", "role": "Mukunda Lahiri"}, {"name": "Nirmal Ghosh", "role": "Pritish Sarkar"}],
    "crew": {"writer": "Satyajit Ray", "cinematographer": "Subrata Mitra", "editor": "Dulal Dutta", "composer": "Satyajit Ray", "producer": "R.D. Bansal"},
    "studios": ["R.D.B. & Co."],
    "country": ["India"],
    "streamingOn": [{"platform": "Criterion Channel", "type": "Subscription"}, {"platform": "MUBI", "type": "Subscription"}]
},
"goopy-gyne-bagha-byne": {
    "runtime": 132,
    "cast": [{"name": "Tapen Chatterjee", "role": "Goopy"}, {"name": "Rabi Ghosh", "role": "Bagha"}, {"name": "Santosh Dutta", "role": "King of Shundi / King of Halla"}, {"name": "Jahar Roy", "role": "Prime Minister of Halla"}],
    "crew": {"writer": "Satyajit Ray", "cinematographer": "Soumendu Roy", "editor": "Dulal Dutta", "composer": "Satyajit Ray", "producer": "Nepal Dutta & Ashim Dutta"},
    "studios": ["Purnima Pictures"],
    "country": ["India"],
    "streamingOn": [{"platform": "Criterion Channel", "type": "Subscription"}]
},
"seemabaddha": {
    "runtime": 110,
    "cast": [{"name": "Barun Chanda", "role": "Shyamalendu Chatterjee"}, {"name": "Sharmila Tagore", "role": "Tutul / Sudarsana"}, {"name": "Paromita Chowdhury", "role": "Dolia"}, {"name": "Harindranath Chattopadhyay", "role": "Sir Baren Roy"}],
    "crew": {"writer": "Satyajit Ray", "cinematographer": "Soumendu Roy", "editor": "Dulal Dutta", "composer": "Satyajit Ray", "producer": "Nepal Dutta & Ashim Dutta"},
    "studios": ["Chitrabani"],
    "country": ["India"],
    "streamingOn": [{"platform": "Criterion Channel", "type": "Subscription"}, {"platform": "MUBI", "type": "Subscription"}]
},
"spirited-away": {
    "runtime": 125,
    "cast": [{"name": "Daveigh Chase", "role": "Chihiro (English voice)"}, {"name": "Suzanne Pleshette", "role": "Yubaba / Zeniba (English voice)"}, {"name": "Jason Marsden", "role": "Haku (English voice)"}, {"name": "Rumi Hiiragi", "role": "Chihiro (Japanese voice)"}, {"name": "Miyu Irino", "role": "Haku (Japanese voice)"}],
    "crew": {"writer": "Hayao Miyazaki", "cinematographer": "Atsushi Okui", "editor": "Takeshi Seyama", "composer": "Joe Hisaishi", "producer": "Toshio Suzuki"},
    "studios": ["Studio Ghibli"],
    "country": ["Japan"],
    "streamingOn": [{"platform": "Max", "type": "Subscription"}, {"platform": "Netflix", "type": "Subscription"}]
},
"my-neighbor-totoro": {
    "runtime": 86,
    "cast": [{"name": "Noriko Hidaka", "role": "Satsuki (Japanese voice)"}, {"name": "Chika Sakamoto", "role": "Mei (Japanese voice)"}, {"name": "Dakota Fanning", "role": "Satsuki (English voice)"}, {"name": "Elle Fanning", "role": "Mei (English voice)"}, {"name": "Tim Daly", "role": "Father (English voice)"}],
    "crew": {"writer": "Hayao Miyazaki", "cinematographer": "Hisao Shirai", "editor": "Takeshi Seyama", "composer": "Joe Hisaishi", "producer": "Toru Hara"},
    "studios": ["Studio Ghibli"],
    "country": ["Japan"],
    "streamingOn": [{"platform": "Max", "type": "Subscription"}, {"platform": "Netflix", "type": "Subscription"}]
},
"the-wind-rises": {
    "runtime": 126,
    "cast": [{"name": "Hideaki Anno", "role": "Jiro Horikoshi (Japanese voice)"}, {"name": "Miori Takimoto", "role": "Nahoko (Japanese voice)"}, {"name": "Joseph Gordon-Levitt", "role": "Jiro Horikoshi (English voice)"}, {"name": "Emily Blunt", "role": "Nahoko (English voice)"}],
    "crew": {"writer": "Hayao Miyazaki", "cinematographer": "Atsushi Okui", "editor": "Takeshi Seyama", "composer": "Joe Hisaishi", "producer": "Toshio Suzuki"},
    "studios": ["Studio Ghibli"],
    "country": ["Japan"],
    "streamingOn": [{"platform": "Max", "type": "Subscription"}, {"platform": "Netflix", "type": "Subscription"}]
},
"weathering-with-you": {
    "runtime": 112,
    "cast": [{"name": "Kotaro Daigo", "role": "Hodaka Morishima (Japanese voice)"}, {"name": "Nana Mori", "role": "Hina Amano (Japanese voice)"}, {"name": "Shun Oguri", "role": "Keisuke Suga (Japanese voice)"}],
    "crew": {"writer": "Makoto Shinkai", "cinematographer": "Ryosuke Tsuda", "editor": "Daisuke Hirota", "composer": "RADWIMPS", "producer": "Genki Kawamura"},
    "studios": ["CoMix Wave Films"],
    "country": ["Japan"],
    "streamingOn": [{"platform": "Netflix", "type": "Subscription"}, {"platform": "Prime Video", "type": "Rent/Buy"}]
},
"the-garden-of-words": {
    "runtime": 46,
    "cast": [{"name": "Miyu Irino", "role": "Takao Akizuki (Japanese voice)"}, {"name": "Kana Hanazawa", "role": "Yukari Yukino (Japanese voice)"}],
    "crew": {"writer": "Makoto Shinkai", "cinematographer": "Makoto Shinkai", "editor": "Makoto Shinkai", "composer": "KASHIWA Daisuke", "producer": "Makoto Shinkai"},
    "studios": ["CoMix Wave Films"],
    "country": ["Japan"],
    "streamingOn": [{"platform": "Netflix", "type": "Subscription"}, {"platform": "Prime Video", "type": "Subscription"}]
},
"five-centimeters-per-second": {
    "runtime": 63,
    "cast": [{"name": "Kenji Mizuhashi", "role": "Takaki Toono (Japanese voice)"}, {"name": "Yoshimi Kondou", "role": "Akari Shinohara (Japanese voice)"}, {"name": "Satomi Hanamura", "role": "Kanae Sumida (Japanese voice)"}],
    "crew": {"writer": "Makoto Shinkai", "cinematographer": "Makoto Shinkai", "editor": "Makoto Shinkai", "composer": "Tenmon", "producer": "Makoto Shinkai"},
    "studios": ["CoMix Wave Films"],
    "country": ["Japan"],
    "streamingOn": [{"platform": "Netflix", "type": "Subscription"}, {"platform": "Prime Video", "type": "Rent/Buy"}]
},
"look-back": {
    "runtime": 58,
    "cast": [{"name": "Mizuki Yoshida", "role": "Fujino (Japanese voice)"}, {"name": "Haruka Shiraishi", "role": "Kyomoto (Japanese voice)"}],
    "crew": {"writer": "Kiyotaka Oshiyama", "cinematographer": "Kiyotaka Oshiyama", "editor": "Kiyotaka Oshiyama", "composer": "Haruka Nakamura", "producer": "Kiyotaka Oshiyama"},
    "studios": ["Durian"],
    "country": ["Japan"],
    "streamingOn": [{"platform": "Crunchyroll", "type": "Subscription"}]
},
"chainsaw-man-reze-arc": {
    "runtime": 96,
    "cast": [{"name": "Kikunosuke Toya", "role": "Denji (Japanese voice)"}, {"name": "Fairouz Ai", "role": "Power (Japanese voice)"}, {"name": "Tomori Kusunoki", "role": "Reze (Japanese voice)"}],
    "crew": {"writer": "Tatsuya Yoshihara", "cinematographer": "Kazuya Tanaka", "editor": "Masato Yoshitake", "composer": "Kensuke Ushio", "producer": "Keisuke Seshimo"},
    "studios": ["MAPPA"],
    "country": ["Japan"],
    "streamingOn": [{"platform": "Crunchyroll", "type": "Subscription"}]
},
"12-angry-men": {
    "runtime": 96,
    "cast": [{"name": "Henry Fonda", "role": "Juror #8"}, {"name": "Lee J. Cobb", "role": "Juror #3"}, {"name": "Ed Begley", "role": "Juror #10"}, {"name": "E.G. Marshall", "role": "Juror #4"}, {"name": "Martin Balsam", "role": "Juror #1"}, {"name": "Jack Warden", "role": "Juror #7"}],
    "crew": {"writer": "Reginald Rose", "cinematographer": "Boris Kaufman", "editor": "Carl Lerner", "composer": "Kenyon Hopkins", "producer": "Henry Fonda & Reginald Rose"},
    "studios": ["Orion-Nova Productions"],
    "country": ["USA"],
    "streamingOn": [{"platform": "Prime Video", "type": "Subscription"}, {"platform": "Tubi", "type": "Free"}]
},
"a-silent-voice": {
    "runtime": 130,
    "cast": [{"name": "Miyu Irino", "role": "Shoya Ishida (Japanese voice)"}, {"name": "Saori Hayami", "role": "Shoko Nishimiya (Japanese voice)"}, {"name": "Aoi Yuki", "role": "Yuzuru Nishimiya (Japanese voice)"}],
    "crew": {"writer": "Reiko Yoshida", "cinematographer": "Kazuya Takao", "editor": "Kiyoshi Hirose", "composer": "Kensuke Ushio", "producer": "Yoshihiro Furusawa"},
    "studios": ["Kyoto Animation"],
    "country": ["Japan"],
    "streamingOn": [{"platform": "Netflix", "type": "Subscription"}, {"platform": "Prime Video", "type": "Rent/Buy"}]
},
"about-time": {
    "runtime": 123,
    "cast": [{"name": "Domhnall Gleeson", "role": "Tim Lake"}, {"name": "Rachel McAdams", "role": "Mary"}, {"name": "Bill Nighy", "role": "Dad"}, {"name": "Lydia Wilson", "role": "Kit Kat"}, {"name": "Lindsay Duncan", "role": "Mum"}],
    "crew": {"writer": "Richard Curtis", "cinematographer": "John Guleserian", "editor": "Mark Day", "composer": "Nick Laird-Clowes", "producer": "Tim Bevan & Eric Fellner & Nicky Kentish Barnes"},
    "studios": ["Universal Pictures", "Working Title Films"],
    "country": ["UK"],
    "streamingOn": [{"platform": "Peacock", "type": "Subscription"}, {"platform": "Prime Video", "type": "Rent/Buy"}]
},
"amelie": {
    "runtime": 122,
    "cast": [{"name": "Audrey Tautou", "role": "Amélie Poulain"}, {"name": "Mathieu Kassovitz", "role": "Nino Quincampoix"}, {"name": "Rufus", "role": "Raphaël Poulain"}, {"name": "Lorella Cravotta", "role": "Amandine Poulain"}, {"name": "Serge Merlin", "role": "Raymond Dufayel"}],
    "crew": {"writer": "Guillaume Laurant & Jean-Pierre Jeunet", "cinematographer": "Bruno Delbonnel", "editor": "Hervé Schneid", "composer": "Yann Tiersen", "producer": "Claudie Ossard & Jean-Marc Deschamps"},
    "studios": ["Claudie Ossard Productions", "UGC Images"],
    "country": ["France", "Germany"],
    "streamingOn": [{"platform": "Prime Video", "type": "Rent/Buy"}, {"platform": "Criterion Channel", "type": "Subscription"}]
},
"american-psycho": {
    "runtime": 102,
    "cast": [{"name": "Christian Bale", "role": "Patrick Bateman"}, {"name": "Willem Dafoe", "role": "Detective Donald Kimball"}, {"name": "Jared Leto", "role": "Paul Allen"}, {"name": "Reese Witherspoon", "role": "Evelyn Williams"}, {"name": "Chloe Sevigny", "role": "Jean"}],
    "crew": {"writer": "Mary Harron & Guinevere Turner", "cinematographer": "Andrzej Sekula", "editor": "Andrew Marcus", "composer": "John Cale", "producer": "Edward R. Pressman & Chris Hanley & Christian Halsey Solomon"},
    "studios": ["Lions Gate Films", "Edward R. Pressman Film"],
    "country": ["USA", "Canada"],
    "streamingOn": [{"platform": "Netflix", "type": "Subscription"}, {"platform": "Prime Video", "type": "Rent/Buy"}]
},
"avengers-endgame": {
    "runtime": 181,
    "cast": [{"name": "Robert Downey Jr.", "role": "Tony Stark / Iron Man"}, {"name": "Chris Evans", "role": "Steve Rogers / Captain America"}, {"name": "Mark Ruffalo", "role": "Bruce Banner / Hulk"}, {"name": "Chris Hemsworth", "role": "Thor"}, {"name": "Scarlett Johansson", "role": "Natasha Romanoff"}, {"name": "Jeremy Renner", "role": "Clint Barton"}],
    "crew": {"writer": "Christopher Markus & Stephen McFeely", "cinematographer": "Trent Opaloch", "editor": "Jeffrey Ford & Matthew Schmidt", "composer": "Alan Silvestri", "producer": "Kevin Feige"},
    "studios": ["Marvel Studios"],
    "country": ["USA"],
    "streamingOn": [{"platform": "Disney+", "type": "Subscription"}]
},
"beautiful-boy": {
    "runtime": 120,
    "cast": [{"name": "Steve Carell", "role": "David Sheff"}, {"name": "Timothée Chalamet", "role": "Nic Sheff"}, {"name": "Maura Tierney", "role": "Karen Barbour"}, {"name": "Amy Ryan", "role": "Vicki Sheff"}],
    "crew": {"writer": "Luke Davies & Felix Van Groeningen", "cinematographer": "Ruben Östlund", "editor": "Nico Leunen", "composer": "Hans Zimmer & Lorne Balfe", "producer": "Brad Pitt & Dede Gardner & Jeremy Kleiner"},
    "studios": ["Plan B Entertainment", "Amazon Studios"],
    "country": ["USA"],
    "streamingOn": [{"platform": "Prime Video", "type": "Subscription"}]
},
"but-im-a-cheerleader": {
    "runtime": 85,
    "cast": [{"name": "Natasha Lyonne", "role": "Megan"}, {"name": "Clea DuVall", "role": "Graham"}, {"name": "Cathy Moriarty", "role": "Mary"}, {"name": "RuPaul", "role": "Mike"}, {"name": "Michelle Williams", "role": "Kimberly"}],
    "crew": {"writer": "Brian Wayne Peterson", "cinematographer": "Amy Vincent", "editor": "John Gainer", "composer": "Pat Irwin", "producer": "Andrea Sperling & Leanna Creel"},
    "studios": ["Ignite Entertainment", "Blow Up Pictures"],
    "country": ["USA"],
    "streamingOn": [{"platform": "Prime Video", "type": "Rent/Buy"}, {"platform": "Tubi", "type": "Free"}]
},
"call-me-by-your-name": {
    "runtime": 132,
    "cast": [{"name": "Armie Hammer", "role": "Oliver"}, {"name": "Timothée Chalamet", "role": "Elio Perlman"}, {"name": "Michael Stuhlbarg", "role": "Mr. Perlman"}, {"name": "Amira Casar", "role": "Annella Perlman"}, {"name": "Esther Garrel", "role": "Marzia"}],
    "crew": {"writer": "James Ivory", "cinematographer": "Sayombhu Mukdeeprom", "editor": "Walter Fasano", "composer": "Sufjan Stevens", "producer": "Peter Spears & Luca Guadagnino & Emilie Georges & Marco Morabito"},
    "studios": ["Frenesy Film Company", "RT Features"],
    "country": ["Italy", "France", "Brazil", "USA"],
    "streamingOn": [{"platform": "Max", "type": "Subscription"}, {"platform": "Prime Video", "type": "Rent/Buy"}]
},
"catch-me-if-you-can": {
    "runtime": 141,
    "cast": [{"name": "Leonardo DiCaprio", "role": "Frank Abagnale Jr."}, {"name": "Tom Hanks", "role": "Carl Hanratty"}, {"name": "Christopher Walken", "role": "Frank Abagnale Sr."}, {"name": "Martin Sheen", "role": "Roger Strong"}, {"name": "Amy Adams", "role": "Brenda Strong"}],
    "crew": {"writer": "Jeff Nathanson", "cinematographer": "Janusz Kamiński", "editor": "Michael Kahn", "composer": "John Williams", "producer": "Steven Spielberg & Walter F. Parkes"},
    "studios": ["DreamWorks Pictures", "Amblin Entertainment"],
    "country": ["USA"],
    "streamingOn": [{"platform": "Peacock", "type": "Subscription"}, {"platform": "Prime Video", "type": "Rent/Buy"}]
},
"dead-poets-society": {
    "runtime": 128,
    "cast": [{"name": "Robin Williams", "role": "John Keating"}, {"name": "Robert Sean Leonard", "role": "Neil Perry"}, {"name": "Ethan Hawke", "role": "Todd Anderson"}, {"name": "Josh Charles", "role": "Knox Overstreet"}, {"name": "Dylan Kussman", "role": "Richard Cameron"}],
    "crew": {"writer": "Tom Schulman", "cinematographer": "John Seale", "editor": "William Steinkamp", "composer": "Maurice Jarre", "producer": "Steven Haft & Paul Junger Witt & Tony Thomas"},
    "studios": ["Touchstone Pictures", "Silver Screen Partners IV"],
    "country": ["USA"],
    "streamingOn": [{"platform": "Disney+", "type": "Subscription"}, {"platform": "Prime Video", "type": "Rent/Buy"}]
},
"drive": {
    "runtime": 100,
    "cast": [{"name": "Ryan Gosling", "role": "Driver"}, {"name": "Carey Mulligan", "role": "Irene"}, {"name": "Bryan Cranston", "role": "Shannon"}, {"name": "Albert Brooks", "role": "Bernie Rose"}, {"name": "Ron Perlman", "role": "Nino"}, {"name": "Oscar Isaac", "role": "Standard Gabriel"}],
    "crew": {"writer": "Hossein Amini", "cinematographer": "Newton Thomas Sigel", "editor": "Matthew Newman", "composer": "Cliff Martinez", "producer": "Marc Platt & Gigi Pritzker & Adam Siegel & Michel Litvak"},
    "studios": ["FilmDistrict", "Bold Films"],
    "country": ["USA"],
    "streamingOn": [{"platform": "Peacock", "type": "Subscription"}, {"platform": "Prime Video", "type": "Rent/Buy"}]
},
"edward-scissorhands": {
    "runtime": 105,
    "cast": [{"name": "Johnny Depp", "role": "Edward Scissorhands"}, {"name": "Winona Ryder", "role": "Kim Boggs"}, {"name": "Dianne Wiest", "role": "Peg Boggs"}, {"name": "Anthony Michael Hall", "role": "Jim"}, {"name": "Vincent Price", "role": "The Inventor"}],
    "crew": {"writer": "Caroline Thompson", "cinematographer": "Stefan Czapsky", "editor": "Richard Halsey", "composer": "Danny Elfman", "producer": "Denise Di Novi & Tim Burton"},
    "studios": ["20th Century Fox"],
    "country": ["USA"],
    "streamingOn": [{"platform": "Disney+", "type": "Subscription"}, {"platform": "Prime Video", "type": "Rent/Buy"}]
},
"eternal-sunshine-of-the-spotless-mind": {
    "runtime": 108,
    "cast": [{"name": "Jim Carrey", "role": "Joel Barish"}, {"name": "Kate Winslet", "role": "Clementine Kruczynski"}, {"name": "Tom Wilkinson", "role": "Dr. Howard Mierzwiak"}, {"name": "Elijah Wood", "role": "Patrick"}, {"name": "Kirsten Dunst", "role": "Mary"}, {"name": "Mark Ruffalo", "role": "Stan"}],
    "crew": {"writer": "Charlie Kaufman", "cinematographer": "Ellen Kuras", "editor": "Valdís Óskarsdóttir", "composer": "Jon Brion", "producer": "Anthony Bregman & Steve Golin"},
    "studios": ["Anonymous Content", "This Is That Productions"],
    "country": ["USA"],
    "streamingOn": [{"platform": "Peacock", "type": "Subscription"}, {"platform": "Prime Video", "type": "Rent/Buy"}]
},
"everything-everywhere-all-at-once": {
    "runtime": 139,
    "cast": [{"name": "Michelle Yeoh", "role": "Evelyn Wang"}, {"name": "Ke Huy Quan", "role": "Waymond Wang"}, {"name": "Jamie Lee Curtis", "role": "Deirdre Beaubeirdre"}, {"name": "Stephanie Hsu", "role": "Joy Wang"}, {"name": "James Hong", "role": "Gong Gong"}],
    "crew": {"writer": "Daniel Kwan & Daniel Scheinert", "cinematographer": "Larkin Seiple", "editor": "Paul Rogers", "composer": "Son Lux", "producer": "Daniel Kwan & Daniel Scheinert & Jonathan Wang"},
    "studios": ["A24", "IAC Films"],
    "country": ["USA"],
    "streamingOn": [{"platform": "Showtime", "type": "Subscription"}, {"platform": "Prime Video", "type": "Rent/Buy"}]
},
"fight-club": {
    "runtime": 139,
    "cast": [{"name": "Brad Pitt", "role": "Tyler Durden"}, {"name": "Edward Norton", "role": "The Narrator"}, {"name": "Helena Bonham Carter", "role": "Marla Singer"}, {"name": "Meat Loaf", "role": "Robert Paulson"}, {"name": "Jared Leto", "role": "Angel Face"}],
    "crew": {"writer": "Jim Uhls", "cinematographer": "Jeff Cronenweth", "editor": "James Haygood", "composer": "The Dust Brothers", "producer": "Art Linson & Cean Chaffin & Ross Grayson Bell"},
    "studios": ["20th Century Fox", "Regency Enterprises"],
    "country": ["USA", "Germany"],
    "streamingOn": [{"platform": "Hulu", "type": "Subscription"}, {"platform": "Prime Video", "type": "Rent/Buy"}]
},
"get-out": {
    "runtime": 104,
    "cast": [{"name": "Daniel Kaluuya", "role": "Chris Washington"}, {"name": "Allison Williams", "role": "Rose Armitage"}, {"name": "Bradley Whitford", "role": "Dean Armitage"}, {"name": "Catherine Keener", "role": "Missy Armitage"}, {"name": "Lil Rel Howery", "role": "Rod Williams"}],
    "crew": {"writer": "Jordan Peele", "cinematographer": "Toby Oliver", "editor": "Gregory Plotkin", "composer": "Michael Abels", "producer": "Jason Blum & Sean McKittrick & Edward H. Hamm Jr. & Jordan Peele"},
    "studios": ["Universal Pictures", "Blumhouse Productions"],
    "country": ["USA"],
    "streamingOn": [{"platform": "Peacock", "type": "Subscription"}, {"platform": "Prime Video", "type": "Rent/Buy"}]
},
"gone-girl": {
    "runtime": 149,
    "cast": [{"name": "Ben Affleck", "role": "Nick Dunne"}, {"name": "Rosamund Pike", "role": "Amy Dunne"}, {"name": "Neil Patrick Harris", "role": "Desi Collings"}, {"name": "Tyler Perry", "role": "Tanner Bolt"}, {"name": "Carrie Coon", "role": "Margo Dunne"}],
    "crew": {"writer": "Gillian Flynn", "cinematographer": "Jeff Cronenweth", "editor": "Kirk Baxter", "composer": "Trent Reznor & Atticus Ross", "producer": "Reese Witherspoon & Bruna Papandrea & Ceán Chaffin"},
    "studios": ["20th Century Fox", "Regency Enterprises"],
    "country": ["USA"],
    "streamingOn": [{"platform": "Hulu", "type": "Subscription"}, {"platform": "Prime Video", "type": "Rent/Buy"}]
},
"good-will-hunting": {
    "runtime": 126,
    "cast": [{"name": "Matt Damon", "role": "Will Hunting"}, {"name": "Robin Williams", "role": "Sean Maguire"}, {"name": "Ben Affleck", "role": "Chuckie Sullivan"}, {"name": "Minnie Driver", "role": "Skylar"}, {"name": "Stellan Skarsgård", "role": "Professor Gerald Lambeau"}],
    "crew": {"writer": "Matt Damon & Ben Affleck", "cinematographer": "Jean-Yves Escoffier", "editor": "Pietro Scalia", "composer": "Danny Elfman", "producer": "Lawrence Bender"},
    "studios": ["Miramax Films", "Be Gentlemen Limited"],
    "country": ["USA"],
    "streamingOn": [{"platform": "Peacock", "type": "Subscription"}, {"platform": "Prime Video", "type": "Rent/Buy"}]
},
"hacksaw-ridge": {
    "runtime": 139,
    "cast": [{"name": "Andrew Garfield", "role": "Desmond Doss"}, {"name": "Sam Worthington", "role": "Captain Glover"}, {"name": "Luke Bracey", "role": "Smitty Ryker"}, {"name": "Teresa Palmer", "role": "Dorothy Schutte"}, {"name": "Hugo Weaving", "role": "Tom Doss"}],
    "crew": {"writer": "Andrew Knight & Robert Schenkkan", "cinematographer": "Simon Duggan", "editor": "John Gilbert", "composer": "Rupert Gregson-Williams", "producer": "Bill Mechanic & David Permut"},
    "studios": ["Summit Entertainment", "Cross Creek Pictures"],
    "country": ["USA", "Australia"],
    "streamingOn": [{"platform": "Netflix", "type": "Subscription"}, {"platform": "Prime Video", "type": "Rent/Buy"}]
},
"harry-potter-and-the-prisoner-of-azkaban": {
    "runtime": 142,
    "cast": [{"name": "Daniel Radcliffe", "role": "Harry Potter"}, {"name": "Emma Watson", "role": "Hermione Granger"}, {"name": "Rupert Grint", "role": "Ron Weasley"}, {"name": "Gary Oldman", "role": "Sirius Black"}, {"name": "David Thewlis", "role": "Professor Lupin"}, {"name": "Michael Gambon", "role": "Albus Dumbledore"}],
    "crew": {"writer": "Steve Kloves", "cinematographer": "Michael Seresin", "editor": "Steven Weisberg", "composer": "John Williams", "producer": "Chris Columbus & David Heyman & Mark Radcliffe"},
    "studios": ["Warner Bros.", "Heyday Films"],
    "country": ["UK", "USA"],
    "streamingOn": [{"platform": "Max", "type": "Subscription"}, {"platform": "Peacock", "type": "Subscription"}]
},
"heat": {
    "runtime": 170,
    "cast": [{"name": "Al Pacino", "role": "Vincent Hanna"}, {"name": "Robert De Niro", "role": "Neil McCauley"}, {"name": "Val Kilmer", "role": "Chris Shiherlis"}, {"name": "Jon Voight", "role": "Nate"}, {"name": "Tom Sizemore", "role": "Michael Cheritto"}, {"name": "Ashley Judd", "role": "Charlene"}],
    "crew": {"writer": "Michael Mann", "cinematographer": "Dante Spinotti", "editor": "Dov Hoenig & Tom Rolf & Pasquale Buba & William Goldenberg", "composer": "Elliot Goldenthal", "producer": "Michael Mann & Art Linson"},
    "studios": ["Warner Bros.", "Regency Enterprises"],
    "country": ["USA"],
    "streamingOn": [{"platform": "Max", "type": "Subscription"}, {"platform": "Prime Video", "type": "Rent/Buy"}]
},
"how-to-lose-a-guy-in-10-days": {
    "runtime": 116,
    "cast": [{"name": "Kate Hudson", "role": "Andie Anderson"}, {"name": "Matthew McConaughey", "role": "Benjamin Barry"}, {"name": "Adam Goldberg", "role": "Tony"}, {"name": "Kathryn Hahn", "role": "Michelle"}, {"name": "Annie Parisse", "role": "Jeannie"}],
    "crew": {"writer": "Kristen Buckley & Brian Regan & Burr Steers", "cinematographer": "John Bailey", "editor": "Sheldon Kahn", "composer": "David Newman", "producer": "Robert Evans & Christine Peters"},
    "studios": ["Paramount Pictures", "Robert Evans Productions"],
    "country": ["USA"],
    "streamingOn": [{"platform": "Paramount+", "type": "Subscription"}, {"platform": "Prime Video", "type": "Rent/Buy"}]
},
"interstellar": {
    "runtime": 169,
    "cast": [{"name": "Matthew McConaughey", "role": "Cooper"}, {"name": "Anne Hathaway", "role": "Brand"}, {"name": "Jessica Chastain", "role": "Murph (adult)"}, {"name": "Michael Caine", "role": "Professor Brand"}, {"name": "Matt Damon", "role": "Dr. Mann"}, {"name": "Mackenzie Foy", "role": "Murph (child)"}],
    "crew": {"writer": "Jonathan Nolan & Christopher Nolan", "cinematographer": "Hoyte van Hoytema", "editor": "Lee Smith", "composer": "Hans Zimmer", "producer": "Emma Thomas & Christopher Nolan & Lynda Obst"},
    "studios": ["Paramount Pictures", "Warner Bros.", "Legendary Pictures", "Syncopy"],
    "country": ["USA", "UK"],
    "streamingOn": [{"platform": "Paramount+", "type": "Subscription"}, {"platform": "Max", "type": "Subscription"}]
},
"jaws": {
    "runtime": 124,
    "cast": [{"name": "Roy Scheider", "role": "Chief Martin Brody"}, {"name": "Robert Shaw", "role": "Quint"}, {"name": "Richard Dreyfuss", "role": "Matt Hooper"}, {"name": "Lorraine Gary", "role": "Ellen Brody"}, {"name": "Murray Hamilton", "role": "Mayor Vaughn"}],
    "crew": {"writer": "Peter Benchley & Carl Gottlieb", "cinematographer": "Bill Butler", "editor": "Verna Fields", "composer": "John Williams", "producer": "Richard D. Zanuck & David Brown"},
    "studios": ["Universal Pictures", "Zanuck/Brown Productions"],
    "country": ["USA"],
    "streamingOn": [{"platform": "Peacock", "type": "Subscription"}, {"platform": "Prime Video", "type": "Rent/Buy"}]
},
"jennifers-body": {
    "runtime": 102,
    "cast": [{"name": "Megan Fox", "role": "Jennifer Check"}, {"name": "Amanda Seyfried", "role": "Anita 'Needy' Lesnicki"}, {"name": "Adam Brody", "role": "Nikolai Wolf"}, {"name": "Johnny Simmons", "role": "Chip Dove"}, {"name": "J.K. Simmons", "role": "Mr. Wroblewski"}],
    "crew": {"writer": "Diablo Cody", "cinematographer": "M. David Mullen", "editor": "Robert Brakey", "composer": "Stephen Barton & Theodore Shapiro", "producer": "Daniel Dubiecki & Mason Novick & Jason Reitman"},
    "studios": ["20th Century Fox", "Dune Entertainment"],
    "country": ["USA"],
    "streamingOn": [{"platform": "Hulu", "type": "Subscription"}, {"platform": "Prime Video", "type": "Rent/Buy"}]
},
"juno": {
    "runtime": 96,
    "cast": [{"name": "Ellen Page", "role": "Juno MacGuff"}, {"name": "Michael Cera", "role": "Paulie Bleeker"}, {"name": "Jennifer Garner", "role": "Vanessa Loring"}, {"name": "Jason Bateman", "role": "Mark Loring"}, {"name": "Allison Janney", "role": "Bren MacGuff"}, {"name": "J.K. Simmons", "role": "Mac MacGuff"}],
    "crew": {"writer": "Diablo Cody", "cinematographer": "Eric Steelberg", "editor": "Dana E. Glauberman", "composer": "Mateo Messina", "producer": "Lianne Halfon & Mason Novick & Russell Smith"},
    "studios": ["Fox Searchlight Pictures"],
    "country": ["USA"],
    "streamingOn": [{"platform": "Disney+", "type": "Subscription"}, {"platform": "Prime Video", "type": "Rent/Buy"}]
},
"kikis-delivery-service": {
    "runtime": 103,
    "cast": [{"name": "Minami Takayama", "role": "Kiki (Japanese voice)"}, {"name": "Kirsten Dunst", "role": "Kiki (English voice)"}, {"name": "Rei Sakuma", "role": "Jiji (Japanese voice)"}, {"name": "Phil Hartman", "role": "Jiji (English voice)"}],
    "crew": {"writer": "Hayao Miyazaki", "cinematographer": "Hisao Shirai", "editor": "Takeshi Seyama", "composer": "Joe Hisaishi", "producer": "Hayao Miyazaki & Toru Hara"},
    "studios": ["Studio Ghibli"],
    "country": ["Japan"],
    "streamingOn": [{"platform": "Max", "type": "Subscription"}, {"platform": "Netflix", "type": "Subscription"}]
},
"la-haine": {
    "runtime": 98,
    "cast": [{"name": "Vincent Cassel", "role": "Vinz"}, {"name": "Hubert Koundé", "role": "Hubert"}, {"name": "Saïd Taghmaoui", "role": "Saïd"}, {"name": "Benoît Magimel", "role": "Benoît"}, {"name": "Abdel Ahmed Ghili", "role": "Abdel"}],
    "crew": {"writer": "Mathieu Kassovitz", "cinematographer": "Pierre Aïm", "editor": "Mathieu Kassovitz & Scott Stevenson", "composer": "N/A", "producer": "Christophe Rossignon"},
    "studios": ["Les Productions Lazennec", "Canal+"],
    "country": ["France"],
    "streamingOn": [{"platform": "MUBI", "type": "Subscription"}, {"platform": "Criterion Channel", "type": "Subscription"}]
},
"la-la-land": {
    "runtime": 128,
    "cast": [{"name": "Ryan Gosling", "role": "Sebastian Wilder"}, {"name": "Emma Stone", "role": "Mia Dolan"}, {"name": "John Legend", "role": "Keith"}, {"name": "Rosemarie DeWitt", "role": "Laura"}, {"name": "J.K. Simmons", "role": "Bill"}],
    "crew": {"writer": "Damien Chazelle", "cinematographer": "Linus Sandgren", "editor": "Tom Cross", "composer": "Justin Hurwitz", "producer": "Fred Berger & Jordan Horowitz & Marc Platt"},
    "studios": ["Summit Entertainment", "Black Label Media"],
    "country": ["USA"],
    "streamingOn": [{"platform": "Netflix", "type": "Subscription"}, {"platform": "Prime Video", "type": "Rent/Buy"}]
},
"legally-blonde": {
    "runtime": 96,
    "cast": [{"name": "Reese Witherspoon", "role": "Elle Woods"}, {"name": "Luke Wilson", "role": "Emmett Richmond"}, {"name": "Selma Blair", "role": "Vivian Kensington"}, {"name": "Matthew Davis", "role": "Warner Huntington III"}, {"name": "Victor Garber", "role": "Professor Callahan"}],
    "crew": {"writer": "Karen McCullah Lutz & Kirsten Smith", "cinematographer": "Anthony B. Richmond", "editor": "Garth Craven", "composer": "Rolfe Kent", "producer": "Marc Platt & Ric Kidney"},
    "studios": ["MGM", "Marc Platt Productions"],
    "country": ["USA"],
    "streamingOn": [{"platform": "Prime Video", "type": "Subscription"}, {"platform": "Peacock", "type": "Subscription"}]
},
"little-women": {
    "runtime": 135,
    "cast": [{"name": "Saoirse Ronan", "role": "Jo March"}, {"name": "Emma Watson", "role": "Meg March"}, {"name": "Florence Pugh", "role": "Amy March"}, {"name": "Eliza Scanlen", "role": "Beth March"}, {"name": "Timothée Chalamet", "role": "Laurie"}, {"name": "Meryl Streep", "role": "Aunt March"}],
    "crew": {"writer": "Greta Gerwig", "cinematographer": "Yorick Le Saux", "editor": "Nick Houy", "composer": "Alexandre Desplat", "producer": "Amy Pascal & Denise Di Novi & Robin Swicord"},
    "studios": ["Columbia Pictures", "Pascal Pictures"],
    "country": ["USA"],
    "streamingOn": [{"platform": "Netflix", "type": "Subscription"}, {"platform": "Prime Video", "type": "Rent/Buy"}]
},
"mad-max-fury-road": {
    "runtime": 120,
    "cast": [{"name": "Tom Hardy", "role": "Max Rockatansky"}, {"name": "Charlize Theron", "role": "Imperator Furiosa"}, {"name": "Nicholas Hoult", "role": "Nux"}, {"name": "Hugh Keays-Byrne", "role": "Immortan Joe"}, {"name": "Rosie Huntington-Whiteley", "role": "The Splendid Angharad"}],
    "crew": {"writer": "George Miller & Brendan McCarthy & Nick Lathouris", "cinematographer": "John Seale", "editor": "Margaret Sixel", "composer": "Junkie XL", "producer": "Doug Mitchell & George Miller"},
    "studios": ["Warner Bros.", "Kennedy Miller Mitchell"],
    "country": ["Australia", "USA"],
    "streamingOn": [{"platform": "Max", "type": "Subscription"}, {"platform": "Prime Video", "type": "Rent/Buy"}]
},
"neon-genesis-evangelion-the-end-of-evangelion": {
    "runtime": 87,
    "cast": [{"name": "Megumi Ogata", "role": "Shinji Ikari (Japanese voice)"}, {"name": "Megumi Hayashibara", "role": "Rei Ayanami (Japanese voice)"}, {"name": "Yuko Miyamura", "role": "Asuka Langley Soryu (Japanese voice)"}],
    "crew": {"writer": "Hideaki Anno & Kazuya Tsurumaki", "cinematographer": "Hisao Shirai", "editor": "Seiji Morita", "composer": "Shiro Sagisu", "producer": "Mitsuhisa Ishikawa"},
    "studios": ["Gainax", "Production I.G"],
    "country": ["Japan"],
    "streamingOn": [{"platform": "Netflix", "type": "Subscription"}]
},
"portrait-of-a-lady-on-fire": {
    "runtime": 122,
    "cast": [{"name": "Noémie Merlant", "role": "Marianne"}, {"name": "Adèle Haenel", "role": "Héloïse"}, {"name": "Luàna Bajrami", "role": "Sophie"}, {"name": "Valeria Golino", "role": "The Mother"}],
    "crew": {"writer": "Céline Sciamma", "cinematographer": "Claire Mathon", "editor": "Julien Lacheray", "composer": "N/A", "producer": "Bénédicte Couvreur"},
    "studios": ["Lilies Films", "Arte France Cinéma"],
    "country": ["France"],
    "streamingOn": [{"platform": "Hulu", "type": "Subscription"}, {"platform": "Criterion Channel", "type": "Subscription"}]
},
"pride-and-prejudice": {
    "runtime": 129,
    "cast": [{"name": "Keira Knightley", "role": "Elizabeth Bennet"}, {"name": "Matthew Macfadyen", "role": "Mr. Darcy"}, {"name": "Brenda Blethyn", "role": "Mrs. Bennet"}, {"name": "Donald Sutherland", "role": "Mr. Bennet"}, {"name": "Rosamund Pike", "role": "Jane Bennet"}],
    "crew": {"writer": "Deborah Moggach", "cinematographer": "Roman Osin", "editor": "Paul Tothill", "composer": "Jean-Yves Thibaudet & Dario Marianelli", "producer": "Tim Bevan & Eric Fellner & Paul Webster"},
    "studios": ["Universal Pictures", "Working Title Films"],
    "country": ["UK", "France"],
    "streamingOn": [{"platform": "Peacock", "type": "Subscription"}, {"platform": "Prime Video", "type": "Rent/Buy"}]
},
"scott-pilgrim-vs-the-world": {
    "runtime": 112,
    "cast": [{"name": "Michael Cera", "role": "Scott Pilgrim"}, {"name": "Mary Elizabeth Winstead", "role": "Ramona Flowers"}, {"name": "Kieran Culkin", "role": "Wallace Wells"}, {"name": "Chris Evans", "role": "Lucas Lee"}, {"name": "Anna Kendrick", "role": "Stacey Pilgrim"}, {"name": "Brandon Routh", "role": "Todd Ingram"}],
    "crew": {"writer": "Michael Bacall & Edgar Wright", "cinematographer": "Bill Pope", "editor": "Jonathan Amos & Paul Machliss", "composer": "Nigel Godrich", "producer": "Marc Platt & Eric Gitter & Nira Park & Edgar Wright"},
    "studios": ["Universal Pictures", "Big Talk Productions"],
    "country": ["USA", "UK"],
    "streamingOn": [{"platform": "Peacock", "type": "Subscription"}, {"platform": "Prime Video", "type": "Rent/Buy"}]
},
}

import json

with open('/projects/sample/movie-site/movies.json') as f:
    movies = json.load(f)

movie_map = {m['slug']: i for i, m in enumerate(movies)}
merged = 0
for slug, d in data.items():
    if slug in movie_map:
        movies[movie_map[slug]].update(d)
        merged += 1
    else:
        print(f'WARNING: slug "{slug}" not found')

with open('/projects/sample/movie-site/movies.json', 'w', encoding='utf-8') as f:
    json.dump(movies, f, indent=2, ensure_ascii=False)

print(f'Merged {merged} movies (batch 1)')
with_cast = sum(1 for m in movies if m.get('cast'))
print(f'Movies with cast: {with_cast}/{len(movies)}')
