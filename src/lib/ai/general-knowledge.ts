export type GeneralKnowledgeEntry = {
  keywords: string[];
  title: string;
  category: string;
  explanation: string;
  romanUrduExplanation: string;
};

export const generalKnowledgeEntries: GeneralKnowledgeEntry[] = [
  {
    keywords: [
      "history of islam",
      "islamic history",
      "islam ki tareekh",
      "islami tareekh",
      "seerah",
      "khilafat",
      "islamic golden age",
    ],
    title: "History of Islam & Islamic Civilization",
    category: "Islamic History",
    explanation:
      "Islamic history begins in 7th-century Arabia with Prophet Muhammad (peace be upon him) in Makkah and Madinah, followed by the Rashidun Caliphate, Umayyad, Abbasid, and later dynasties. During the Islamic Golden Age, scholars made major contributions to science, mathematics, medicine, astronomy, and philosophy.",
    romanUrduExplanation:
      "Islami tareekh 7th century mein Makkah aur Madinah se shuru hoti hai, jis ke baad Khilafat-e-Rashida, Umayyad, Abbasid, aur digar daur aaye. Islami Golden Age mein science, riyazi, tib, astronomy, aur falsafay mein baray kaam hue.",
  },
  {
    keywords: [
      "islamic battles",
      "battle of badr",
      "battle of uhud",
      "battle of khandaq",
      "ghazwa badr",
      "ghazwa uhud",
      "ghazwa khandaq",
      "fatah makkah",
      "jang",
      "battles in islam",
    ],
    title: "Major Battles in Early Islamic History",
    category: "Islamic History & Battles",
    explanation:
      "Key early battles in Islamic history include the Battle of Badr (624 CE), the Battle of Uhud (625 CE), the Battle of the Trench / Khandaq (627 CE), and the peaceful conquest of Makkah (630 CE). Together, they shaped the survival, defense, and early expansion of the Muslim community.",
    romanUrduExplanation:
      "Ibtidai islami tareekh ki ahem jangon/ghazwat mein Ghazwa-e-Badr (624 CE), Ghazwa-e-Uhud (625 CE), Ghazwa-e-Khandaq (627 CE), aur Fatah Makkah (630 CE) shamil hain, jinhon ne musalman muashray ke baqa aur aage barhne mein ahem kirdar ada kiya.",
  },
  {
    keywords: [
      "history of pakistan",
      "pakistan history",
      "pakistan ki tareekh",
      "1947",
      "1940",
      "lahore resolution",
      "qarardad e pakistan",
      "1857",
      "independence of pakistan",
      "qiyam e pakistan",
    ],
    title: "History of Pakistan",
    category: "Pakistan History",
    explanation:
      "Pakistan's history includes ancient Indus Valley roots, Muslim rule in South Asia, the 1857 War of Independence, the Pakistan Movement led by Quaid-e-Azam Muhammad Ali Jinnah and Allama Iqbal, the 1940 Lahore Resolution, and independence on August 14, 1947, followed by constitutional and institutional development.",
    romanUrduExplanation:
      "Pakistan ki tareekh mein Sindh aur Punjab ki qadeem tahzeebon se le kar South Asia ka muslim daur, 1857 ki jang-e-azadi, Quaid-e-Azam aur Allama Iqbal ki qayadat mein Tahreek-e-Pakistan, 1940 ki Qarardad-e-Lahore, aur 14 August 1947 ko azaadi shamil hain.",
  },
  {
    keywords: [
      "world history",
      "all world history",
      "history of the world",
      "duniya ki tareekh",
      "tareekh",
      "industrial revolution",
      "world war",
      "ancient civilizations",
      "history",
    ],
    title: "Overview of World History",
    category: "World History",
    explanation:
      "World history spans early human societies and river-valley civilizations (such as Mesopotamia, Egypt, Indus, and China), classical empires, trade networks like the Silk Road, the Industrial Revolution, two World Wars in the 20th century, decolonization, and the modern digital and space era.",
    romanUrduExplanation:
      "Duniya ki tareekh mein qadeem tahzeebein (Mesopotamia, Misr, Indus, China), bari saltanatein, tijarati raastay, Industrial Revolution, 20th century ki do World Wars, aur jadeed digital/space daur shamil hain.",
  },
  {
    keywords: [
      "mirza ghalib",
      "ghalib",
      "mirza asadullah khan",
      "asadullah beg khan",
    ],
    title: "Mirza Ghalib",
    category: "Literature & History",
    explanation:
      "Mirza Asadullah Baig Khan, known as Mirza Ghalib (1797–1869), was a celebrated Urdu and Persian poet during the late Mughal era in Delhi. He is widely remembered for philosophical depth, emotional nuance, and timeless ghazals and letters.",
    romanUrduExplanation:
      "Mirza Asadullah Baig Khan, jinhein Mirza Ghalib (1797–1869) kaha jata hai, Dilli ke aakhri Mughlia daur ke mashhoor Urdu aur Farsi shayar thay. Woh apni gahri falsafana soch, nazakat-e-khayal, aur la-zawal ghazlon aur khutoot ke liye jane jate hain.",
  },
  {
    keywords: [
      "mir taqi mir",
      "meer taqi meer",
      "meer taqi",
      "mir taqi",
      "meor",
      "khuda e sukhan",
    ],
    title: "Mir Taqi Mir",
    category: "Literature & History",
    explanation:
      "Mir Taqi Mir (c. 1723–1810) was a foundational classical Urdu poet, widely honored as 'Khuda-e-Sukhan' (God of Poetry). His ghazals and masnavis shaped classical Urdu poetry with simplicity, emotional sincerity, and pathos.",
    romanUrduExplanation:
      "Mir Taqi Mir (c. 1723–1810) Urdu shayari ke buniyadi aur azeem shayaron mein shumar hotay hain, jinhein 'Khuda-e-Sukhan' ka laqab diya gaya. Un ki ghazlon aur masnaviyon mein sadagi, dard-o-soz, aur jazbati gehrai numayan hai.",
  },
  {
    keywords: [
      "elon musk",
      "alon musk",
      "elonmusk",
      "alonmusk",
      "spacex",
      "tesla",
    ],
    title: "Elon Musk",
    category: "Technology & Business",
    explanation:
      "Elon Musk is a business magnate and engineer known for leading companies such as SpaceX (reusable rockets and spaceflight), Tesla (electric vehicles and energy storage), and xAI.",
    romanUrduExplanation:
      "Elon Musk aik mashhoor business leader aur engineer hain jo SpaceX (rockets aur space missions), Tesla (electric cars aur energy systems), aur xAI jaisi companies ki qayadat ke liye jane jate hain.",
  },
  {
    keywords: [
      "richest person",
      "richest man",
      "wealthiest person",
      "billionaire",
      "ameer admi",
      "sab se ameer",
      "most wealthy",
    ],
    title: "Wealth & Global Billionaires",
    category: "Global Economy",
    explanation:
      "Global billionaire rankings fluctuate regularly with stock market and company valuations. Business figures associated with major tech, aerospace, and retail companies—such as Elon Musk, Jeff Bezos, Mark Zuckerberg, and Larry Ellison—frequently appear near the top of wealth trackers.",
    romanUrduExplanation:
      "Duniya ke sab se ameer afraad ki darjabandi stock market aur company valuations ke mutabiq waqt ke saath badalti rehti hai. Tech, space, aur retail ki bari companies se juray afraad—maslan Elon Musk, Jeff Bezos, Mark Zuckerberg, aur Larry Ellison—aksar ooperi maqamat par rehte hain.",
  },
  {
    keywords: [
      "allama iqbal",
      "iqbal",
      "poet of the east",
    ],
    title: "Allama Muhammad Iqbal",
    category: "History & Literature",
    explanation:
      "Allama Muhammad Iqbal (1877–1938) was a philosopher, poet, and thinker in British India whose poetry and political vision inspired the movement for an independent Muslim state in South Asia.",
    romanUrduExplanation:
      "Allama Muhammad Iqbal (1877–1938) aik azeem falsafi, shayar, aur mufakkir thay. Un ki shayari aur fikr ne Junubi Asia mein musalmanon ke liye alag watan ke khawab aur tahreek ko jila bakhshi.",
  },
  {
    keywords: [
      "pakistan",
      "pakintan",
      "pakistaan",
      "islamabad",
      "quaid e azam",
      "muhammad ali jinnah",
    ],
    title: "Pakistan",
    category: "World Geography",
    explanation:
      "Pakistan is a country in South Asia established on August 14, 1947, with Islamabad as its capital. It features diverse landscapes ranging from the Indus plains and Thar desert to high mountain ranges like the Karakoram and Himalayas.",
    romanUrduExplanation:
      "Pakistan Junubi Asia ka aik mulk hai jo 14 August 1947 ko qaim hua aur is ka dar-ul-hukoomat Islamabad hai. Yahan Darya-e-Sindh ke maidanon aur sehraon se le kar Karakoram aur Himalaya ke buland paharon tak mukhtalif manazir paaye jate hain.",
  },
  {
    keywords: [
      "continents",
      "seven continents",
      "world continents",
      "how many continents",
      "bar e azam",
      "bar-e-azam",
    ],
    title: "Continents of the World",
    category: "World Geography",
    explanation:
      "Earth has seven major continents by standard convention: Asia, Africa, North America, South America, Antarctica, Europe, and Australia (Oceania). Asia is the largest by both area and population.",
    romanUrduExplanation:
      "Aam taur par duniya mein 7 baray bar-e-azam (continents) mane jate hain: Asia, Africa, North America, South America, Antarctica, Europe, aur Australia (Oceania). Raqbay aur aabadi donon ke lehaz se Asia sab se bara hai.",
  },
  {
    keywords: [
      "oceans",
      "five oceans",
      "world oceans",
      "how many oceans",
      "samundar",
    ],
    title: "Oceans of the World",
    category: "World Geography",
    explanation:
      "The global ocean is commonly divided into five ocean basins: the Pacific Ocean, Atlantic Ocean, Indian Ocean, Southern Ocean, and Arctic Ocean. The Pacific Ocean is the largest and deepest.",
    romanUrduExplanation:
      "Duniya ke samundaron ko aam taur par 5 hisson mein taqseem kiya jata hai: Pacific Ocean, Atlantic Ocean, Indian Ocean, Southern Ocean, aur Arctic Ocean. Pacific Ocean sab se bara aur sab se gahra samundar hai.",
  },
  {
    keywords: [
      "earth",
      "zameen",
      "planet earth",
      "duniya",
    ],
    title: "Planet Earth",
    category: "World & Earth",
    explanation:
      "Earth is the third planet from the Sun and the only known astronomical body harboring life. About 71% of its surface is covered by water, with a protective atmosphere and magnetic field.",
    romanUrduExplanation:
      "Zameen (Earth) Sooraj se teesra sayyara hai aur ab tak maloom honay walon mein wahid jagah hai jahan zindagi mojood hai. Is ki satah ka taqreeban 71% hissa pani par mushtamil hai.",
  },
  {
    keywords: [
      "solar system",
      "sun",
      "sooraj",
      "planets",
      "sayyaray",
    ],
    title: "Solar System",
    category: "Space & World",
    explanation:
      "The Solar System consists of the Sun and the astronomical objects bound to it by gravity, including eight major planets: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, and Neptune.",
    romanUrduExplanation:
      "Solar System mein Sooraj aur woh tamam ajram-e-falaki shamil hain jo kashish-e-siqal (gravity) se is se bandhay hain, jin mein 8 baray sayyaray shamil hain: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, aur Neptune.",
  },
];

function scoreEntry(lowerQuestion: string, entry: GeneralKnowledgeEntry): number {
  let score = 0;
  for (const kw of entry.keywords) {
    const normalized = kw.trim().toLowerCase();
    if (!normalized) continue;
    if (lowerQuestion.includes(normalized)) {
      score += normalized.includes(" ") ? 3 : 1;
    }
  }
  return score;
}

export function findGeneralKnowledgeMatches(
  question: string,
  limit = 3,
): GeneralKnowledgeEntry[] {
  const lower = question.toLowerCase();

  return generalKnowledgeEntries
    .map((entry) => ({ entry, score: scoreEntry(lower, entry) }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.entry);
}

export function findGeneralKnowledge(
  question: string,
): GeneralKnowledgeEntry | null {
  const matches = findGeneralKnowledgeMatches(question, 1);
  return matches[0] ?? null;
}
