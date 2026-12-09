export type StoryKind = "islamic" | "emotional" | "general";

export function isStoryRequest(question: string): boolean {
  const lower = question.toLowerCase();
  return /\b(story|stories|islamic\s+story|emotional\s+story|kahani|kahanian|qissa|waqia|waqea)\b/.test(
    lower,
  );
}

export function detectStoryKind(question: string): StoryKind {
  const lower = question.toLowerCase();
  if (
    /\b(islam|islamic|nabi|rasool|sahaba|madina|makkah|quran|allah|sabr|amanat|waqia)\b/.test(
      lower,
    )
  ) {
    return "islamic";
  }
  if (
    /\b(emotional|jazbati|dil|maa|baap|walid|walida|dosti|sacrifice|qurbani|aansoo|dard)\b/.test(
      lower,
    )
  ) {
    return "emotional";
  }
  return "general";
}

const ISLAMIC_STORY_RU = `Bharose aur Sabr ka Waqia

Ek chote se shehar mein Bilal naam ka aik mehnatkash naujawan rehta tha. Us ka karobar chota tha, lekin us ki sachai aur amanatdari poore mohalle mein mashhoor thi. Aik mushkil waqt aaya jab barish aur mehangai ki wajah se us ka kaam ruk gaya aur us par qarz ka bojh barh gaya.

Kuch logon ne mashwara diya ke woh wazan mein thori si her-pher kar le ya ghatiya maal bech de taake nuqsan poora ho jaye. Bilal ne gehri saans li aur kaha: "Rizq dene wali zaat Allah ki hai, aur jo cheez amanat ya sachai ke khilaf ho, us mein barkat nahi hoti."

Agle hi din aik musafir dukan par aaya jo safar ki thakan se choor tha. Bilal ne usay pani pilaya, aaram karne ka mauqa diya, aur jab musafir ne apni bhook aur majboori ka zikr kiya to Bilal ne apne paas mojood aakhri khane mein se hissa diya. Musafir jaate waqt aik purani chabi aur aik chota sa khat chhor gaya jis mein likha tha ke us ke bhai ki dukan shehar ke doosre hissay mein band pari hai aur usay aik imandar banday ki zaroorat hai.

Woh chabi Bilal ke liye naye aaghaz ka zariya bani. Bilal ne seekha ke mushkil waqt mein sabr aur imandari kabhi zaaya nahi jate—Allah madad ka rasta aise waqt mein kholta hai jab insaan umeed aur sachai donon thaame rakhe.`;

const EMOTIONAL_STORY_RU = `Khamosh Dua

Hamza bara ho kar shehar ke bare daftar mein masroof ho gaya. Waqt guzarta gaya aur phone calls sirf zaroorat ya chuttiyon tak mehdood reh gayin. Us ki walida gaon ke chote se ghar mein akeli rehti thin, lekin un ke har phone call mein aik hi jumla hota: "Beta, apna khayal rakhna, khana waqt par khana."

Aik sham Hamza ko ghar ki purani almari se aik diary mili. Pehle safhay par us ke bachpan ki pehli kamai ka zikr tha—jab us ne school ke competition mein chota sa inaam jeeta tha. Us ke neeche likha tha: "Aaj mera beta muskura raha tha, aaj mera din poora ho gaya." Pichlay baras ke safhon par sirf tareekhein likhi thin aur saath likha tha: "Aaj phir call aayi, 2 minute baat hui—dil bhar aaya, par shukar hai ke woh khairiyat se hai."

Us raat Hamza se raha nahi gaya. Us ne kaam band kiya aur aglay din subah bina bataye gaon nikal para. Jab woh darwaze par khara hua to walida ki aankhon mein aansoo thay—gham ke nahi, balke us khushi ke jo barason ke intezar ke baad milti hai.

Hamza ne un ka haath thaama aur kaha: "Ammi, ab kaam baad mein, pehle aap." Us din usay samajh aaya ke waqt ki sab se qeemat cheez paisa nahi, balke apnon ke saath bitaye hue pal hain.`;

const GENERAL_STORY_RU = `Choti Si Roshni

Aik gao mein aik kumhar rehta tha jo mitti ke chiragh banata tha. Aik dafa andhi aayi aur bazaar ki roshniyan bujh gayin. Logon ne socha ke aaj raat andhera hi rahe ga, lekin kumhar ne apne banaye hue chand chiragh jala kar ghar ke bahar rakh diye.

Pehle aik bachay ne aakar chiragh dekha, phir aas paas ke logon ne apne chiragh jalaye. Thoray hi waqt mein poore raaste par naram roshni phail gayi.

Sabaq yeh hai ke baray badlao aksar aik chote se qadam se shuru hotay hain—agar har koi apni jagah thori si roshni jala de to andhera khud-ba-khud kam hone lagta hai.`;

const ISLAMIC_STORY_EN = `A Story of Patience and Integrity

Bilal was a modest shopkeeper known across his neighborhood for honesty even when business was slow. When a prolonged slump left him short of funds, someone suggested cutting corners on quality to recover quickly. Bilal refused, believing that true barakah comes with honesty and trust.

That evening, a weary traveler stopped by Bilal's shop. Although Bilal had very little left for himself, he shared his meal and offered a place to rest. Before leaving, the traveler entrusted Bilal with a key and a note pointing to a small workshop across town whose owner needed a trustworthy manager.

That opportunity helped Bilal rebuild steadily. The story reminds us that patience and integrity during hardship often open doors in ways we do not expect.`;

const EMOTIONAL_STORY_EN = `The Quiet Note

As Hamza grew busy with career demands, his visits home became rare and his calls grew shorter. His mother never complained; she always ended every call by telling him to rest and eat well.

One evening, while sorting old keepsakes, Hamza found a notebook his mother had kept for years. Early pages recorded his childhood milestones with pride; later pages simply noted dates when she hoped to hear his voice or see him home.

The next morning, Hamza packed a bag and traveled back without warning. Seeing her face light up made him realize that no schedule is too tight for the people who shaped who we are.`;

const GENERAL_STORY_EN = `One Small Lamp

When a sudden storm knocked out power along a quiet street, people assumed the evening would stay dark. A local potter placed a few clay oil lamps outside his doorway and lit them.

Neighbors soon brought out lamps of their own, and before long a warm path of light stretched down the lane. Small actions, taken consistently, can brighten more than we imagine.`;

export function buildStoryResponse(
  question: string,
  isRomanUrdu: boolean,
): string {
  const kind = detectStoryKind(question);

  if (isRomanUrdu) {
    if (kind === "islamic") return ISLAMIC_STORY_RU;
    if (kind === "emotional") return EMOTIONAL_STORY_RU;
    return GENERAL_STORY_RU;
  }

  if (kind === "islamic") return ISLAMIC_STORY_EN;
  if (kind === "emotional") return EMOTIONAL_STORY_EN;
  return GENERAL_STORY_EN;
}
