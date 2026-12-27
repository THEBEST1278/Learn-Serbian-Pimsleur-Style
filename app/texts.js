// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [Serbian, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Signs in town", kind: "Signs", lines: [
    ["otvoreno", null, "Open"],
    ["danas zatvoreno", null, "Closed today"],
    ["izlaz", null, "Exit"],
    ["toalet", null, "Toilet"],
    ["apoteka", null, "Pharmacy"],
  ], questions: [
    ["Which sign shows the way out?", 2, 0, 4],
    ["You have a headache. Which sign do you look for?", 4, 3, 2],
    ["Which one tells you to come back tomorrow?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Jelena introduces herself", kind: "An introduction", lines: [
    ["dobar dan! zovem se Jelena.", null, "Hello! My name is Jelena."],
    ["živim u Beogradu.", null, "I live in Belgrade."],
    ["imam trideset godina i učiteljica sam.", null, "I'm thirty, and I'm a teacher."],
    ["udata sam i imam dvoje dece.", null, "I'm married and I have two children."],
    ["volim muziku.", null, "I like music."],
  ], questions: [
    ["How old is Jelena?", "Thirty", "Twenty", "Fifty"],
    ["What is her job?", "She's a teacher", "She's a doctor", "She's a student"],
    ["How many children does she have?", "Two", "One", "Three"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "A friend who's late", kind: "A message", lines: [
    ["zdravo! izvini, kasnim.", null, "Hi! Sorry, I'm late."],
    ["jako pada kiša.", null, "It's raining a lot."],
    ["u autobusu sam.", null, "I'm on the bus."],
    ["za deset minuta sam u kafiću.", null, "I'll be at the café in ten minutes."],
    ["baš sam gladan! vidimo se!", null, "I'm very hungry! See you soon!"],
  ], questions: [
    ["What's the weather like?", "It's raining", "It's sunny", "It's snowing"],
    ["How is your friend coming?", "By bus", "By train", "On foot"],
    ["Where are you meeting?", "At the café", "At the station", "At the hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "market", voice: "female", title: "A shopping list", kind: "A note", lines: [
    ["idi na pijacu, molim te.", null, "Please go to the market."],
    ["trebaju nam hleb, mleko i jaja.", null, "We need bread, milk and eggs."],
    ["i kilogram paradajza.", null, "And a kilo of tomatoes."],
    ["nemoj da kupiš ribu: previše je skupa.", null, "Don't buy fish: it's too expensive."],
    ["hvala! vidimo se uveče.", null, "Thank you! See you this evening."],
  ], questions: [
    ["How many tomatoes should you buy?", "One kilo", "Half a kilo", "Two kilos"],
    ["What should you not buy?", "Fish", "Eggs", "Bread"],
    ["When will you see each other?", "This evening", "Tomorrow", "On Sunday"],
  ] },
  { key: "trip-message", level: "A2", after: "past", voice: "female", title: "A message from Novi Sad", kind: "A message", lines: [
    ["zdravo! sada sam u Novom Sadu.", null, "Hi! I'm in Novi Sad now."],
    ["prvi put sam ovde i baš je lepo.", null, "This is my first time here, and it's very beautiful."],
    ["juče sam išla u muzej.", null, "Yesterday I went to the museum."],
    ["hrana je baš ukusna i jeftina je.", null, "The food is very good, and it's cheap."],
    ["sutra će padati kiša, zato ostajem u hotelu.", null, "Tomorrow it will rain, so I'm staying at the hotel."],
    ["nedostaješ mi!", null, "I miss you!"],
  ], questions: [
    ["What did your friend do yesterday?", "Went to the museum", "Went to the market", "Went to the beach"],
    ["How is the food?", "Good and cheap", "Good but expensive", "Not very good"],
    ["Why stay at the hotel tomorrow?", "It will rain", "It will be too hot", "The museum is closed"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "A message from Grandma", kind: "A message", lines: [
    ["zdravo, dušo! kako si danas?", null, "Hello, my dear! How are you today?"],
    ["mama kaže da imaš temperaturu.", null, "Your mum says you have a fever."],
    ["pij čaj i puno spavaj.", null, "Drink tea and sleep a lot."],
    ["nemoj sutra da ideš na posao.", null, "Don't go to work tomorrow."],
    ["molim se za tebe.", null, "I'm praying for you."],
    ["brzo ozdravi! Bog te blagoslovio!", null, "Get well soon. God bless you!"],
  ], questions: [
    ["What does Mum say?", "You have a fever", "You have a headache", "You're late"],
    ["What should you drink?", "Tea", "Coffee", "Milk"],
    ["What shouldn't you do tomorrow?", "Go to work", "Sleep a lot", "Drink tea"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "The lost wallet", kind: "A story", lines: [
    ["jednog dana Ana je išla na pijacu.", null, "One day Ana went to the market."],
    ["odjednom je rekla: \"gde je moj novčanik?\"", null, "Suddenly she said: “Where is my wallet?”"],
    ["bila je jako zabrinuta.", null, "She was very worried."],
    ["jedan čovek je rekao: \"da li je ovo vaš novčanik?\"", null, "A man said: “Is this your wallet?”"],
    ["\"da! hvala!\" rekla je Ana.", null, "“Yes! Thank you!” said Ana."],
    ["na kraju je bila srećna. \"hvala Bogu!\"", null, "In the end she was happy. “Thank God!”"],
  ], questions: [
    ["Where did Ana go?", "To the market", "To the bank", "To the hotel"],
    ["What was missing?", "Her wallet", "Her phone", "Her key"],
    ["Who had it?", "A man", "A friend", "Her husband"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
