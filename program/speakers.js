/* Speakers, hosts and daily field questions for the schedule.
   Wording follows the FORUMETRO Participant Guide and Host Briefing (Canva, December 2026).
   To add a photo, put the file in /photos and set `photo` on the entry below. */

window.SPEAKERS = {
  forumetro: {
    kind: "org",
    initials: "FM",
    photo: "../images/speakers/forumetro.png",
    name: { en: "Forumetro — JDC-ELKA", ja: "FORUMETRO（JDC-ELKA）", he: "פורומטרו — ג׳וינט אלכא" },
    role: { en: "Delegation team", ja: "視察団運営チーム", he: "צוות המשלחת" },
    bio: {
      en: "Led by JDC-ELKA, Forumetro brings together municipal planners, engineers, transport specialists and public-sector representatives to strengthen cooperation and prepare for the Gush Dan Metro project.",
      ja: "JDC-ELKAが主導するFORUMETROは、自治体の計画担当者、エンジニア、交通の専門家、公共部門の代表者を結び、グッシュ・ダン（テルアビブ都市圏）メトロ計画に向けた連携を強めています。",
      he: "פורומטרו, בהובלת ג׳וינט אלכא, מפגיש מתכננים עירוניים, מהנדסים, מומחי תחבורה ונציגי המגזר הציבורי כדי לחזק את שיתוף הפעולה ולהיערך לפרויקט המטרו בגוש דן.",
    },
  },
  bilik: {
    kind: "person",
    initials: "OB",
    photo: "../photos/Ofer%20Bilik.jpg",
    name: { en: "Arch. Ofer Bilik", ja: "オフェル・ビリック（建築家）", he: "אדר׳ עופר ביליק" },
    role: { en: "Architect and urban planner, Tokyo", ja: "建築家・都市計画家（東京）", he: "אדריכל ומתכנן ערים, טוקיו" },
    bio: {
      en: "A Japan-based architect and urban planner working to strengthen ties between Japan and Israel and foster collaboration in construction and property technology (ConTech and PropTech). His opening talk introduces Tokyo's rail network and the urban centers the delegation will visit.",
      ja: "日本を拠点とする建築家・都市計画家。日本とイスラエルの関係強化と、建設・不動産テック（ConTech・PropTech）分野での協力に取り組んでいます。開会の講演では、東京の鉄道網と視察する都市拠点を紹介します。",
      he: "אדריכל ומתכנן ערים הפועל ביפן לחיזוק הקשרים בין יפן לישראל ולקידום שיתופי פעולה בטכנולוגיות בנייה ונדל״ן (ConTech ו-PropTech). הרצאת הפתיחה שלו מציגה את רשת הרכבות של טוקיו ואת המרכזים העירוניים שנבקר בהם.",
    },
  },
  morichi: {
    kind: "person",
    initials: "SM",
    photo: "../images/speakers/morichi.png",
    name: { en: "Prof. Shigeru Morichi", ja: "森地茂 教授", he: "פרופ׳ שיגרו מוריצ׳י" },
    role: {
      en: "Professor Emeritus, GRIPS (National Graduate Institute for Policy Studies)",
      ja: "政策研究大学院大学（GRIPS）名誉教授",
      he: "פרופסור אמריטוס, GRIPS (המכון הלאומי ללימודי מדיניות)",
    },
    bio: {
      en: "Civil engineer and transport-policy scholar. He began his career at Japanese National Railways, was a professor at the University of Tokyo and Tokyo Tech, and headed the Institute for Transport Policy Studies.",
      ja: "土木工学者・交通政策研究者。日本国有鉄道でキャリアを始め、東京大学・東京工業大学の教授、運輸政策研究機構の会長を歴任しました。",
      he: "מהנדס אזרחי וחוקר מדיניות תחבורה. החל את דרכו ברכבות הלאומיות של יפן, כיהן כפרופסור באוניברסיטת טוקיו ובמכון הטכנולוגי של טוקיו, ועמד בראש המכון לחקר מדיניות התחבורה.",
    },
  },
  noyaki: {
    kind: "person",
    initials: "KN",
    photo: "../images/speakers/noyaki.png",
    name: { en: "Kazufumi Noyaki", ja: "野焼計史", he: "קזופומי נויאקי" },
    role: {
      en: "President, Metro Development; former senior Tokyo Metro executive",
      ja: "メトロ開発 代表取締役社長、元東京メトロ幹部",
      he: "נשיא Metro Development; לשעבר בכיר בטוקיו מטרו",
    },
    bio: {
      en: "Joined Tokyo Metro's predecessor in 1984 and later led its department for construction and infrastructure improvements. His firm specializes in railway engineering, design, construction supervision and under-track development.",
      ja: "1984年に東京メトロの前身である帝都高速度交通営団に入り、建設・改良部門を率いました。メトロ開発は鉄道の設計、施工監理、高架下・線路下の開発を専門としています。",
      he: "הצטרף ב-1984 לחברה שקדמה לטוקיו מטרו, ובהמשך עמד בראש המחלקה לבנייה ולשדרוג תשתיות. החברה שבראשה הוא עומד מתמחה בהנדסת רכבות, תכנון, פיקוח על בנייה ופיתוח מתחת למסילה.",
    },
  },
  "tokyo-metro": {
    kind: "org",
    initials: "TM",
    photo: "../images/speakers/tokyo-metro.png",
    name: { en: "Tokyo Metro", ja: "東京メトロ", he: "טוקיו מטרו" },
    role: { en: "International Business Department and station specialists", ja: "国際事業部と駅運営の専門家", he: "המחלקה לעסקים בינלאומיים ומומחי תחנות" },
    bio: {
      en: "Nine lines, 195 km and 180 stations. The exchange covers passenger circulation, safety, station renewal, passenger information and overnight maintenance.",
      ja: "9路線、195 km、180駅。乗客の流れ、安全、駅の更新、旅客案内、夜間保守について意見交換します。",
      he: "תשעה קווים, 195 ק״מ ו-180 תחנות. המפגש עוסק בזרימת נוסעים, בטיחות, חידוש תחנות, מידע לנוסעים ותחזוקת לילה.",
    },
  },
  "shibuya-city": {
    kind: "org",
    initials: "SC",
    photo: "../images/speakers/shibuya-city.png",
    name: { en: "Shibuya City", ja: "渋谷区", he: "רובע שיבויה" },
    role: { en: "Machizukuri (urban development) team", ja: "まちづくり担当", he: "צוות המאצ׳יזוקורי (פיתוח עירוני)" },
    bio: {
      en: "One of Tokyo's five central wards (population 238,000, 15.11 km²) and a major commercial and cultural center. The team discusses public–private collaboration around Shibuya Station.",
      ja: "東京都心5区の一つ（人口23.8万人、15.11 km²）で、商業・文化の中心です。渋谷駅周辺の官民連携について説明します。",
      he: "אחד מחמשת הרבעים המרכזיים של טוקיו (238,000 תושבים, 15.11 קמ״ר) ומרכז מסחרי ותרבותי מרכזי. הצוות יציג את שיתוף הפעולה הציבורי־פרטי סביב תחנת שיבויה.",
    },
  },
  tokyu: {
    kind: "org",
    initials: "TK",
    photo: "../images/speakers/tokyu.png",
    name: { en: "Tokyu Corporation", ja: "東急", he: "תאגיד טוקיו" },
    role: { en: "Rail, real estate and urban development", ja: "鉄道・不動産・まちづくり", he: "רכבות, נדל״ן ופיתוח עירוני" },
    bio: {
      en: "The Tokyu Group runs a major private railway network of nine lines, 99 stations and 110.7 km. The team presents Shibuya's redevelopment and Tokyu's rail-led Station City concept.",
      ja: "東急グループは9路線、99駅、110.7 kmの大手私鉄網を運営しています。渋谷の再開発と、鉄道を軸にした「駅まち」構想を紹介します。",
      he: "קבוצת טוקיו מפעילה רשת רכבות פרטית גדולה של תשעה קווים, 99 תחנות ו-110.7 ק״מ. הצוות יציג את ההתחדשות בשיבויה ואת תפיסת ״עיר התחנה״ המבוססת על הרכבת.",
    },
  },
  edakubo: {
    kind: "person",
    initials: "TE",
    photo: "../images/speakers/edakubo.png",
    name: { en: "Tatsuya Edakubo", ja: "枝久保達也", he: "טטסויה אדקובו" },
    role: { en: "Railway journalist and urban transport historian", ja: "鉄道ジャーナリスト・都市交通史研究家", he: "עיתונאי רכבות והיסטוריון של תחבורה עירונית" },
    bio: {
      en: "Award-winning author of books on the history of Tokyo's subway and on JR East's business strategy. He leads a neighborhood walk at Yutenji that looks at the suburban station's role in daily life.",
      ja: "東京の地下鉄の歴史やJR東日本の経営戦略に関する著書があり、受賞歴もあります。祐天寺で、郊外の駅が日々の暮らしに果たす役割をたどるまち歩きを案内します。",
      he: "סופר עטור פרסים שכתב על ההיסטוריה של הרכבת התחתית בטוקיו ועל האסטרטגיה העסקית של JR East. הוא מוביל סיור שכונתי ביוטנג׳י שבוחן את מקומה של תחנה פרברית בחיי היומיום.",
    },
  },
  motoyama: {
    kind: "person",
    initials: "YM",
    name: { en: "Yuichiro Motoyama", ja: "本山雄一郎", he: "יואיצ׳ירו מוטויאמה" },
    role: { en: "Manager, Shiodome Sio-Site Town Management", ja: "汐留シオサイト・タウンマネージメント マネージャー", he: "מנהל, Shiodome Sio-Site Town Management" },
    bio: {
      en: "Area management at Shiodome Sio-Site: how a town management organization coordinates public space, events and maintenance across a large redevelopment district.",
      ja: "汐留シオサイトのエリアマネジメント。大規模再開発地区で、公共空間、イベント、維持管理をどう調整しているかを紹介します。",
      he: "ניהול אזורי ב-Shiodome Sio-Site: כיצד ארגון לניהול רובע מתאם את המרחב הציבורי, האירועים והתחזוקה במתחם התחדשות גדול.",
    },
  },
  toei: {
    kind: "org",
    initials: "TO",
    photo: "../images/speakers/toei.png",
    name: { en: "Toei Transportation", ja: "東京都交通局（都営）", he: "טואיי (Toei)" },
    role: { en: "Public transport operator of the Tokyo Metropolitan Government", ja: "東京都の公営交通事業者", he: "מפעילת התחבורה הציבורית של ממשלת מטרופולין טוקיו" },
    bio: {
      en: "Runs four subway lines (109 km) and 1,447 buses on 126 routes (April 2025). The session looks at Toei's role in Tokyo's multi-operator network.",
      ja: "地下鉄4路線（109 km）とバス1,447両・126系統を運営しています（2025年4月）。多数の事業者が関わる東京の交通網での都営の役割を扱います。",
      he: "מפעילה ארבעה קווי רכבת תחתית (109 ק״מ) ו-1,447 אוטובוסים ב-126 קווים (אפריל 2025). המפגש עוסק בתפקידה ברשת התחבורה של טוקיו, שבה פועלים מפעילים רבים.",
    },
  },
  "oc-global": {
    kind: "org",
    initials: "OC",
    photo: "../images/speakers/oc-global.png",
    name: { en: "OC Global (Oriental Consultants Global)", ja: "オリエンタルコンサルタンツグローバル", he: "OC Global (Oriental Consultants Global)" },
    role: { en: "Engineering and planning consultancy", ja: "建設コンサルタント", he: "חברת ייעוץ להנדסה ותכנון" },
    bio: {
      en: "A Japanese engineering and planning consultancy with project experience in more than 150 countries. Its experts lead the walk through Shinjuku Station and Busta Shinjuku.",
      ja: "150か国以上で実績のある日本の建設コンサルタント。新宿駅とバスタ新宿の視察を案内します。",
      he: "חברת ייעוץ יפנית להנדסה ותכנון עם ניסיון בפרויקטים ביותר מ-150 מדינות. המומחים שלה מובילים את הסיור בתחנת שינג׳וקו וב-Busta Shinjuku.",
    },
  },
  embassy: {
    kind: "org",
    initials: "IL",
    photo: "../images/speakers/embassy.png",
    name: { en: "Embassy of Israel in Japan", ja: "駐日イスラエル大使館", he: "שגרירות ישראל ביפן" },
    role: { en: "Reception with the Israeli Ambassador to Japan", ja: "駐日イスラエル大使によるレセプション", he: "קבלת פנים עם שגריר ישראל ביפן" },
    bio: {
      en: "The embassy promotes diplomatic, economic and professional cooperation between Israel and Japan. The reception is a chance to discuss the study visit and future cooperation.",
      ja: "大使館はイスラエルと日本の外交・経済・専門分野での協力を推進しています。レセプションでは視察と今後の協力について話し合います。",
      he: "השגרירות מקדמת שיתוף פעולה דיפלומטי, כלכלי ומקצועי בין ישראל ליפן. קבלת הפנים היא הזדמנות לשוחח על המשלחת ועל שיתופי פעולה בעתיד.",
    },
  },
  setagaya: {
    kind: "org",
    initials: "SG",
    photo: "../images/speakers/setagaya.png",
    name: { en: "Setagaya City", ja: "世田谷区", he: "רובע סטגאיה" },
    role: { en: "Kitazawa District Machizukuri Division", ja: "北沢総合支所 街づくり課", he: "אגף המאצ׳יזוקורי של מחוז קיטאזאווה" },
    bio: {
      en: "Tokyo's most populous special ward (population 957,000, 58.05 km²), largely residential. The division presents community-led development along the former Odakyu railway corridor.",
      ja: "東京23区で最も人口の多い区（人口95.7万人、58.05 km²）で、住宅地が中心です。小田急線の線路跡地に沿った住民参加のまちづくりを紹介します。",
      he: "הרובע המאוכלס ביותר בטוקיו (957,000 תושבים, 58.05 קמ״ר), ברובו מגורים. האגף יציג פיתוח בהובלת הקהילה לאורך תוואי המסילה הישן של אודקיו.",
    },
  },
  odakyu: {
    kind: "org",
    initials: "OD",
    photo: "../images/speakers/odakyu.png",
    name: { en: "Odakyu Electric Railway", ja: "小田急電鉄", he: "אודקיו (Odakyu)" },
    role: { en: "Private railway and neighborhood development", ja: "私鉄・沿線まちづくり", he: "רכבת פרטית ופיתוח שכונות" },
    bio: {
      en: "A major private railway with 70 stations and a 120.5 km network, also active in real estate and neighborhood development. At Kitami, Odakyu shows a public park built above its working depot.",
      ja: "70駅、120.5 kmの路線網を持つ大手私鉄で、不動産や沿線のまちづくりにも取り組んでいます。喜多見では、稼働中の車両基地の上に整備された公園を案内します。",
      he: "חברת רכבת פרטית גדולה עם 70 תחנות ורשת של 120.5 ק״מ, הפעילה גם בנדל״ן ובפיתוח שכונות. בקיטאמי היא תציג פארק ציבורי שנבנה מעל חניון רכבות פעיל.",
    },
  },
  "jr-east": {
    kind: "org",
    initials: "JR",
    photo: "../images/speakers/jr-east.png",
    name: { en: "JR East", ja: "JR東日本", he: "JR East" },
    role: { en: "Takanawa Gateway City team", ja: "高輪ゲートウェイシティ担当", he: "צוות Takanawa Gateway City" },
    bio: {
      en: "Formed in 1987 through the privatization of Japanese National Railways, JR East runs over 7,400 km across eastern Japan, including Shinkansen and metropolitan services, and develops stations, commercial facilities and whole urban districts.",
      ja: "1987年の国鉄分割民営化で発足。新幹線と首都圏の路線を含む東日本の7,400 km以上を運営し、駅、商業施設、まち全体の開発も手がけています。",
      he: "הוקמה ב-1987 בהפרטת הרכבות הלאומיות של יפן. מפעילה יותר מ-7,400 ק״מ במזרח יפן, כולל שינקנסן ורכבות מטרופוליניות, ומפתחת תחנות, מתחמי מסחר ורבעים עירוניים שלמים.",
    },
  },
  "chuo-city": {
    kind: "org",
    initials: "CC",
    photo: "../images/speakers/chuo-city.png",
    name: { en: "Chūō City", ja: "中央区", he: "רובע צ׳ואו" },
    role: { en: "Urban Planning Division", ja: "都市整備部", he: "אגף התכנון העירוני" },
    bio: {
      en: "One of Tokyo's five central wards (population 184,000, 10.21 km²), home to historic Ginza and Nihonbashi. The division discusses pedestrian access and station development in the historic city.",
      ja: "東京都心5区の一つ（人口18.4万人、10.21 km²）で、銀座と日本橋を擁します。歴史ある市街地での歩行者アクセスと駅周辺開発について説明します。",
      he: "אחד מחמשת הרבעים המרכזיים של טוקיו (184,000 תושבים, 10.21 קמ״ר), ובו גינזה וניהונבאשי ההיסטוריים. האגף יציג נגישות להולכי רגל ופיתוח תחנות בעיר ההיסטורית.",
    },
  },
};

