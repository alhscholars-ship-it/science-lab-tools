import {
  type ChatTurn,
  type SectionResponse,
  getLastAssistantContent,
  isFollowUpDetailRequest,
} from "./conversation-memory";

export function handleWorldAndHistorySection(
  q: string,
  ur: boolean,
  conv: ChatTurn[] = [],
): SectionResponse | null {
  const low = q.toLowerCase();
  const last = getLastAssistantContent(conv);

  if (isFollowUpDetailRequest(q)) {
    if (/\b(pakistan|islamabad|jinnah|iqbal)\b/i.test(last)) {
      return {
        introduction: "Pakistan Studies: Geography, Provinces & Key Facts",
        explanation: ur
          ? "Pakistan ki mazeed ahem maloomat:\n• Subay (Provinces): Punjab, Sindh, Khyber Pakhtunkhwa (KPK), Balochistan, aur Gilgit-Baltistan / Azad Jammu & Kashmir.\n• Darya (Rivers): Darya-e-Sindh (Indus), Jhelum, Chenab, Ravi, aur Sutlej.\n• Qaumi Alamat: Qaumi zuban Urdu, currency Pakistani Rupee (PKR), qaumi phool Chambeli (Jasmine), qaumi khel Hockey, aur duniya ki doosri sab se unchi choti K2 (8,611 m) Pakistan mein hai."
          : "Further key facts about Pakistan:\n• Administrative Regions: Punjab, Sindh, Khyber Pakhtunkhwa, Balochistan, Gilgit-Baltistan, and Azad Jammu & Kashmir.\n• Major Rivers: Indus, Jhelum, Chenab, Ravi, and Sutlej.\n• National Symbols & Landmarks: National language Urdu, currency PKR, national flower Jasmine, and home to K2 (8,611 m), the world's second-highest peak.",
        formula: null,
      };
    }
    if (/\b(quaid|jinnah)\b/i.test(last)) {
      return {
        introduction: "Biography: Quaid-e-Azam's Achievements & Quotes",
        explanation: ur
          ? "Quaid-e-Azam Muhammad Ali Jinnah ki ahem khidmat:\n• 1913 mein All-India Muslim League mein shamuliyat aur 1934 se us ki qiyadat.\n• 23 March 1940 ko Qarardad-e-Pakistan (Lahore Resolution) ki manzoori.\n• 14 August 1947 ko Pakistan ke pehle Governor-General bane.\n• Mashhoor Qaul: 'Iman, Ittehad, Tanzeem' (Faith, Unity, Discipline)."
          : "Key milestones of Quaid-e-Azam Muhammad Ali Jinnah:\n• Joined the All-India Muslim League in 1913 and led its reorganization from 1934.\n• Presided over the historic Lahore Resolution on 23 March 1940.\n• Became Pakistan's first Governor-General on 14 August 1947.\n• Guiding motto: 'Faith, Unity, Discipline' (Iman, Ittehad, Tanzeem).",
        formula: null,
      };
    }
    if (/\b(billionaire|elon\s+musk|wealth)\b/i.test(last)) {
      return {
        introduction: "Global Economy: Top Billionaires Breakdown",
        explanation: ur
          ? "Duniya ke top billionaires ki daulat un ki companies ke shares par mabni hoti hai:\n• Elon Musk: Tesla, SpaceX, aur xAI ke sarbarah.\n• Jeff Bezos: Amazon aur Blue Origin ke bani.\n• Mark Zuckerberg: Meta (Facebook, Instagram, WhatsApp) ke CEO.\n• Larry Ellison: Oracle ke co-founder."
          : "The world's wealthiest individuals hold most of their net worth in company equity:\n• Elon Musk: CEO/founder of Tesla, SpaceX, and xAI.\n• Jeff Bezos: Founder of Amazon and Blue Origin.\n• Mark Zuckerberg: Co-founder and CEO of Meta.\n• Larry Ellison: Co-founder of Oracle.",
        formula: null,
      };
    }
  }

  if (/\b(quaid|quid|qaid|jinnah|baba\s*e\s*qaum)\b/.test(low)) {
    return {
      introduction: "Notable Figures: Quaid-e-Azam Muhammad Ali Jinnah",
      explanation: ur
        ? "Quaid-e-Azam Muhammad Ali Jinnah (25 December 1876 – 11 September 1948) Bani-e-Pakistan (Founder of Pakistan), aik azeem qanoondan (barrister), aur statesman thay. Unhon ne All-India Muslim League ki qiyadat karte hue Barr-e-Sagheer ke Musalmanon ke liye alag watan Pakistan hasil kiya aur 14 August 1947 ko Pakistan ke pehle Governor-General bane. Un ka qaumi paigham 'Iman, Ittehad, Tanzeem' hai."
        : "Quaid-e-Azam Muhammad Ali Jinnah (25 December 1876 – 11 September 1948) was a barrister, statesman, and the Founder of Pakistan. Leading the All-India Muslim League, he spearheaded the movement that established Pakistan on 14 August 1947 and served as its first Governor-General. His guiding motto was 'Faith, Unity, Discipline.'",
      formula: null,
    };
  }

  if (/\b(allama\s*iqbal|muhammad\s*iqbal|shair\s*e\s*mashriq)\b/.test(low)) {
    return {
      introduction: "Notable Figures: Allama Muhammad Iqbal",
      explanation: ur
        ? "Allama Muhammad Iqbal (9 November 1877 – 21 April 1938) Mufakkir-e-Pakistan aur Shair-e-Mashriq thay. Unhon ne 1930 ke Khutba-e-Allahabad mein alag Muslim riyasat ka tasawwur pesh kiya aur Urdu o Farsi shairi (Bang-e-Dra, Bal-e-Jibril, Asrar-e-Khudi) ke zariye khudi aur bedari ka paigham diya."
        : "Allama Muhammad Iqbal (9 November 1877 – 21 April 1938) was a philosopher, poet, and thinker known as the spiritual father of Pakistan, famous for his 1930 Allahabad Address and poetry in Urdu and Persian.",
      formula: null,
    };
  }

  if (/\b(sir\s*syed|syed\s*ahmad\s*khan|aligarh)\b/.test(low)) {
    return {
      introduction: "Notable Figures: Sir Syed Ahmad Khan",
      explanation: ur
        ? "Sir Syed Ahmad Khan (1817–1898) aik azeem musleh (reformer) aur taleemi rahnuma thay jinhon ne Aligarh Movement shuru ki aur 1875 mein Muhammadan Anglo-Oriental College (baad mein Aligarh Muslim University) qaim kiya taake Musalman jadeed science aur taleem hasil kar sakein."
        : "Sir Syed Ahmad Khan (1817–1898) was a 19th-century educator and reformer who founded the Aligarh Movement and the Muhammadan Anglo-Oriental College (later Aligarh Muslim University) to promote modern scientific education.",
      formula: null,
    };
  }

  if (/\b(abdul\s*qadeer|dr\s*qadeer|aq\s*khan|mohsin\s*e\s*pakistan)\b/.test(low)) {
    return {
      introduction: "Science & History: Dr. Abdul Qadeer Khan",
      explanation: ur
        ? "Dr. Abdul Qadeer Khan (1936–2021) aik mashhoor Pakistani nuclear physicist aur metallurgical engineer thay jinhon ne Pakistan ke uranium enrichment aur nuclear defense program mein markazi kirdar ada kiya."
        : "Dr. Abdul Qadeer Khan (1936–2021) was a Pakistani nuclear physicist and metallurgical engineer who played a leading role in Pakistan's nuclear enrichment and defense program.",
      formula: null,
    };
  }

  if (/\b(khwarizmi|ibn\s*sina|avicenna|jabir|hayyan|ibn\s*al\s*haytham|golden\s*age)\b/.test(low)) {
    return {
      introduction: "Islamic Golden Age: Scientists & Scholars",
      explanation: ur
        ? "Islamic Golden Age ke azeem sciencedanon ne jadeed science ki bunyad rakhi: Al-Khwarizmi (Algebra aur Algorithms ke bani), Ibn Sina (Al-Qanun fi al-Tibb), Jabir bin Hayyan (Chemistry ke bani), aur Ibn al-Haytham (Optics aur scientific method ke bani)."
        : "Scholars of the Islamic Golden Age laid key scientific foundations: Al-Khwarizmi (algebra and algorithms), Ibn Sina (medicine), Jabir ibn Hayyan (early chemistry), and Ibn al-Haytham (optics and experimental method).",
      formula: null,
    };
  }

  if (/\b(einstein|albert\s*einstein|relativity)\b/.test(low)) {
    return {
      introduction: "Science & History: Albert Einstein",
      explanation: ur
        ? "Albert Einstein (1879–1955) 20th century ke mashhoor tareen theoretical physicist thay jinhon ne Theory of Relativity aur mass-energy equivalence (E = mc²) pesh ki aur 1921 mein photoelectric effect par Nobel Prize jeeta."
        : "Albert Einstein (1879–1955) was a theoretical physicist renowned for the Theory of Relativity, mass-energy equivalence (E = mc²), and the 1921 Nobel Prize in Physics for the photoelectric effect.",
      formula: "E = mc²",
    };
  }

  if (/\b(changez|chengiz|genghis|mongol)\b/.test(low)) {
    return {
      introduction: "History Engine: Changez Khan (Genghis Khan)",
      explanation: ur
        ? "Changez Khan (Genghis Khan, c. 1162-1227), jin ka asal naam Temujin tha, ne Mongol qabail ko muttahid kar ke Mongol Empire ki bunyad rakhi, jo tareekh ki sab se bari barri-azami saltanaton mein se aik bani."
        : "Changez Khan (Genghis Khan, c. 1162-1227), born Temujin, united Mongol tribes and founded the Mongol Empire, one of the largest contiguous land empires in history.",
      formula: null,
    };
  }

  if (/\b(bruce\s*lee|jeet\s*kune\s*do)\b/.test(low)) {
    return {
      introduction: "World & Cinema: Bruce Lee",
      explanation: ur
        ? "Bruce Lee (1940-1973) aik mashhoor martial artist, adaakar, aur falsafi thay jinhon ne martial arts aur Jeet Kune Do ko duniya bhar mein maqbool banaya."
        : "Bruce Lee (1940-1973) was a martial artist, actor, and philosopher who popularized martial arts globally and founded Jeet Kune Do.",
      formula: null,
    };
  }

  if (/\b(pakintan|pakistaan|pakistan)\b/.test(low)) {
    return {
      introduction: "History & Geography: Pakistan",
      explanation: ur
        ? "Pakistan 14 August 1947 ko wajood mein aaya. Is ke qiyam mein Quaid-e-Azam Muhammad Ali Jinnah aur Allama Iqbal ka kirdar markazi raha; capital Islamabad hai aur 5 provinces hain."
        : "Pakistan gained independence on 14 August 1947, shaped by Quaid-e-Azam Muhammad Ali Jinnah and Allama Iqbal, with Islamabad as its capital.",
      formula: null,
    };
  }

  if (/\b(billionaire|billionaires|richest|amer|ameer|elon\s*musk|jeff\s*bezos)\b/.test(low)) {
    return {
      introduction: "Global Economy: Wealth & Billionaires",
      explanation: ur
        ? "Duniya ke sab se ameer afraad ki darjabandi stock market aur company valuations ke mutabiq badalti rehti hai. Tech, space, aur retail ki bari companies se juray afraad—maslan Elon Musk, Jeff Bezos, Mark Zuckerberg, aur Larry Ellison—aksar ooperi maqamat par rehte hain."
        : "Global billionaire rankings shift with market valuations, with leaders in technology, space, and commerce—such as Elon Musk, Jeff Bezos, Mark Zuckerberg, and Larry Ellison—frequently at the top.",
      formula: null,
    };
  }

  if (/\b(ghalib|mir\s+taqi\s+mir|islam|islamic\s+history|world\s+history|history|tareekh|continent|ocean)\b/.test(low)) {
    return {
      introduction: "World & History Engine",
      explanation: ur
        ? "Tareekh, adab, aur duniya ke geography ke mutabiq har daur ne science, falsafay, aur tamaddun ko agay barhaya. Kisi khaas shakhsiyat (maslan Quaid-e-Azam, Allama Iqbal, Einstein, Changez Khan) ya mulk ka naam likhein to tafseel bata doon ga."
        : "Across world and Islamic history, science, literature, and governance evolved through major civilizations and thinkers. Name a specific figure (such as Quaid-e-Azam, Allama Iqbal, Einstein, or Genghis Khan) or country for details.",
      formula: null,
    };
  }

  return null;
}
