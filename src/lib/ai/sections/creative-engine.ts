import {
  type ChatTurn,
  type SectionResponse,
  getLastAssistantContent,
  normalizeInput,
} from "./conversation-memory";

function buildIslamicStory(ur: boolean): string {
  if (ur) {
    return [
      "Bharose aur Sabr ka Waqia",
      "",
      "Ek chote se shehar mein Bilal naam ka aik mehnatkash shopkeeper rehta tha. Us ka karobar chota tha, lekin us ki sachai aur amanatdari poore mohalle mein mashhoor thi. Aik mushkil waqt aaya jab mehangai ki wajah se us ka kaam ruk gaya aur us par qarz ka bojh barh gaya.",
      "",
      "Kuch logon ne mashwara diya ke woh wazan mein her-pher kar le ya ghatiya maal bech de taake nuqsan poora ho jaye. Bilal ne gehri saans li aur kaha: Rizq dene wali zaat Allah ki hai, aur jo cheez amanat ya sachai ke khilaf ho, us mein barkat nahi hoti.",
      "",
      "Agle hi din aik musafir dukan par aaya jo safar ki thakan se choor tha. Bilal ne usay pani pilaya, aaram karne ka mauqa diya, aur apne paas mojood aakhri khane mein se hissa diya. Musafir jaate waqt aik chabi aur khat chhor gaya jis mein likha tha ke us ke bhai ki dukan doosre hissay mein band pari hai aur usay aik imandar banday ki zaroorat hai.",
      "",
      "Woh chabi Bilal ke liye naye aaghaz ka zariya bani. Bilal ne seekha ke mushkil waqt mein sabr aur imandari kabhi zaaya nahi jate.",
    ].join("\n");
  }

  return [
    "A Story of Patience and Integrity",
    "",
    "Bilal was a modest shopkeeper known across his neighborhood for honesty even when business was slow. When a prolonged slump left him short of funds, someone suggested cutting corners on quality to recover quickly. Bilal refused, believing that true barakah comes with honesty and trust.",
    "",
    "That evening, a weary traveler stopped by Bilal's shop. Although Bilal had very little left for himself, he shared his meal and offered a place to rest. Before leaving, the traveler entrusted Bilal with a key and a note pointing to a small workshop across town whose owner needed a trustworthy manager.",
    "",
    "That opportunity helped Bilal rebuild steadily. The story reminds us that patience and integrity during hardship often open doors in ways we do not expect.",
  ].join("\n");
}

function buildGeneralStory(ur: boolean): string {
  if (ur) {
    return [
      "Chingari se Chiragh Tak",
      "",
      "Daniyal roz shaam ko aik purani kitab ki dukan par baith kar math aur science ke sawalat hal karta. Pehli baar us ke sawalat ghalat hotay thay, lekin us ne har ghalti ki wajah likhna shuru ki.",
      "",
      "Chhe maheenay baad wohi Daniyal doosray students ko mushkil concepts aasaan zuban mein samjhanay laga. Mehnat aur lagatar mashq ne us ka dar khatam kar diya.",
    ].join("\n");
  }

  return [
    "From Spark to Steady Light",
    "",
    "Daniyal spent every evening working through math and science problems one step at a time. Early mistakes discouraged him at first, until he began recording why each error happened and correcting his method.",
    "",
    "Within a few months, consistent practice turned confusion into clarity, allowing him to help classmates grasp difficult ideas simply.",
  ].join("\n");
}

export function handleCreativeSection(
  q: string,
  ur: boolean,
  conv: ChatTurn[] = [],
): SectionResponse | null {
  const norm = normalizeInput(q);
  const last = getLastAssistantContent(conv);

  if (/\b(photo|image|pic|picture|tasveer)\b/.test(norm) && /\b(promp|prompt)\b/.test(norm)) {
    const isIslamic = /\b(bilal|islamic|shopkeeper|barakah|sabr)\b/i.test(last);
    return {
      introduction: "Image Prompt",
      explanation: isIslamic
        ? "Cinematic warm lighting illustration of a humble shopkeeper (Bilal) at a small wooden shop counter sharing bread with a tired traveler at dusk, realistic editorial art, soft golden hour light, detailed textures, 4k."
        : "Cinematic editorial illustration of a focused student solving math and science equations at a warm wooden desk in evening light, clean composition, realistic detail, 4k.",
      formula: null,
    };
  }

  if (/\b(roaman|roman)\b.*\b(urdu)\b/.test(norm) && /\b(do|de|btao|batao|likh|naswe|answer|story|kahani|waqia)\b/.test(norm)) {
    if (/\b(bilal|patience|integrity|islamic|shopkeeper|waqia|story)\b/i.test(last)) {
      return {
        introduction: "Story",
        explanation: buildIslamicStory(true),
        formula: null,
      };
    }
  }

  if (/\b(story|kahani|waqia)\b/.test(norm)) {
    const isIslamic = /\b(islamic|islam|allah|prophet|rasool|sahaba|bilal)\b/i.test(norm);
    return {
      introduction: "Story",
      explanation: isIslamic ? buildIslamicStory(ur) : buildGeneralStory(ur),
      formula: null,
    };
  }

  return null;
}