/* Day (dd.mm) → session start–end time → speaker ids. */
window.SESSION_SPEAKERS = {
  "14.12": { "16:30–17:10": ["forumetro"], "17:10–18:00": ["bilik"] },
  "15.12": {
    "09:00–09:45": ["morichi"],
    "10:00–10:30": ["noyaki"],
    "10:30–12:00": ["noyaki"],
    "14:00–16:00": ["tokyo-metro"],
  },
  "16.12": {
    "10:00–12:00": ["shibuya-city"],
    "13:30–14:30": ["tokyu"],
    "14:30–16:30": ["tokyu"],
    "16:30–18:00": ["edakubo"],
  },
  "17.12": {
    "09:00–09:45": ["motoyama"],
    "11:00–12:00": ["toei"],
    "13:00–14:30": ["oc-global"],
    "15:30–16:00": ["embassy"],
  },
  "18.12": {
    "09:15–09:45": ["setagaya"],
    "09:50–11:00": ["setagaya"],
    "11:10–11:35": ["odakyu"],
    "14:00–14:20": ["odakyu"],
    "14:30–15:00": ["odakyu"],
  },
  "20.12": { "09:00–10:30": ["jr-east"], "10:30–12:00": ["jr-east"] },
  "21.12": { "09:00–10:00": ["chuo-city"], "10:00–11:30": ["chuo-city"] },
};

