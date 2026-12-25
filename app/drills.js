// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. Not taught anywhere else, not on a review schedule.
// One set per unit, unlocked when that unit's words have been learned. The sentences in a set are close
// to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Serbian, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
// node tools/check_course.js checks these too.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S("greetings", ["Zovem se Ana.", "My name is Ana."], ["Ja sam dobro, hvala.", "I'm fine, thank you."], ["Dobro jutro, kako ste?", "Good morning, how are you?"], ["Laku noć, vidimo se!", "Good night, see you!"]),
  S("getting-by", ["Izvinite, ne znam.", "Excuse me, I don't know."], ["Da li govorite malo engleski?", "Do you speak a little English?"], ["Još jednom, sporije, molim vas.", "Once more, more slowly, please."], ["Znam šta to znači.", "I know what it means."]),
  S("numbers", ["Dvadeset pet.", "Twenty-five."], ["Trideset osam.", "Thirty-eight."], ["Imam pedeset godina.", "I'm fifty years old."], ["Hiljadu dvesta.", "One thousand two hundred."]),
  S("money", ["Koliko košta kafa?", "How much is the coffee?"], ["To je mnogo skupo.", "It's very expensive."], ["Nemam karticu.", "I don't have a card."], ["Gde je ovde bankomat?", "Where is there a cash machine here?"]),
  S("want-have-can", ["Ne želim čaj.", "I don't want tea."], ["Nemam vremena za kafu.", "I don't have time for coffee."], ["Mogu li da dobijem vodu?", "Can I have some water?"], ["Moraš li da ideš?", "Do you have to go?"]),
  S("question-words", ["Ko je tamo?", "Who is there?"], ["Kada ideš kući?", "When are you going home?"], ["Zašto ne znaš?", "Why don't you know?"], ["Odakle je Ana?", "Where is Ana from?"]),
  S("cafe", ["Dve kafe, molim vas.", "Two coffees, please."], ["Čaj sa mlekom i bez šećera.", "Tea with milk and without sugar."], ["Još jedno pivo.", "One more beer."], ["Sto za troje, molim vas.", "A table for three, please."]),
  S("food", ["Ne jedem ribu.", "I don't eat fish."], ["Volim supu.", "I like soup."], ["Imate li povrće?", "Do you have vegetables?"], ["Hleb i sir, molim vas.", "Bread and cheese, please."]),
  S("market", ["Koliko košta ovaj?", "How much is this one?"], ["Imate li manji broj?", "Do you have a smaller size?"], ["Pola kile paradajza, molim vas.", "Half a kilo of tomatoes, please."], ["Prodavnica je zatvorena.", "The shop is closed."]),
  S("directions", ["Banka je desno.", "The bank is on the right."], ["Da li je hotel daleko?", "Is the hotel far?"], ["Idite pravo, a onda desno.", "Go straight on and then right."], ["Crkva je preko puta stanice.", "The church is opposite the station."]),
  S("transport", ["Kada polazi autobus za Beograd?", "When does the bus to Belgrade leave?"], ["Dve karte, molim vas.", "Two tickets, please."], ["Tramvaj kasni.", "The tram is late."], ["Gde je stanica tramvaja?", "Where is the tram stop?"]),
  S("airport", ["Gde je moj kofer?", "Where is my suitcase?"], ["Ostajem jednu nedelju.", "I'm staying one week."], ["Ovde sam sa porodicom.", "I'm here with my family."], ["Treba mi taksi.", "I need a taxi."]),
  S("hotel", ["Soba za dve noći.", "A room for two nights."], ["Gde je moj ključ?", "Where is my key?"], ["Lift ne radi.", "The lift isn't working."], ["U koliko sati je doručak?", "What time is breakfast?"]),
  S("about-you", ["Živim u Beogradu.", "I live in Belgrade."], ["Moj muž je učitelj.", "My husband is a teacher."], ["Da li učiš srpski?", "Are you learning Serbian?"], ["Moja sestra živi u Londonu.", "My sister lives in London."]),
  S("family", ["Moj brat ima dvoje dece.", "My brother has two children."], ["Ovo je moj deda.", "This is my grandpa."], ["Imaš li sestru?", "Do you have a sister?"], ["Moja mama je iz Novog Sada.", "My mum is from Novi Sad."]),
  S("free-time", ["Da li umeš da kuvaš?", "Can you cook?"], ["Za vikend igram fudbal.", "At the weekend I play football."], ["Volim da plivam.", "I like swimming."], ["Idemo na reku sutra!", "Let's go to the river tomorrow!"]),
  S("days", ["Sutra je subota.", "Tomorrow is Saturday."], ["U ponedeljak radim.", "On Monday I work."], ["Juče je bila nedelja.", "Yesterday was Sunday."], ["Vidimo se u petak uveče.", "See you on Friday evening."]),
  S("telling-time", ["Pet je sati.", "It's five o'clock."], ["Film je u osam.", "The film is at eight."], ["Dolazim za dvadeset minuta.", "I'm coming in twenty minutes."], ["Pola dva.", "Half past one."]),
  S("weather", ["Sutra će biti lepo vreme.", "Tomorrow the weather will be nice."], ["Danas ne pada sneg.", "It isn't snowing today."], ["Zimi je ovde hladno.", "In winter it's cold here."], ["Gde mi je kišobran?", "Where is my umbrella?"]),
  S("feelings", ["Zašto si {>tužan|tužna}?", "Why are you sad?"], ["Danas sam mnogo {umoran|umorna}.", "I'm very tired today."], ["Da li se plašiš?", "Are you scared?"], ["Nedostajete mi.", "I miss you."]),
  S("health", ["Da li te boli glava?", "Does your head hurt?"], ["Boli me ruka.", "My hand hurts."], ["Treba mi lek.", "I need medicine."], ["Danas mi je bolje.", "I'm better today."]),
  S("phone", ["Pozovi me sutra.", "Call me tomorrow."], ["Pošalji mi poruku.", "Send me a message."], ["Gde je moj telefon?", "Where is my phone?"], ["Marija nije kod kuće.", "Marija is not at home."]),
  S("city", ["Gde je ovde bolnica?", "Where is there a hospital here?"], ["Beograd je lep grad.", "Belgrade is a beautiful city."], ["Jednu ulaznicu za muzej, molim vas.", "One ticket for the museum, please."], ["Most je blizu.", "The bridge is near."]),
  S("faith", ["Čitam Bibliju svaki dan.", "I read the Bible every day."], ["Bog je ljubav.", "God is love."], ["Molimo se zajedno.", "We pray together."], ["Srećan Božić celoj porodici!", "Merry Christmas to the whole family!"]),
  S("reactions", ["Mislim da ne.", "I don't think so."], ["To je super ideja!", "That's a super idea!"], ["Možda si u pravu.", "Maybe you're right."], ["Stvarno ne znaš?", "You really don't know?"]),
  S("home", ["Mama je u kuhinji.", "Mum is in the kitchen."], ["Hoćeš još čaja?", "Do you want more tea?"], ["Ručak je bio odličan.", "Lunch was excellent."], ["Gde je svetlo?", "Where is the light?"]),
  S("problems", ["Telefon ne radi.", "The phone isn't working."], ["{Izgubio|Izgubila} sam ključ.", "I've lost my key."], ["Pomozite mi, molim vas.", "Help me, please."], ["Zovite policiju!", "Call the police!"]),
  S("opinions", ["To nije mnogo važno.", "It isn't very important."], ["Srpski nije lak.", "Serbian isn't easy."], ["Mislim da je to istina.", "I think it's true."], ["Šta ti misliš?", "What do you think?"]),
  S("work", ["Moj šef je iz Amerike.", "My boss is from America."], ["Sutra ne radim.", "I'm not working tomorrow."], ["Sastanak je u deset.", "The meeting is at ten."], ["Treba mi novi kompjuter.", "I need a new computer."]),
  S("describing", ["Imaš li novi auto?", "Do you have a new car?"], ["Voda je hladna.", "The water is cold."], ["Ta tvrđava je mnogo stara.", "That fortress is very old."], ["Volim plavu boju.", "I like the colour blue."]),
  S("past", ["Juče je padala kiša.", "It rained yesterday."], ["Gde si {>bio|bila}?", "Where were you?"], ["{Video|Videla} sam Dunav.", "I saw the Danube."], ["Prošle godine sam {radio|radila} u Beogradu.", "Last year I worked in Belgrade."]),
  S("future", ["Sutra ću raditi.", "I'll be working tomorrow."], ["Sledeće godine idem u Srbiju.", "Next year I'm going to Serbia."], ["Hoćeš li doći u nedelju?", "Will you come on Sunday?"], ["Čekaćemo ovde.", "We'll wait here."]),
  S("doing-now", ["Pijem kafu.", "I'm drinking coffee."], ["Deca spavaju.", "The children are sleeping."], ["Šta čitaš?", "What are you reading?"], ["Sada ne mogu da razgovaram.", "I can't talk now."]),
  S("comparing", ["Ova kafa je bolja.", "This coffee is better."], ["Moj brat je viši od tate.", "My brother is taller than dad."], ["Voz je brži od autobusa.", "The train is faster than the bus."], ["Gde je najbolje pivo?", "Where is the best beer?"]),
  S("connectors", ["Hoću da dođem, ali nemam vremena.", "I want to come, but I have no time."], ["{Gladan|Gladna} sam i {žedan|žedna}.", "I'm hungry and thirsty."], ["Ako imaš vremena, pozovi me.", "If you have time, call me."], ["Neću doći jer pada kiša.", "I won't come, because it's raining."]),
  S("story", ["Jednog dana idem u Srbiju.", "One day I'm going to Serbia."], ["Na kraju je bilo lepo.", "In the end it was nice."], ["Posle toga smo išli kući.", "After that we went home."], ["To je duga priča.", "That's a long story."]),
];
for (const set of window.SENTENCES) for (const it of set.items) it[1] = window.LANG.romanize(it[0]);
})();