/* Day (dd.mm) → the guide's "What are we looking for?" question. */
window.DAY_QUESTIONS = {
  "14.12": {
    en: "Tokyo and Tel Aviv differ in scale, culture and history. What insights from Tokyo can inspire the future development of our own metropolitan area?",
    ja: "東京とテルアビブは規模も文化も歴史も異なります。東京のどんな知見が、私たちの都市圏の将来の発展に生かせるでしょうか。",
    he: "טוקיו ותל אביב שונות בקנה מידה, בתרבות ובהיסטוריה. אילו תובנות מטוקיו יכולות להשפיע על פיתוח המטרופולין שלנו?",
  },
  "15.12": {
    en: "How have Tokyo's stations and their connections to the city evolved? How can stations in Israel be designed to adapt in the same way? Which routes do not require entering the fare gates, and where are signs most useful between the station and the street?",
    ja: "東京の駅とまちとのつながりはどう変わってきたでしょうか。イスラエルの駅を、同じように変化に対応できるよう設計するには。改札を通らずに使える経路はどこか、駅と街路の間でサインが最も役立つのはどこかにも注目します。",
    he: "כיצד התפתחו התחנות בטוקיו והחיבורים שלהן לעיר? כיצד אפשר לתכנן תחנות בישראל שיוכלו להשתנות באותו אופן? אילו מסלולים אינם מחייבים מעבר בשערי הכרטוס, והיכן השילוט מועיל במיוחד בין התחנה לרחוב?",
  },
  "16.12": {
    en: "How does public–private collaboration in Shibuya shape the station and its surroundings? How can the contrasting scales of Shibuya and Yutenji inform station-area development in Israel?",
    ja: "渋谷の官民連携は、駅と周辺のデザインにどう影響しているでしょうか。渋谷と祐天寺という対照的なスケールから、イスラエルの駅周辺開発に何を学べるでしょうか。",
    he: "כיצד שיתוף הפעולה הציבורי־פרטי בשיבויה מעצב את התחנה ואת סביבתה? מה אפשר ללמוד מההבדל בקנה המידה בין שיבויה ליוטנג׳י לטובת פיתוח סביב תחנות בישראל?",
  },
  "17.12": {
    en: "What role do national and metropolitan governments play in shaping Tokyo's multi-operator transport system and the city around it? What can Israel learn from this approach to governance and integrated planning?",
    ja: "国と東京都は、多数の事業者からなる東京の交通網とまちづくりにどんな役割を果たしているでしょうか。このガバナンスと統合的な計画から、イスラエルは何を学べるでしょうか。",
    he: "מה תפקידן של הממשלה הלאומית ושל ממשלת המטרופולין בעיצוב מערכת התחבורה רבת המפעילים של טוקיו ושל העיר סביבה? מה ישראל יכולה ללמוד מגישה זו לממשל ולתכנון משולב?",
  },
  "18.12": {
    en: "How can railway stations and infrastructure be developed within residential areas while strengthening the local community? How can neighborhood centers stay closely connected to stations in Israel?",
    ja: "住宅地の中で駅や鉄道施設を整備しながら、地域のコミュニティを強めるには。イスラエルで、まちの中心と駅を近く結び続けるには。",
    he: "כיצד אפשר לפתח תחנות ותשתיות רכבת בתוך שכונות מגורים ובו בזמן לחזק את הקהילה המקומית? כיצד נשמור בישראל על קשר הדוק בין מרכזי השכונות לתחנות?",
  },
  "19.12": {
    en: "What did we discover while exploring Tokyo on our own? Which ideas from our own experiences could we bring back to Israel? Worth a look: Asakusa station's design reflects the neighborhood's cultural identity, and the fully automated Yurikamome runs to the Odaiba waterfront.",
    ja: "各自で東京を歩いて何を発見したでしょうか。自分の体験から、イスラエルに持ち帰れるアイデアは何でしょうか。浅草駅のデザインに表れたまちの個性や、お台場へ向かう無人運転のゆりかもめにも注目してください。",
    he: "מה גילינו כשסיירנו בטוקיו בעצמנו? אילו רעיונות מהחוויות שלנו נוכל להביא לישראל? כדאי לשים לב לעיצוב תחנת אסאקוסה, המשקף את זהות השכונה, ולקו Yurikamome האוטומטי לחלוטין שמוביל לחוף אודאיבה.",
  },
  "20.12": {
    en: "What emerging technologies will shape the future of railway systems and station cities? How can Japan and Israel work together on new solutions for mobility and urban development?",
    ja: "これからの鉄道と駅まちを形づくる新しい技術は何でしょうか。日本とイスラエルは、モビリティとまちづくりの新しい解決策でどう協力できるでしょうか。",
    he: "אילו טכנולוגיות חדשות יעצבו את עתיד מערכות הרכבת וערי התחנה? כיצד יפן וישראל יכולות לשתף פעולה בפתרונות חדשים לניידות ולפיתוח עירוני?",
  },
  "21.12": {
    en: "How can we improve accessibility and connectivity in an established city while respecting its historic fabric? What can Israel learn from how Tokyo fits stations into existing neighborhoods?",
    ja: "歴史ある市街地の特性を尊重しながら、アクセシビリティとつながりを高めるには。駅を既存のまちに組み込む東京の手法から、イスラエルは何を学べるでしょうか。",
    he: "כיצד נשפר נגישות וקישוריות בעיר ותיקה תוך כבוד למרקם ההיסטורי שלה? מה ישראל יכולה ללמוד מהדרך שבה טוקיו משלבת תחנות בשכונות קיימות?",
  },
};
