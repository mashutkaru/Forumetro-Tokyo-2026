(function () {
  'use strict';

  var PHOTO_DIR = 'photos/';
  /** Bump after replacing photos. Card photo area is 272×230; PNGs are portrait (~232×276). */
  var PHOTO_VER = '48';

  function photoPlaceholderHtml(label) {
    return '<div class="photo-placeholder" aria-hidden="true">' + (label || '[PLACEHOLDER] Photo') + '</div>';
  }
  function participantPhotoUrl(filename) {
    return encodeURI(PHOTO_DIR + filename) + '?v=' + PHOTO_VER;
  }
  function participantPictureFront(p) {
    if (p.photo) {
      return '<img class="participant-picture" src="' + participantPhotoUrl(p.photo) + '" alt="' + escapeHtml(p.nameEn) + '" loading="lazy" decoding="async"/>';
    }
    return photoPlaceholderHtml('[PLACEHOLDER] Photo');
  }
  function participantPictureBack(p) {
    if (p.photo) {
      return '<img class="participant-picture participant-picture--back" src="' + participantPhotoUrl(p.photo) + '" alt="" loading="lazy" decoding="async"/>';
    }
    return photoPlaceholderHtml('[PLACEHOLDER] Photo');
  }

  const PARTICIPANTS = [
    { id:1, key:"roy_groves", nameEn:"Roy Grovas", nameJa:"グロヴァス・ロイ", nameHe:"", sector:"Local Government", org:"Or Yehuda", role:"Acting CEO, Or Yehuda Development Company", photo:"Roy Groves.jpg" },
    { id:2, key:"kfir_fabrik", nameEn:"Kfir Fabrik", nameJa:"ファブリク・クフィル", nameHe:"", sector:"Local Government", org:"Be'er Ya'akov", role:"City Architect and Director of Planning Department", photo:"Kfir Fabrik.jpg" },
    { id:3, key:"nitzan_barchan", nameEn:"Nitzan Barchan", nameJa:"バルハン・ニツァン", nameHe:"", sector:"Local Government", org:"Bnei Brak", role:"City Engineer", photo:"Nitzan Barchan.jpg" },
    { id:4, key:"yishai_valency", nameEn:"Yishai Valency", nameJa:"ヴァレンシー・イシャイ", nameHe:"", sector:"Local Government", org:"Bat Yam", role:"City Engineer", photo:"Yishai Valency.jpg" },
    { id:5, key:"ben_weinstein", nameEn:"Ben Weinstein", nameJa:"ワインスタイン・ベン", nameHe:"", sector:"Local Government", org:"Givat Shmuel", role:"City Engineer", photo:"Ben Weinstein.jpg" },
    { id:6, key:"shai_rechter", nameEn:"Shai Rechter", nameJa:"レヒター・シャイ", nameHe:"", sector:"Local Government", org:"Givatayim", role:"City Architect", photo:"Shai Rechter.jpg" },
    { id:7, key:"adi_sadan_avrashitz", nameEn:"Adi Sadan Avrashitz", nameJa:"サダン・アヴラシッツ・アディ", nameHe:"", sector:"Local Government", org:"Herzliya", role:"Deputy City Engineer and Director of Planning Division", photo:"Adi Sadan Avrashitz.jpg" },
    { id:8, key:"shai_mulian", nameEn:"Shai Mulian", nameJa:"ムリアン・シャイ", nameHe:"", sector:"Local Government", org:"Holon", role:"Vice President, Construction and Infrastructure", photo:"Shai Mulian.jpg" },
    { id:9, key:"miriam_elhadad", nameEn:"Miriam Elhadad", nameJa:"エルハダド・ミリアム", nameHe:"", sector:"Local Government", org:"Kfar Saba", role:"City Architect and Director of Planning Division", photo:"Miriam Elhadad.jpg" },
    { id:10, key:"anat_lerner", nameEn:"Anat Lerner", nameJa:"ラーナー・アナット", nameHe:"", sector:"Local Government", org:"Lod", role:"City Engineer", photo:"Anat Lerner.jpg" },
    { id:11, key:"boaz_gamliel", nameEn:"Boaz Gamliel", nameJa:"ガムリエル・ボアズ", nameHe:"", sector:"Local Government", org:"Ness Ziona", role:"City Engineer", photo:"Boaz Gamliel.jpg" },
    { id:12, key:"gil_mamon", nameEn:"Gil Mamon", nameJa:"マモン・ギル", nameHe:"", sector:"Local Government", org:"Ness Ziona", role:"City CEO", photo:"Gil Mamon.jpg" },
    { id:13, key:"lilach_shenkman", nameEn:"Lilach Shenkman", nameJa:"シェンクマン・リラハ", nameHe:"", sector:"Local Government", org:"Petah Tikva", role:"Director of Traffic Division", photo:"Lilach Shenkman.jpg" },
    { id:14, key:"itzik_ozelbo", nameEn:"Itzhak Ozalvo", nameJa:"オザルボ・イツハク", nameHe:"", sector:"Local Government", org:"Petah Tikva", role:"City Engineer", photo:"Itzik Ozelbo.jpg" },
    { id:15, key:"amit_capuza", nameEn:"Amit Kapuza", nameJa:"カプザ・アミット", nameHe:"", sector:"Local Government", org:"Kiryat Ono", role:"City Engineer", photo:"Amit Capuza.jpg" },
    { id:16, key:"evyatar_biton_tzur", nameEn:"Evyatar Biton Tzur", nameJa:"ビトン・ツール・エヴィヤタル", nameHe:"", sector:"Local Government", org:"Rishon LeZion", role:"Deputy City Engineer; Director of Infrastructure and Public Construction Division", photo:"Evyatar Biton Tzur.jpg" },
    { id:17, key:"lital_zohar_zilcha", nameEn:"Lital Zohar Zilcha", nameJa:"ゾハル・ジルハ・リタル", nameHe:"", sector:"Local Government", org:"Rishon LeZion", role:"Director of Urban Transport Infrastructure Division", photo:"Lital Zohar Zilcha.jpg" },
    { id:18, key:"dalit_harel", nameEn:"Dalit Harel", nameJa:"ハレル・ダリット", nameHe:"", sector:"Local Government", org:"Rehovot", role:"City Engineer", photo:"Dalit Harel.jpg" },
    { id:19, key:"zharra_soloveitchik", nameEn:"Zharra Soloveitchik", nameJa:"ソロヴェイチク・ジャンナ", nameHe:"", sector:"Local Government", org:"Ramla", role:"City Engineer", photo:"Zharra Soloveitchik.jpg" },
    { id:20, key:"roy_dvir_avidor", nameEn:"Roy Dvir Avidor", nameJa:"ドヴィル・アヴィドール・ロイ", nameHe:"", sector:"Local Government", org:"Ramat Gan", role:"Vice President, Operations and Infrastructure", photo:"Roy Dvir Avidor.jpg" },
    { id:21, key:"oren_on", nameEn:"Oren On", nameJa:"オン・オレン", nameHe:"", sector:"Local Government", org:"Ra'anana", role:"City Architect and Director of Planning Division", photo:"Oren On.jpg" },
    { id:22, key:"bel_raz", nameEn:"Bel Raz", nameJa:"ラズ・ベル", nameHe:"", sector:"Local Government", org:"Ra'anana", role:"Director of Engineering Development and Infrastructure Division", photo:"Bel Raz.jpg" },
    { id:23, key:"benny_koritz", nameEn:"Benny Koritz", nameJa:"コリッツ・ベニー", nameHe:"", sector:"Local Government", org:"Tel Aviv-Yafo", role:"Director of Long-Term Transport Planning", photo:"Benny Koritz.jpg" },
    { id:24, key:"maor_turgeman", nameEn:"Maor Turgeman", nameJa:"トゥルジェマン・マオール", nameHe:"", sector:"Local Government", org:"Tel Aviv-Yafo", role:"Director of Public Transport Department", photo:"Maor Turgeman.jpg" },
    { id:26, key:"michael_feinberg", nameEn:"Michael Feinberg", nameJa:"ファインバーグ・ミハエル", nameHe:"", sector:"Government-Owned Company", org:"NTA Metropolitan Mass Transit System Ltd.", role:"Director, Architecture/Engineering Unit", photo:"Michael Feinberg.jpg" },
    { id:27, key:"adi_kain_karni", nameEn:"Adi Kain Karni", nameJa:"カイン・カルニ・アディ", nameHe:"", sector:"Government-Owned Company", org:"NTA Metropolitan Mass Transit System Ltd.", role:"Vice President, Metro Line M2", photo:"Adi Kain Karni.jpg" },
    { id:28, key:"kobi_ben_atar", nameEn:"Kobi Ben Atar", nameJa:"ベン・アタール・コビ", nameHe:"", sector:"Government-Owned Company", org:"NTA Metropolitan Mass Transit System Ltd.", role:"Vice President and Director, M1 Metro Directorate", photo:"Kobi Ben Atar.jpg" },
    { id:29, key:"rakefet_tibi", nameEn:"Rakefet Tibi", nameJa:"ティビ・ラケフェット", nameHe:"", sector:"Government-Owned Company", org:"NTA Metropolitan Mass Transit System Ltd.", role:"Senior Director, Integrated and Strategic Planning", photo:"Rakefet Tibi.jpg" },
    { id:30, key:"shani_kedar", nameEn:"Shani Kedar", nameJa:"ケダル・シャニ", nameHe:"", sector:"Government-Owned Company", org:"NTA Metropolitan Mass Transit System Ltd.", role:"Director, M3 Construction Division", photo:"Shani Kedar.jpg" },
    { id:31, key:"danny_segal", nameEn:"Dany Sigal", nameJa:"シガル・ダニー", nameHe:"", sector:"Government-Owned Company", org:"NTA Metropolitan Mass Transit System Ltd.", role:"M2 Planning Director", photo:"Danny Segal.jpg" },
    { id:32, key:"natalie_katz", nameEn:"Natalie Katz", nameJa:"カッツ・ナタリー", nameHe:"", sector:"Government-Owned Company", org:"NTA Metropolitan Mass Transit System Ltd.", role:"Vice President, Metro Project; M1 Line Manager", photo:"Natalie Katz.jpg" },
    { id:33, key:"tadasa_baruch", nameEn:"Tadasa Baruch", nameJa:"バルフ・タダサ", nameHe:"", sector:"Government-Owned Company", org:"NTA Metropolitan Mass Transit System Ltd.", role:"Director of Traffic Management and Control Division", photo:"Tadasa Baruch.jpg" },
    { id:34, key:"guy_segal", nameEn:"Guy Segal", nameJa:"セガル・ガイ", nameHe:"", sector:"Government-Owned Company", org:"NTA Metropolitan Mass Transit System Ltd.", role:"Deputy Director, M3 Line; Line Manager", photo:"Guy Segal.jpg" },
    { id:35, key:"dudu_kovsenyano", nameEn:"David Covasneanu", nameJa:"コヴァスネアヌ・ダビド", nameHe:"", sector:"Central Government", org:"Metro Authority", role:"Legal Counsel", photo:"Dudu Kovsenyano.jpg" },
    { id:36, key:"haim_cohen", nameEn:"Haim Cohen", nameJa:"コーエン・ハイム", nameHe:"", sector:"Central Government", org:"Ministry of Transport and Road Safety", role:"Director, Licensing and Public Transport Operations Division, Central and Gush Dan District", photo:"Haim Cohen.jpg" },
    { id:37, key:"lior_rosen", nameEn:"Lior Rosen", nameJa:"ローゼン・リオール", nameHe:"", sector:"Central Government", org:"Ministry of Transport and Road Safety", role:"Senior Director, Land Transport Planning", photo:"Lior Rosen.jpg" },
    { id:38, key:"chen_vinik", nameEn:"Chen Vinik", nameJa:"ヴィニク・ヘン", nameHe:"", sector:"Local Government", org:"Ministry of Transport and Road Safety", role:"Traffic Engineer, Tel Aviv and Central Districts; Acting District Engineer", photo:"Chen Vinik.jpg" },
    { id:39, key:"talila_harel", nameEn:"Tlila Harel", nameJa:"ハレル・トリラ", nameHe:"", sector:"Central Government", org:"Planning Administration", role:"Central District Planner", photo:"Talila Harel.jpg" },
    { id:40, key:"sharon_barkat", nameEn:"Sharon Barkat", nameJa:"バルカット・シャロン", nameHe:"", sector:"Local Government", org:"Planning Administration", role:"Deputy Tel Aviv District Planner", photo:"Sharon Barkat.jpg" },
    { id:41, key:"michal_lilienthal", nameEn:"Michal Lilienthal", nameJa:"リリエンタル・ミハル", nameHe:"", sector:"Central Government", org:"Planning Administration", role:"Director of Detailed Planning and Licensing Division", photo:"Michal Lilienthal.jpg" }
  ];

  const STEERING_COMMITTEE = [
    { id:"sc1", key:"avi_haliva", nameEn:"Avi Haliva", nameJa:"ハリヴァ・アヴィ", nameHe:"", org:"Metro Authority", orgJa:"メトロ庁／長官", role:"Chair", roleJa:"", photo:"Avi Haliva.jpeg" },
    { id:"sc6", key:"yodfat_afek_arazi", nameEn:"Yodfat Afek Arazi", nameJa:"アフェク・アラジ・ヨドファト", nameHe:"", org:"NTA Metropolitan Mass Transit System Ltd.", orgJa:"NTA（テルアビブ都市圏交通公社）／取締役会会長", role:"Chair of the Board", roleJa:"", photo:"Yodfat Afek Arazi.jpg" },
    { id:"sc7", key:"sigal_gabai", nameEn:"Sigal Gabai", nameJa:"ガバイ・シガル", nameHe:"", org:"Israel", orgJa:"イスラエル", role:"Chair of the Metro Regulatory Committee", roleJa:"メトロ規制委員会委員長", photo:"Sigal Gabai.jpg" },
    { id:"sc4", key:"itamar_ben_meir", nameEn:"Itamar Ben Meir", nameJa:"ベン・メイル・イタマル", nameHe:"", org:"NTA Metropolitan Mass Transit System Ltd.", orgJa:"NTA（テルアビブ都市圏交通公社）／最高経営責任者（CEO）", role:"CEO", roleJa:"", photo:"Itamar Ben Meir.jpeg", photoVer:3 },
    { id:"sc2", key:"hila_waxberg", nameEn:"Hila Wechsberg", nameJa:"ウェクスバーグ・ヒラ", nameHe:"", org:"NTA Metropolitan Mass Transit System Ltd.", orgJa:"NTA（テルアビブ都市圏交通公社）／地方自治体部門長", role:"Head of Local Authorities Division", roleJa:"", photo:"Hila Waxberg.png" },
    { id:"sc3", key:"tal_granit", nameEn:"Tal Granit", nameJa:"グラニット・タル", nameHe:"", org:"Ministry of Transport and Road Safety", orgJa:"イスラエル運輸・道路安全省／国家メトロ庁", role:"Head of Budget Department", roleJa:"予算部長", photo:"Tal Granit.jpg", photoVer:3 }
  ];

  var PROGRAM_TEAM_BADGE = "Program Team";
  var PROGRAM_PHOTO_VER = 1;

  const PROGRAM_TEAM = [
    { id:"pt7", key:"ori_gil", nameEn:"Ori Gil", nameJa:"ギル・オリ", nameHe:"", org:"JDC-ELKA", orgJa:"JDC-ELKA／事務局長", role:"Director General", roleJa:"", photo:"Ori Gil.jpg" },
    { id:"pt1", key:"arch_ofer_bilik", nameEn:"Arch. Ofer Bilik", nameJa:"オフェル・ビリック", nameHe:"", org:"Architect, Urban Planner", orgJa:"建築家・都市計画家", role:"Delegation Coordinator", roleJa:"", photo:"Ofer Bilik.jpg" },
    { id:"pt2", key:"dr_hadas_kushelevich", nameEn:"Dr. Hadas Kushelevich", nameJa:"クシェレビチ　ハダス", nameHe:"", org:"IJAC", orgJa:"特定非営利活動法人 日本・イスラエル学術文化振興協会／理事長 / 視察団のコーディネーター", role:"Delegation Coordinator", roleJa:"", photo:"Hadas_Kushelevich.png" },
    { id:"pt3", key:"masha_robeen", nameEn:"Masha Robeen", nameJa:"マーシャ・ルビーン", nameHe:"", org:"Japan-Israel AgeTech", orgJa:"Japan–Israel AgeTech 創設者・プロダクトマネージャー", role:"Delegation Coordinator", roleJa:"", photo:"Masha_Robeen.png", backOrg:"Founder & Product Manager, Japan–Israel AgeTech" },
    { id:"pt4", key:"dror_manuel_tzipori", nameEn:"Dror Manuel Zipori", nameJa:"ツィポリ・ドロール・マヌエル", nameHe:"", org:"JDC-ELKA", orgJa:"JDC-ELKA／プログラム・ディレクター", role:"Program Director", roleJa:"", photo:"Dror Manuel Tzipori.jpg" },
    { id:"pt5", key:"aluma_margalit_aviaz", nameEn:"Aluma Margalit Aviaz", nameJa:"マルガリット・アルマ・アヴィアズ", nameHe:"", org:"JDC-ELKA", orgJa:"JDC-ELKA／プログラム・コーディネーター", role:"Program Coordinator", roleJa:"", photo:"Aluma  Margalit Aviaz.png" },
    { id:"pt6", key:"chen_rosenak", nameEn:"Hen Roznek", nameJa:"ロズネク・ヘン", nameHe:"", org:"Publica / JDC-ELKA", orgJa:"パブリカ／JDC-ELKA／プログラム・ディレクター", role:"Program Director", roleJa:"", photo:"Chen Rosenak.jpg" }
  ];
  var PROGRAM_TEAM_ORDER = ["pt7", "pt4", "pt6", "pt5", "pt1", "pt2", "pt3"];

  var PROGRAM_BIOS = {
    ori_gil: {
      jaTitle: 'オリ・ギル',
      bioEn: [
        'Ori leads JDC-ELKA\u2019s mission to advance Israel\u2019s public systems\u2014for better systems, better services, and better lives.',
        'Since joining JDC in 2013, he\u2019s worked to spark innovation and build strong partnerships across government, business, and philanthropy\u2014strengthening public systems, empowering the people who work in them, and improving services for vulnerable populations.',
        'Before joining JDC, Ori was a strategist at BDO Global, advising both commercial and non-profit organizations.',
        'He holds an MBA and a Bachelor of Philosophy, both with honors, from Ben-Gurion University and the Hebrew University, and previously served as a pilot in the Israeli Air Force.'
      ],
      bioJa: [
        'オリはJDC-ELKAのミッションを率い、より良い制度、より良いサービス、より良い暮らしのために、イスラエルの公共システムの向上に取り組んでいます。',
        '2013年にJDCへ入職して以来、政府、企業、フィランソロピーの垣根を越えてイノベーションを促し、強固なパートナーシップを築いてきました。公共システムを強化し、そこで働く人々を支え、社会的に弱い立場にある人々へのサービスの改善に取り組んでいます。',
        'JDCに入職する以前は、BDO Globalでストラテジストとして、企業と非営利組織の双方に助言を行っていました。',
        'ベングリオン大学およびヘブライ大学でMBAと哲学の学士号を取得し、いずれも優等でした。また、イスラエル空軍でパイロットとして勤務しました。'
      ]
    },
    dror_manuel_tzipori: {
      jaTitle: 'ドロール・マノエル・ツィポリ',
      bioEn: [
        'Dror is the Director of Forumetro and a research and development manager in the field of mobility.',
        'Previously, he worked in education at the Yad Hanadiv Foundation, where he helped develop strategic programs and grants in learning, pedagogy, and the environment. He also worked at the Knesset for several years in parliamentary and spokesperson roles, promoting equal-rights policies within the LGBTQ+ caucus.',
        'Dror holds a bachelor\u2019s degree in Philosophy, Economics and Political Science from the Hebrew University of Jerusalem, as well as a second bachelor\u2019s degree in Industrial Design from Bezalel Academy of Arts and Design. He also completed the Havruta pre-military leadership program and served as an intelligence officer in an intelligence\u2013operations cooperation unit.',
        'Alongside his professional work, Dror volunteers and serves as a board member of Hoshen, Israel\u2019s LGBTQ+ education and outreach organization, and is a certified fitness trainer in Tel Aviv.'
      ],
      bioJa: [
        'ドロールはForumetroのディレクターであり、モビリティ分野の研究開発マネージャーです。',
        '以前はヤド・ハナディブ財団の教育分野で勤務し、学習、教育学、環境に関する戦略的プログラムや助成事業の開発に携わりました。また、イスラエル国会（クネセト）では数年間、議会業務および広報関連の職務を務め、LGBTQ+議員連盟における平等な権利の推進に取り組みました。',
        'ヘブライ大学で哲学・経済学・政治学の学士号を取得し、さらにベツァレル美術デザイン学院で工業デザインの学士号を取得しています。また、Havrutaの兵役前リーダーシップ・プログラムを修了し、イスラエル国防軍では情報・作戦協力部門の情報将校として勤務しました。',
        '本業の傍ら、イスラエルのLGBTQ+教育・啓発団体Hoshenでボランティア活動を行い、理事も務めています。また、テルアビブで認定フィットネストレーナーとしても活動しています。'
      ]
    },
    chen_rosenak: {
      jaTitle: 'ヘン・ロズネク',
      bioEn: [
        'Hen is an urban planner and strategic consultant specializing in complex, multidisciplinary processes at the intersection of urban planning, public policy, and government.',
        'As a consultant at Fabrica, she works with local authorities, government ministries, philanthropic foundations, and other organizations to develop and implement strategic initiatives in metropolitan transportation, public space, regional development, health, and community resilience. Her work includes facilitating senior leadership teams, building partnerships, and leading long-term change processes.',
        'Previously, Hen served as Deputy CEO and Project Director at Forum 15, Israel\u2019s association of fiscally independent cities, and as a board member of the Urban Sustainability Lab of the Tel Aviv\u2013Jaffa Municipality.',
        'She also teaches in the Urban Planning master\u2019s program at the Hebrew University of Jerusalem, is a graduate of the Urban Space Lab, and has a professional background in editing for major media organizations.'
      ],
      bioJa: [
        'ヘンは都市計画家および戦略コンサルタントであり、都市計画、公共政策、行政が交わる領域における複雑かつ分野横断的なプロセスを専門としています。',
        'Fabricaのコンサルタントとして、地方自治体、政府省庁、慈善財団などの組織と連携し、都市圏交通、公共空間、地域開発、保健、コミュニティ・レジリエンスなどの分野における戦略的施策の策定・実施に携わっています。経営層チームのファシリテーション、パートナーシップの構築、長期的な変革プロセスの推進なども担当しています。',
        '以前は、イスラエルの財政的に自立した主要都市で構成されるForum 15で副CEO兼プロジェクト・ディレクターを務めたほか、テルアビブ・ヤッフォ市のUrban Sustainability Labの理事も務めました。',
        'また、ヘブライ大学の都市計画修士課程で講師を務めています。Urban Space Labの修了者でもあり、主要メディアで編集業務に携わった経験もあります。'
      ]
    },
    aluma_margalit_aviaz: {
      jaTitle: 'アルマ・マルガリット・アビアド',
      bioEn: [
        'Aluma is the Program Coordinator for Forumetro and specializes in mobility at JDC-ELKA. She has extensive experience in project management, coordination, and the implementation of educational and community programs.',
        'Across her various roles, she has led planning processes and coordinated complex programs involving a wide range of partners, teams, and target audiences. Among other responsibilities, she coordinated and led Taglit programs and managed the development of operational and educational systems from concept through implementation.',
        'Aluma is also an experienced group facilitator and certified facilitator. Her professional experience combines strategic thinking, organizational and management capabilities, and the ability to build meaningful collaborations, together with a strong commitment to impactful educational work.'
      ],
      bioJa: [
        'アルマはForumetroのプログラム・コーディネーターであり、JDC-ELKAにおいてモビリティ分野を担当しています。プロジェクト管理、調整、教育・コミュニティプログラムの実施において豊富な経験を有しています。',
        'これまでのさまざまな役職において、多様なパートナー、チーム、対象者が関わる複雑なプログラムの企画・調整を担い、計画プロセスを主導してきました。特に、Taglitプログラムの調整・運営を担当したほか、構想段階から実施に至るまで、運営および教育システムの開発を管理してきました。',
        'また、グループ・ファシリテーションに豊富な経験を持つ認定ファシリテーターでもあります。戦略的思考、組織運営・マネジメント能力、意義あるパートナーシップを構築する力を兼ね備え、社会的インパクトのある教育活動に強くコミットしています。'
      ]
    },
    dr_hadas_kushelevich: {
      jaTitle: 'クシェレビチ・ハダス博士',
      bioEn: [
        'Dr. Hadas Kushelevich is an educator, researcher, and bridge-builder between Israel and Japan. Originally from Israel, she holds a B.A. in Japanese Studies and an M.A. in Political Science from the Hebrew University of Jerusalem. She moved to Japan in 2012 as a recipient of the prestigious MEXT scholarship and has lived there ever since, developing deep familiarity with Japanese society, institutions, and culture.',
        'Dr. Kushelevich earned her Ph.D. from the Graduate School of Law and Politics at Osaka University, where her research focuses on Japanese political institutions and regulatory governance. Her doctoral work examined the regulation of Japan\u2019s pharmaceutical market, exploring the intersection of politics, public policy, and organizational reputation.',
        'She teaches at leading universities in Japan and Israel, including Kyoto University, Doshisha University, Ritsumeikan University, and the University of Haifa. Alongside her academic work, she has led numerous cross-cultural initiatives connecting students, researchers, and professionals from different countries.',
        'In addition to her academic work, Dr. Kushelevich serves as Chairperson of the Israel\u2013Japan Academic and Cultural Relations Association (IJAC), a non-profit organization dedicated to strengthening academic, cultural, and professional ties between Israel and Japan. Through IJAC, she promotes international collaboration among universities, researchers, students, policymakers, businesses, and civil society organizations. The association develops initiatives in education, research, policy dialogue, cultural exchange, and innovation, fostering mutual understanding and creating new opportunities for cooperation between the two countries.'
      ],
      bioJa: [
        'クシェレビチ・ハダス博士は、教育者、研究者として活動するとともに、日本とイスラエルを結ぶ架け橋として、学術・政策・イノベーション分野における国際交流と協力の促進に取り組んでいます。',
        'イスラエル出身。ヘブライ大学にて日本研究の学士号および政治学の修士号を取得しました。2012年、文部科学省（MEXT）国費外国人留学生として来日し、以来10年以上にわたり日本を拠点として研究・教育活動を続けています。',
        '大阪大学大学院法学研究科にて博士号（法学）を取得。専門は日本政治、規制ガバナンス、および公共政策です。博士論文では、日本の医薬品市場における規制の形成と運用を題材に、政治、公共政策、組織レピュテーションの相互作用について研究を行いました。',
        '現在は、京都大学、同志社大学、立命館大学、ハイファ大学など、日本およびイスラエルの高等教育機関において教育・研究活動に従事しています。また、学生、研究者、行政関係者、企業関係者をつなぐ数多くの国際プロジェクトや教育プログラムの企画・運営にも携わっています。',
        '研究者としての活動に加え、日本社会を深く理解するため、地域社会、文化、伝統芸能、芸術、歴史、そして各地の風土に触れながら、日々学びを重ねています。流暢な日本語を活かし、多様な立場の人々との対話を通じて、日本とイスラエルの相互理解と協力関係の発展に尽力しています。',
        'また、クシェレビチ博士は、特定非営利活動法人日本・イスラエル学術文化振興協会（IJAC）の理事長を務めています。IJACは、日本とイスラエルの学術・文化・専門分野における交流と協力の促進を目的として設立された非営利団体です。同協会を通じて、大学、研究者、学生、政策立案者、企業、市民社会組織の連携を支援し、教育、研究、政策対話、文化交流、イノベーションに関するさまざまな事業を推進しています。両国の相互理解を深めるとともに、新たな協力の機会を創出することを目指しています。'
      ]
    },
    masha_robeen: {
      jaTitle: 'マーシャ・ルビーン',
      bioEn: [
        'Masha is a product and project manager with experience leading healthcare and digital innovation projects from concept through implementation. Her work combines product strategy, multidisciplinary coordination, and turning complex needs into practical solutions.',
        'She holds master’s degrees in Gerontology from the University of Haifa and Innovation Management and Environmental Sciences from Yokohama National University. Having spent five years in Japan, she brings cross-cultural experience and an understanding of Japanese institutions to the delegation’s organizing team.'
      ],
      bioJa: [
        'マーシャは、ヘルスケアおよびデジタルイノベーション分野で、構想から実装までを手がけるプロダクト・プロジェクトマネージャーです。プロダクト戦略の策定や分野横断的なチームの連携を通じて、複雑な課題を実用的なソリューションへとつなげています。',
        'ハイファ大学で老年学の修士号、横浜国立大学大学院環境情報学府でイノベーション・マネジメントおよび環境科学の修士号を取得。日本での5年間の滞在で培った異文化理解と日本の組織・制度に関する知見を活かし、視察団の企画・運営に携わっています。'
      ]
    },
    arch_ofer_bilik: {
      jaTitle: 'オフェル・ビリック',
      bioEn: [
        'Ofer Bilik is an architect, urban planner, and project manager based in Tokyo. He holds a degree in Architecture from Bezalel Academy of Arts and Design and a degree in Urban Planning from the City University of New York (CUNY).',
        'His professional experience spans urban planning, construction, and infrastructure projects, including work with municipalities in both Japan and New York City.',
        'Ofer works to build bridges between urban knowledge, policy, practice, and technology, connecting people and ideas across cities and countries to advance better urban development.'
      ],
      bioJa: [
        'オフェル・ビリックは、東京を拠点に活動する建築家、都市計画家、プロジェクトマネージャーです。ベツァレル美術デザイン学院で建築学の学位を取得し、ニューヨーク市立大学（CUNY）で都市計画学の学位を取得しています。',
        '都市計画、建設、インフラプロジェクトなど幅広い分野で実務経験を持ち、日本およびニューヨーク市の自治体と連携したプロジェクトにも携わってきました。',
        'オフェルは、都市に関する知識、政策、実践、テクノロジーをつなぐ架け橋となることを目指しています。都市や国を越えて人々とアイデアを結びつけ、より良い都市開発の実現に取り組んでいます。'
      ]
    }
  };

  var STEERING_BADGE = "Steering Committee";
  var STEERING_PHOTO_VER = 2;

  var STEERING_BIOS = {
    avi_haliva: {
      jaTitle: 'ハリヴァ・アヴィ',
      bioEn: [
        'Avi Haliva serves as Director General of the Israel Metro Authority, the government authority responsible for leading and overseeing the Tel Aviv Metropolitan Metro Project, the most complex and costly infrastructure project in Israel\u2019s history. In this capacity, he is at the forefront of a major national infrastructure initiative of strategic importance to Israel\u2019s transportation system and long-term development.',
        'With over 20 years of continuous senior leadership experience in the Israeli public sector, Mr. Haliva brings extensive expertise in public administration, government management, and institutional leadership. Prior to his current appointment, he served for approximately eight years as Deputy Civil Service Commissioner, with responsibility for guiding and overseeing approximately 55 government ministries and affiliated agencies. His work focused on strengthening human capital management, enhancing organizational effectiveness, and improving the efficiency and quality of public service delivery across government.',
        'Previously, Mr. Haliva served for a decade as Senior Deputy Director General for Administration and Human Resources across three government ministries: Education, Interior, and Religious Services. He also served as an adviser to the Director General of the Prime Minister\u2019s Office on legal, economic, and governmental affairs.',
        'Mr. Haliva holds a Bachelor of Laws (LL.B.) and an Executive Master of Public Policy, both from the Hebrew University of Jerusalem.',
        'Alongside his distinguished career in public service, Mr. Haliva has served for more than 26 years in the Israel Defense Forces reserves, holding the rank of Colonel. His most recent military appointment was as Acting Commander of the 55th Reserve Paratroopers Brigade.'
      ],
      bioJa: [
        'アヴィ・ハリヴァは、イスラエル・メトロ庁の長官です。同庁は、イスラエル史上最も複雑かつ大規模なインフラ事業であるテルアビブ都市圏メトロ事業の推進と監督を担う政府機関です。この職務を通じ、イスラエルの交通システムと長期的な発展にとって戦略的に重要な国家インフラ事業の最前線に立っています。',
        'イスラエルの公共部門で20年以上にわたり上級管理職を務めてきたハリヴァ氏は、行政管理、政府運営、組織マネジメントに豊富な専門性を有しています。現職に就く前は、約8年間、国家公務員委員会の副委員長として、約55の政府省庁および関連機関の指導・監督を担当しました。人的資本管理の強化、組織の実効性の向上、政府全体における公共サービスの効率と質の改善に取り組みました。',
        'それ以前は、教育省、内務省、宗教サービス省の3省庁で、約10年間、行政・人事担当の上級副長官を務めました。また、首相府長官の顧問として、法務、経済、政府運営に関する助言も行いました。',
        'ヘブライ大学で法学士（LL.B.）および公共政策のエグゼクティブ修士号を取得しています。',
        '公務と並行して、イスラエル国防軍の予備役に26年以上勤務し、大佐の階級にあります。直近の軍務では、第55予備役空挺旅団の代行旅団長を務めました。'
      ]
    },
    hila_waxberg: {
      jaTitle: 'ヒラ・ウェクスバーグ',
      bioEn: [
        'Director of Local Authorities Partnerships at NTA. Leading municipal engagement and collaboration across partner local authorities for the Tel Aviv Metro and light rail projects.',
        'Former Chief of Staff to the CEO at NTA, holding 15 years of experience in Israel\u2019s government-owned companies operating in the public transportation sector (Heavy rail and Light rail).',
        'Holds a Master\u2019s degree in Public Policy (with honors) from Tel Aviv University.'
      ],
      bioJa: [
        'NTA（都市交通公社）自治体連携部長。テルアビブのメトロおよびライトレール事業において、関係自治体との連携・協力を推進している。',
        'NTAのCEO首席補佐官を歴任。幹線鉄道およびライトレールなどの公共交通分野を担うイスラエルの政府系企業で、15年の実務経験を持つ。',
        'テルアビブ大学で公共政策の修士号を優秀な成績で取得。'
      ]
    },
    tal_granit: {
      jaTitle: 'グラニット・タル',
      bioEn: [
        'Tal Granit heads the Budget Department at Israel\u2019s National Metro Authority, which leads the development of the Tel Aviv (Gush Dan) Metro, one of the largest infrastructure projects in the country\u2019s history. He oversees the project\u2019s overall budget and helps shape its procurement strategy, including the design of major tenders, the framework for approving them, and the oversight of the executing company (NTA). He also reports regularly on project progress to the Authority\u2019s steering committee and to the Knesset.',
        'Previously, at the Ministry of Transport\u2019s Infrastructure Administration, Tal managed budgets for major national projects, including Israel Railways, Ayalon Highways and other mega-infrastructure projects, and played a leading part in advancing Israel Railways\u2019 development plan and master agreement.',
        'Earlier in his career, he served as an economist at the Accountant General\u2019s Division of the Ministry of Finance and at the Planning and Budgeting Committee of the Council for Higher Education. He holds BA and MA degrees in Economics from the Hebrew University of Jerusalem.'
      ],
      bioJa: [
        'タル・グラニットは、イスラエル国家メトロ庁の予算部長です。同庁は、イスラエル史上最大級のインフラ事業の一つであるテルアビブ（グッシュ・ダン）メトロの整備を主導しています。事業全体の予算を統括し、主要な入札の設計、その承認の枠組み、実施主体であるNTAの監督を含む調達戦略の形成に携わっています。また、事業の進捗について、庁の運営委員会およびクネセト（国会）へ定期的に報告しています。',
        'それ以前は、運輸省インフラ管理局において、イスラエル鉄道、アヤロン・ハイウェイをはじめとする国家的な大規模インフラ事業の予算を担当し、イスラエル鉄道の開発計画および基本協定の推進で中心的な役割を果たしました。',
        'キャリアの初期には、財務省会計総局および高等教育評議会の計画・予算委員会でエコノミストを務めました。ヘブライ大学で経済学の学士号および修士号を取得しています。'
      ]
    },
    itamar_ben_meir: {
      jaTitle: 'ベン・メイル・イタマル',
      bioEn: [
        'Itamar Ben Meir is the CEO of NTA, the government company responsible for building the Tel Aviv Metropolitan Metro and light rail network, national infrastructure projects with an estimated investment of over 200 billion shekels.',
        'He brings extensive experience in managing national transportation systems and leading large-scale infrastructure projects. Prior to his appointment at NTA, he served as CEO of Netivei Ayalon, where he led a major strategic transformation. He also served as CEO of the Drive Group, which develops, operates and maintains key transportation arteries in Israel, including Route 6 and the Carmel Tunnels, employing over 550 people and delivering advanced technological solutions in transportation and infrastructure.',
        'Earlier in his career, he served as Deputy CEO and CFO of Moriya, the Jerusalem Development Company, where he managed budgets, financial reporting and capital raising, and as Director of the Finance Department at the Israel Nature and Parks Authority, where he was responsible for financial management, payroll and ERP system implementation.',
        'He holds a bachelor\u2019s degree in economics and accounting from the Hebrew University of Jerusalem and a master\u2019s degree in accounting from Bar-Ilan University, both earned with Dean\u2019s Honors. A Certified Public Accountant, he also lectures in the MBA and Executive MBA programs at the Hebrew University Business School, teaching financial accounting and financial statement analysis. He served in the Israel Defense Forces as a commanding officer in the Intelligence Corps, Unit 8200, and volunteers as Chairman of the Kiryat Yearim Youth Village, supporting education and social development for at-risk youth.'
      ],
      bioJa: [
        'イタマル・ベン・メイルは、テルアビブ都市圏メトロおよびライトレール網の整備を担う政府系企業NTAの最高経営責任者（CEO）です。これらの国家的インフラ事業の投資規模は、2,000億シェケルを超えると見込まれています。',
        '国家的な交通システムの運営と、大規模インフラ事業の推進に豊富な経験を有しています。NTAへの就任前は、ネティベイ・アヤロンのCEOとして大規模な戦略転換を主導しました。また、ドライブ・グループのCEOも務め、6号線やカルメル・トンネルなどイスラエルの主要交通動脈の開発・運営・維持管理を担いました。同グループは550人以上を雇用し、交通・インフラ分野で先進的な技術ソリューションを提供しています。',
        'それ以前は、エルサレム開発公社モリヤの副CEO兼最高財務責任者（CFO）として、予算、財務報告、資金調達を統括しました。また、イスラエル自然・公園局の財務部長として、財務管理、給与、ERPシステムの導入を担当しました。',
        'ヘブライ大学で経済学・会計学の学士号、バル＝イラン大学で会計学の修士号を取得し、いずれも学部長賞を受賞しています。公認会計士（CPA）でもあり、ヘブライ大学ビジネススクールのMBAおよびエグゼクティブMBAプログラムで、財務会計と財務諸表分析を講義しています。イスラエル国防軍では情報部隊8200部隊の指揮官として勤務し、キルヤト・イエアリム青少年村の理事長として、支援を必要とする若者の教育と社会的成長を支えるボランティア活動も行っています。'
      ]
    },
    yodfat_afek_arazi: {
      jaTitle: 'アフェク・アラジ・ヨドファト',
      bioEn: [
        'Yodfat Afek Arazi serves as Chair of the Board of NTA, the Israeli government-owned company responsible for advancing the Metro and Light Rail projects in the Tel Aviv metropolitan area.',
        'She brings extensive executive leadership experience in public-sector management, infrastructure development, strategic planning, and corporate governance.',
        'Prior to joining NTA in 2025, she served as Director General of Bat Yam Municipality (2019\u20132024) and Senior Deputy Director of Israel\u2019s Government Companies Authority (2014\u20132019), where she oversaw major state-owned infrastructure and utility companies, including Israel Railways and Israel Electric Corporation.',
        'Yodfat holds an M.A. in Law from Bar-Ilan University and a B.A. in Economics and Political Science from the Hebrew University of Jerusalem. She is also a graduate of the Maoz Senior Public Leadership Program, which included executive education at Harvard Business School.'
      ],
      bioJa: [
        'ヨドファト・アフェク・アラジは、テルアビブ都市圏のメトロおよびライトレール事業を推進するイスラエル政府系企業NTAの取締役会会長です。',
        '公共部門のマネジメント、インフラ整備、戦略計画、コーポレート・ガバナンスにおいて、豊富な経営リーダーシップの経験を有しています。',
        '2025年にNTAへ就任する以前は、バット・ヤム市の事務総長（2019～2024年）およびイスラエル政府企業庁の上級次長（2014～2019年）を務め、イスラエル鉄道やイスラエル電力公社をはじめとする主要な国有インフラ・公益企業を監督しました。',
        'バル＝イラン大学で法学修士号、ヘブライ大学で経済学・政治学の学士号を取得しています。また、ハーバード・ビジネス・スクールでの幹部教育を含む、マオズ上級公共リーダーシップ・プログラムの修了者です。'
      ]
    },
    sigal_gabai: {
      jaTitle: 'ガバイ・シガル',
      bioEn: [
        'Sigal Gabai chairs Israel\u2019s Metro Regulatory Committee, overseeing regulatory coordination in support of the development and implementation of the metro network. Her role involves facilitating cooperation among government agencies, infrastructure companies and relevant authorities, addressing regulatory barriers and advancing coordinated decision-making for this major national infrastructure project.'
      ],
      bioJa: [
        'シガル・ガバイは、イスラエルのメトロ規制委員会の委員長を務めています。メトロ網の整備と実施を支えるため、規制面の調整を統括しています。政府機関、インフラ企業、関係当局の協力を促し、規制上の障壁に対応するとともに、この国家的な大規模インフラ事業に向けた連携した意思決定を進めています。'
      ]
    }
  };

  function steeringBioHtml(key) {
    var paras = STEERING_BIOS[key];
    if (!paras || !paras.length) return '';
    return paras.map(function (t) {
      return '<p style="margin:0 0 10px;font-size:12px;line-height:1.55;opacity:0.95">'+t+'</p>';
    }).join('');
  }

  function cardBioParaHtml(text) {
    return '<p style="margin:0 0 8px;font-size:11px;line-height:1.55;opacity:0.95">'+escapeHtml(text)+'</p>';
  }

  function buildCardBackBioFlipHtml(flipId, jaTitle, bioJaPars, bioEnPars) {
    var jaHtml = (bioJaPars || []).map(cardBioParaHtml).join('');
    var enHtml = (bioEnPars || []).map(cardBioParaHtml).join('');
    var jaTitleHtml = jaTitle ? '<div style="font-weight:800;font-size:13px;margin:0 0 8px;text-align:center">'+escapeHtml(jaTitle)+'</div>' : '';
    return '<div class="card-bio-flip" id="'+flipId+'" role="group" aria-label="Biography language toggle">' +
      '<div class="card-bio-flip-scroll">' +
        '<div class="card-bio-flip-inner">' +
          '<div class="card-bio-flip-face card-bio-flip-front" lang="en">'+enHtml+'</div>' +
          '<div class="card-bio-flip-face card-bio-flip-back" lang="ja">'+jaTitleHtml+jaHtml+'</div>' +
        '</div>' +
      '</div>' +
      '<button type="button" class="card-bio-flip-hint" data-hint-front="日本語" data-hint-back="English">' +
        '<span class="card-bio-flip-hint-label">日本語</span><span class="card-bio-flip-hint-arrow" aria-hidden="true">→</span>' +
      '</button>' +
    '</div>';
  }

  function buildStaffCarouselSection(title, members, sectionClass) {
    var boxStyle = 'background:#063755;box-shadow:0 10px 28px rgba(6,55,85,0.22);margin-bottom:32px;--staff-count:'+Math.max(members.length, 1);
    var cardsHtml = members.map(renderSteeringCard).join('');
    var hidden = members.length === 0 ? ' hidden style="display:none"' : '';
    return '<section class="steering-section '+sectionClass+'" id="'+sectionClass+'"'+hidden+'>' +
      '<h2 class="all-participants-title steering-section-heading">'+title+'</h2>' +
      '<div class="about-box steering-section-box" style="'+boxStyle+'">' +
        '<div class="steering-carousel">' +
          '<button type="button" class="steering-carousel-prev" aria-label="Previous">&lt;</button>' +
          '<button type="button" class="steering-carousel-next" aria-label="Next">&gt;</button>' +
          '<div class="steering-carousel-track">'+cardsHtml+'</div>' +
        '</div>' +
      '</div>' +
    '</section>';
  }

  function setCardFlipped(inner, flipped) {
    if (!inner) return;
    inner.classList.toggle('is-card-flipped', flipped);
    inner.style.transform = flipped ? 'rotateY(180deg)' : 'rotateY(0deg)';
  }

  function bindCardBioFlips(container) {
    container.querySelectorAll('.card-bio-flip').forEach(function (flipEl) {
      if (flipEl.getAttribute('data-bound') === '1') return;
      flipEl.setAttribute('data-bound', '1');
      var hint = flipEl.querySelector('.card-bio-flip-hint');
      function updateFlipHint(flipped) {
        if (!hint) return;
        var label = hint.querySelector('.card-bio-flip-hint-label');
        var arrow = hint.querySelector('.card-bio-flip-hint-arrow');
        if (label && arrow) {
          label.textContent = flipped ? hint.getAttribute('data-hint-back') : hint.getAttribute('data-hint-front');
          arrow.textContent = flipped ? '←' : '→';
          hint.classList.toggle('is-flipped', flipped);
        }
      }
      function toggleBioFlip(e) {
        if (e) {
          e.preventDefault();
          e.stopPropagation();
        }
        var flipped = flipEl.classList.toggle('is-flipped');
        updateFlipHint(flipped);
      }
      if (hint) {
        hint.addEventListener('click', function (e) {
          e.preventDefault();
          e.stopPropagation();
          toggleBioFlip();
        });
      }
    });
  }

  function bindStaffCardFlips(container) {
    container.querySelectorAll('.steering-card.participant-card').forEach(function (el) {
      if (el.getAttribute('data-flip-bound') === '1') return;
      el.setAttribute('data-flip-bound', '1');
      var inner = el.querySelector('.card-inner');
      var front = el.querySelector('.card-front');
      var back = el.querySelector('.card-back');
      function flipToBack(e) {
        if (e) e.stopPropagation();
        setCardFlipped(inner, true);
      }
      function flipToFront(e) {
        if (e.target.closest('.card-bio-flip, a[href^="mailto:"]')) return;
        if (e) e.stopPropagation();
        setCardFlipped(inner, false);
      }
      if (front) {
        front.addEventListener('click', flipToBack);
      }
      if (back) {
        back.addEventListener('click', flipToFront);
      }
    });
  }

  function bindParticipantCardFlips(container) {
    container.querySelectorAll('#cards-container .participant-card').forEach(function (el) {
      el.onclick = function () {
        var inner = el.querySelector('.card-inner');
        if (!inner) return;
        var flipped = inner.classList.contains('is-card-flipped');
        setCardFlipped(inner, !flipped);
      };
    });
  }

  /** Japanese affiliation/title for card backs. Keys match participant `key`. */
  var MEMBER_JA_BACK = {
    "arch_ofer_bilik": { orgJa:"建築家・都市計画家", roleJa:"" },
    "dr_hadas_kushelevich": { orgJa:"特定非営利活動法人 日本・イスラエル学術文化振興協会／理事長 / 視察団のコーディネーター", roleJa:"" },
    "masha_robeen": { orgJa:"Japan–Israel AgeTech 創設者・プロダクトマネージャー", roleJa:"" },
    "dror_manuel_tzipori": { orgJa:"JDC-ELKA／プログラム・ディレクター", roleJa:"" },
    "aluma_margalit_aviaz": { orgJa:"JDC-ELKA／プログラム・コーディネーター", roleJa:"" },
    "chen_rosenak": { orgJa:"パブリカ／JDC-ELKA／プログラム・ディレクター", roleJa:"" },
    "avi_haliva": { orgJa:"メトロ庁／長官", roleJa:"" },
    "hila_waxberg": { orgJa:"NTA（テルアビブ都市圏交通公社）／地方自治体部門長", roleJa:"" },
    "tal_granit": { orgJa:"イスラエル運輸・道路安全省／国家メトロ庁", roleJa:"予算部長" },
    "dana_dover_ali_bing": { orgJa:"イスラエル財務省／インフラ予算部門副部長／予算局インフラ担当", roleJa:"" },
    "uri_gil": { orgJa:"JDC-ELKA／最高経営責任者", roleJa:"" },
    "sigal_gabai": { orgJa:"メトロ規制委員会／委員長", roleJa:"" },
    "roy_groves": { orgJa:"オル・イェフダ市／オル・イェフダ開発会社CEO代行", roleJa:"" },
    "kfir_fabrik": { orgJa:"ベエル・ヤアコブ市／都市建築家兼計画部長", roleJa:"" },
    "nitzan_barchan": { orgJa:"ブネイ・ブラク市／都市技師", roleJa:"" },
    "yishai_valency": { orgJa:"バット・ヤム市／都市技師", roleJa:"" },
    "ben_weinstein": { orgJa:"ギヴァト・シュムエル市／都市技師", roleJa:"" },
    "shai_rechter": { orgJa:"ギヴァタイム市／都市建築家", roleJa:"" },
    "adi_sadan_avrashitz": { orgJa:"ヘルツリヤ市／都市技師補佐兼計画部長", roleJa:"" },
    "shai_mulian": { orgJa:"ホロン市／建設・インフラ担当副社長", roleJa:"" },
    "miriam_elhadad": { orgJa:"クファル・サバ市／都市建築家兼計画部長", roleJa:"" },
    "anat_lerner": { orgJa:"ロッド市／都市技師", roleJa:"" },
    "boaz_gamliel": { orgJa:"ネス・ジオナ市／都市技師", roleJa:"" },
    "gil_mamon": { orgJa:"ネス・ジオナ市／市CEO", roleJa:"" },
    "lilach_shenkman": { orgJa:"ペタ・ティクヴァ市／交通部長", roleJa:"" },
    "itzik_ozelbo": { orgJa:"ペタ・ティクヴァ市／都市技師", roleJa:"" },
    "amit_capuza": { orgJa:"キリヤット・オノ市／都市技師", roleJa:"" },
    "evyatar_biton_tzur": { orgJa:"リション・レツィオン市／都市技師補佐、インフラ・公共建設部長", roleJa:"" },
    "lital_zohar_zilcha": { orgJa:"リション・レツィオン市／都市交通インフラ部長", roleJa:"" },
    "dalit_harel": { orgJa:"レホヴォト市／都市技師", roleJa:"" },
    "zharra_soloveitchik": { orgJa:"ラムラ市／都市技師", roleJa:"" },
    "roy_dvir_avidor": { orgJa:"ラマト・ガン市／運営・インフラ担当副社長", roleJa:"" },
    "oren_on": { orgJa:"ラアナナ市／都市建築家兼計画部長", roleJa:"" },
    "bel_raz": { orgJa:"ラアナナ市／技術開発・インフラ部長", roleJa:"" },
    "benny_koritz": { orgJa:"テルアビブ・ヤフォ市／長期交通計画部長", roleJa:"" },
    "maor_turgeman": { orgJa:"テルアビブ・ヤフォ市／公共交通部長", roleJa:"" },
    "michael_feinberg": { orgJa:"NTA（テルアビブ都市圏交通公社）／建築・エンジニアリング部門長", roleJa:"" },
    "adi_kain_karni": { orgJa:"NTA（テルアビブ都市圏交通公社）／メトロM2線担当副社長", roleJa:"" },
    "kobi_ben_atar": { orgJa:"NTA（テルアビブ都市圏交通公社）／副社長兼M1メトロ事業局長", roleJa:"" },
    "rakefet_tibi": { orgJa:"NTA（テルアビブ都市圏交通公社）／統合・戦略計画上級部長", roleJa:"" },
    "shani_kedar": { orgJa:"NTA（テルアビブ都市圏交通公社）／M3建設部長", roleJa:"" },
    "danny_segal": { orgJa:"NTA（テルアビブ都市圏交通公社）／M2計画部長", roleJa:"" },
    "natalie_katz": { orgJa:"NTA（テルアビブ都市圏交通公社）／メトロ事業担当副社長、M1ラインマネージャー", roleJa:"" },
    "tadasa_baruch": { orgJa:"NTA（テルアビブ都市圏交通公社）／交通管理・管制部長", roleJa:"" },
    "guy_segal": { orgJa:"NTA（テルアビブ都市圏交通公社）／M3線副責任者、ラインマネージャー", roleJa:"" },
    "dudu_kovsenyano": { orgJa:"メトロ庁／法律顧問", roleJa:"" },
    "haim_cohen": { orgJa:"イスラエル運輸・道路安全省／中央・グッシュダン地区 許認可・公共交通運営部長", roleJa:"" },
    "lior_rosen": { orgJa:"イスラエル運輸・道路安全省／陸上交通計画上級部長", roleJa:"" },
    "chen_vinik": { orgJa:"イスラエル運輸・道路安全省／テルアビブ・中央地区交通技師、地区技師代行", roleJa:"" },
    "talila_harel": { orgJa:"イスラエル計画局／中央地区計画官", roleJa:"" },
    "sharon_barkat": { orgJa:"イスラエル計画局／テルアビブ地区副計画官", roleJa:"" },
    "michal_lilienthal": { orgJa:"イスラエル計画局／詳細計画・許認可部長", roleJa:"" }
  };

  function memberJaBack(key) {
    return MEMBER_JA_BACK[key] || { orgJa: '', roleJa: '' };
  }
  function backJaSubHtml(text) {
    if (!text) return '';
    return '<br/><span style="font-size:11px;opacity:0.85;line-height:1.45">'+escapeHtml(text)+'</span>';
  }

  const SECTORS = [
    { key:"all",                         label:"Total",                       short:"Total",        mobile:["Total"], letter:"C", line:"#00BB85" },
    { key:"Local Government",            label:"Local Government",            short:"Local Gov",    mobile:["Local","Government"], letter:"G", line:"#FF9500" },
    { key:"Government-Owned Company",    label:"Government-Owned Company",    short:"Gov. Company", mobile:["Government-Owned","Company"], letter:"T", line:"#009BBF" },
    { key:"Central Government",          label:"Central Government",          short:"Central Gov",  mobile:["Central","Government"], letter:"M", line:"#F62E36" },
  ];

  var P = { dark:'#12263A', hero:'#FFFFFF', mid:'#3D4F61', soft:'#8A96A3', pale:'#F7F8FA', text:'#12263A', nav:'#12263A' };
  var PRIMARY = P.dark;
  const SC = {
    "all":                         { bg:'#00BB85', light:'#E6F6FA', border:'#00BB85', text:'#12263A' },
    "Local Government":            { bg:"#FF9500", light:"#FFF4E5", border:"#FF9500", text:"#12263A" },
    "Government-Owned Company":    { bg:"#009BBF", light:"#E6F6FA", border:"#009BBF", text:"#12263A" },
    "Central Government":          { bg:"#F62E36", light:"#FDECEC", border:"#F62E36", text:"#12263A" },
  };

  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function counts() {
    const c = { all: PARTICIPANTS.length };
    PARTICIPANTS.forEach(function (p) { c[p.sector] = (c[p.sector] || 0) + 1; });
    return c;
  }

  function personMatchesQuery(person, search) {
    var q = (search || '').trim().toLowerCase();
    if (!q) return true;
    var fields = [person.nameEn, person.nameJa, person.nameHe, person.org, person.orgJa, person.orgLine2, person.role, person.roleJa, person.backOrg];
    for (var i = 0; i < fields.length; i++) {
      if (fields[i] && String(fields[i]).toLowerCase().indexOf(q) >= 0) return true;
    }
    return false;
  }

  function familyName(person) {
    var parts = String(person.nameEn || "").trim().split(/\s+/);
    if (parts.length < 2) return parts[0] || "";
    return parts.slice(1).join(" ");
  }

  function compareByFamilyName(a, b) {
    var byFamily = familyName(a).localeCompare(familyName(b), "en", { sensitivity: "base" });
    if (byFamily) return byFamily;
    return String(a.nameEn).localeCompare(String(b.nameEn), "en", { sensitivity: "base" });
  }

  function filterParticipants(activeSector, search) {
    var sectorKey = (activeSector === 'steering' || activeSector === 'program-team') ? 'all' : activeSector;
    var list = PARTICIPANTS.filter(function (p) {
      const ms = sectorKey === "all" || p.sector === sectorKey;
      return ms && personMatchesQuery(p, search);
    });
    var groupOrder = SECTORS.map(function (s) { return s.key; }).filter(function (key) { return key !== "all"; });
    return list.sort(function (a, b) {
      if (sectorKey === "all") {
        var groupA = groupOrder.indexOf(a.sector);
        var groupB = groupOrder.indexOf(b.sector);
        if (groupA < 0) groupA = groupOrder.length;
        if (groupB < 0) groupB = groupOrder.length;
        if (groupA !== groupB) return groupA - groupB;
      }
      return compareByFamilyName(a, b);
    });
  }

  function buildAboutSectionFlipHtml(flipId, enHtml, jaHtml, actionHtml) {
    return '<div class="about-section-flip" id="'+flipId+'" role="group" aria-label="Section language">' +
      '<div class="about-section-flip-inner">' +
        '<div class="about-section-flip-face about-section-flip-front" lang="en">'+enHtml+'</div>' +
        '<div class="about-section-flip-face about-section-flip-back" lang="ja">'+jaHtml+'</div>' +
      '</div>' +
      (actionHtml ? '<div class="about-panel-actions">' + actionHtml + '</div>' : '') +
    '</div>';
  }

  function bindAboutSectionFlips(container) {
    var langBtn = container.querySelector('#about-lang-btn');
    var flips = container.querySelectorAll('.about-section-flip');

    function syncFlipHeight(flipEl) {
      var inner = flipEl.querySelector('.about-section-flip-inner');
      var front = flipEl.querySelector('.about-section-flip-front');
      var back = flipEl.querySelector('.about-section-flip-back');
      if (!inner || !front || !back) return;
      inner.style.minHeight = '';
      var visible = flipEl.classList.contains('is-flipped') ? back : front;
      var h = visible.scrollHeight;
      if (h > 0) inner.style.minHeight = h + 'px';
    }

    function setFlipped(flipped) {
      flips.forEach(function (flipEl) {
        flipEl.classList.toggle('is-flipped', flipped);
        syncFlipHeight(flipEl);
      });
      if (!langBtn) return;
      var label = langBtn.querySelector('.about-lang-btn-label');
      if (label) label.textContent = flipped ? 'English' : '日本語';
      langBtn.classList.toggle('is-flipped', flipped);
      langBtn.setAttribute('aria-pressed', flipped ? 'true' : 'false');
      langBtn.setAttribute('aria-label', flipped ? 'Show English' : 'Show Japanese');
      syncRefreshLabels();
    }

    if (langBtn && langBtn.getAttribute('data-bound') !== '1') {
      langBtn.setAttribute('data-bound', '1');
      langBtn.addEventListener('click', function (e) {
        e.preventDefault();
        setFlipped(!langBtn.classList.contains('is-flipped'));
      });
    }

    flips.forEach(function (flipEl) {
      if (flipEl.getAttribute('data-bound') === '1') return;
      flipEl.setAttribute('data-bound', '1');
      requestAnimationFrame(function () { syncFlipHeight(flipEl); });
      window.addEventListener('resize', function () { syncFlipHeight(flipEl); });
    });
  }

  function pageRefreshButtonHtml() {
    return '<button type="button" class="page-refresh" aria-label="Refresh page">' +
      '<svg class="page-refresh-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20.5 12a8.5 8.5 0 1 1-2.4-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M20.5 4.5V9H16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
    '</button>';
  }

  function pageRefreshBalanceHtml() {
    return '<span class="page-refresh-balance" aria-hidden="true"></span>';
  }

  function renderHomePage(container, setPage) {
    container.innerHTML =
      '<div class="home-wrap">' +
        '<div class="page-refresh-line">' + pageRefreshButtonHtml() + '</div>' +
        '<div class="home-copy">' +
          '<p class="home-kicker">People. Cities. Connections.</p>' +
          '<h1 class="home-title"><span class="home-title-line">FORUMETRO</span><span class="home-title-line">TOKYO <span class="home-title-year">2026</span></span></h1>' +
          '<div class="home-accent" aria-hidden="true"></div>' +
          '<p class="home-sub">Israel Transportation Delegation <span class="home-sub-rest">to Japan</span></p>' +
          '<p class="home-tagline">Learning from global experience.<br/>Advancing Israel’s Metro for a stronger tomorrow.</p>' +
          '<div class="home-meta">' +
            '<span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>December 14 – 21, 2026</span>' +
            '<span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.4"/></svg>Tokyo, Japan</span>' +
          '</div>' +
          '<div class="home-actions">' +
            '<button type="button" class="home-cta" data-go="about">Explore the Delegation <span class="home-cta-arrow" aria-hidden="true">→</span></button>' +
            '<button type="button" class="home-cta home-cta--ghost" data-go="program">View the Program</button>' +
          '</div>' +
        '</div>' +
        '<div class="home-map" aria-hidden="true"><img src="images/home-visual.jpg?v=7" alt=""/></div>' +
        '<div class="home-partners">' +
          '<div class="home-partner"><img src="images/logos/Neta_logo.png" alt="National Transportation Authority"/><span>National Transportation Authority</span></div>' +
          '<div class="home-partner"><img src="images/logos/Ministry_of_Finance_logo.png" alt="Ministry of Finance"/><span>State of Israel<br/>Ministry of Finance</span></div>' +
          '<div class="home-partner"><img src="images/logos/Metro_logo.png" alt="Metro"/><span>Metro</span></div>' +
          '<div class="home-partner"><img src="images/logos/Joint_logo.png" alt="JDC"/><span>JDC</span></div>' +
        '</div>' +
      '</div>';
    container.querySelectorAll('[data-go]').forEach(function (btn) {
      btn.onclick = function () { setPage(btn.getAttribute('data-go')); };
    });
  }

  function renderAboutPage(container, setPage) {
    var pStyle = 'margin:0 0 16px;font-size:16px;line-height:1.85;color:#12263A';
    var para = function (text) {
      return '<p style="'+pStyle+'">'+text+'</p>';
    };
    var fact = function (n, title, detail) {
      return '<div class="about-fact">' +
        '<div class="about-fact-n">'+n+'</div>' +
        '<div class="about-fact-copy">' +
          '<div class="about-fact-title">'+title+'</div>' +
          '<div class="about-fact-detail">'+detail+'</div>' +
        '</div>' +
      '</div>';
    };
    var metroStat = function (n, t) {
      return '<div class="about-metro-stat"><div class="about-metro-stat-n">'+n+'</div><div class="about-metro-stat-t">'+t+'</div></div>';
    };
    var metroStats = function (items) {
      return '<div class="about-metro-stats">'+items.map(function (s) { return metroStat(s[0], s[1]); }).join('')+'</div>';
    };
    var overviewMedia = function (mapTitle) {
      return '<div class="about-overview-media">' +
        '<h3 class="about-subhead">'+mapTitle+'</h3>' +
        '<div class="about-overview-carousel">' +
          '<div class="about-overview-gallery">' +
            '<figure class="about-overview-map about-overview-slide">' +
              '<img src="images/about-metro-map.jpg?v=5" alt="The planned Tel Aviv Metro network"/>' +
            '</figure>' +
            '<div class="about-overview-stations">' +
              '<img class="about-overview-slide" src="images/about-station-interior.jpg?v=5" alt="Planned metro station interior"/>' +
              '<img class="about-overview-slide about-station-aerial" src="images/about-station-aerial.jpg?v=5" alt="Planned metro station aerial view"/>' +
            '</div>' +
          '</div>' +
          '<button type="button" class="about-overview-prev" aria-label="Previous picture">&lt;</button>' +
          '<button type="button" class="about-overview-next" aria-label="Next picture">&gt;</button>' +
          '<div class="about-overview-dots" aria-hidden="true"><span class="is-active"></span><span></span><span></span></div>' +
        '</div>' +
      '</div>';
    };
    var interestCard = function (num, title, question, detail) {
      return '<article class="about-interest-card">' +
        '<div class="about-interest-num">'+num+'</div>' +
        '<h3 class="about-interest-title">'+title+'</h3>' +
        '<p class="about-interest-q">'+question+'</p>' +
        '<p class="about-interest-d">'+detail+'</p>' +
      '</article>';
    };
    var aboutStopsHtml = buildAboutStopsHtml('about-overview');

    var overviewSectionEn =
      '<div class="about-overview-layout">' +
        '<div class="about-overview-lead">' +
          '<p class="about-lede">Israel’s Cross-Sector Partnership for Advancing the Tel Aviv Metro</p>' +
          '<p class="about-date">Tokyo, Japan | December 14–21, 2026</p>' +
          metroStats([
            ['3', 'Metro lines · M1 / M2 / M3'],
            ['150', 'Km of planned routes'],
            ['109', 'Planned stations'],
            ['24', 'Municipalities'],
            ['7', 'Transport hubs'],
            ['4', 'Depot complexes']
          ]) +
        '</div>' +
        '<div class="about-overview-copy">' +
          para('The Tel Aviv metropolitan area, Israel’s financial heartland and leading innovation hub, is preparing for transformation through its first metro system: a US$50 billion project comprising three lines, 150 km of underground railway and 109 stations.') +
          para('FORUMETRO is a cross-sector partnership led by JDC-ELKA (The Joint), bringing together government ministries, local authorities, national planning bodies and NTA in a professional network. It builds the shared language, trust and coordination needed to address the Metro’s complex urban and social challenges and realize its potential to improve access, strengthen communities and reduce inequalities.') +
          para('The delegation seeks dialogue with Japanese public institutions, local authorities, railway operators, urban developers, engineering teams and researchers. The focus is on understanding the choices behind a system—and considering what could be adapted to Israel’s context.') +
          '<h3 class="about-subhead">What we aim to bring home</h3>' +
          para('Practical insights, stronger professional relationships and a shared set of questions to inform planning, delivery and future operation in Israel. The exchange is intended to open an ongoing conversation between Israeli and Japanese professionals.') +
        '</div>' +
      '</div>' +
      overviewMedia('The planned Metro network');

    var overviewSectionJa =
      '<div class="about-overview-layout">' +
        '<div class="about-overview-lead">' +
          '<p class="about-lede">テルアビブ・メトロ推進に向けたイスラエルの分野横断型連携プラットフォーム</p>' +
          '<p class="about-date">東京｜2026年12月14日〜21日</p>' +
          metroStats([
            ['3', 'メトロ路線 · M1 / M2 / M3'],
            ['150', '計画延長（km）'],
            ['109', '計画駅'],
            ['24', '自治体'],
            ['7', '交通ハブ'],
            ['4', '車両基地']
          ]) +
        '</div>' +
        '<div class="about-overview-copy">' +
          para('イスラエルの経済・金融の中心地であり、主要なイノベーション拠点でもあるテルアビブ都市圏では、初のメトロ整備による大きな変革が進められています。本事業は、3路線、地下路線総延長150km、109駅からなる総事業費500億米ドル規模のプロジェクトです。') +
          para('JDC-ELKA（The Joint）が主導する分野横断型パートナーシップ「FORUMETRO」は、政府省庁、地方自治体、国の計画機関およびNTAを、中立的かつ専門的なプラットフォームを通じて結びます。メトロがもたらす複雑な都市・社会課題に対応し、交通アクセスの改善、地域社会の強化、格差の縮小という可能性を実現するため、共通認識、信頼関係、連携体制の構築を進めています。イスラエルの上級専門家で構成される代表団は、メトロが都市圏の構造、成長、発展にどのような役割を果たすかを学ぶため、東京を訪問します。') +
          para('視察団は、日本の公的機関、地方自治体、鉄道事業者、都市開発事業者、エンジニアリングチーム、研究者との対話を求めています。システムの背景にある選択を理解し、イスラエルの文脈にどのように適応できるかを考えることに重点を置いています。') +
          '<h3 class="about-subhead">日本から持ち帰りたいもの</h3>' +
          para('実践的な知見、より強固な専門的関係、そしてイスラエルにおける計画・整備・将来の運営に活かすための共通の問いです。本交流は、イスラエルと日本の専門家による継続的な対話のきっかけとなることを目指しています。') +
        '</div>' +
      '</div>' +
      overviewMedia('計画メトロネットワーク');

    var delegationSectionEn =
      '<div class="about-delegation-layout">' +
        para('The delegation comprises 51 senior executives, including city engineers, city architects and leaders responsible for urban planning, transportation and infrastructure.') +
        '<div class="about-facts">' +
          fact('26', 'Local authorities', 'City engineering, architecture, planning, transport and infrastructure') +
          fact('10', 'NTA', 'Senior executives and M1, M2 and M3 line leadership') +
          fact('5', 'National institutions', 'Transport, finance, regulation and planning') +
          fact('4', 'FORUMETRO program team', 'JDC-ELKA and Publica') +
          fact('6', 'Steering committee', 'Government, NTA, planning institutions and program partners') +
        '</div>' +
      '</div>';

    var delegationSectionJa =
      '<div class="about-delegation-layout">' +
        para('視察団は、都市計画、交通、インフラ整備を担う上級幹部、都市技術者、都市建築家など、計51名の専門家で構成されます。') +
        '<div class="about-facts">' +
          fact('26', '地方自治体', '都市技術、建築、計画、交通、インフラ') +
          fact('10', 'NTA', '経営幹部ならびにM1・M2・M3各路線の責任者') +
          fact('5', '国レベル機関', '交通、財政、規制、計画') +
          fact('4', 'FORUMETRO運営チーム', 'JDC-ELKAおよびPublica') +
          fact('6', '運営委員会', '政府、NTA、計画機関およびプログラム関係者') +
        '</div>' +
      '</div>';

    var interestsSectionEn =
      '<h3 class="about-subhead">From observation to practical questions.</h3>' +
      para('The delegation seeks dialogue with Japanese public institutions, local authorities, railway operators, urban developers, engineering teams and researchers. The focus is on understanding the choices behind a system—and considering what could be adapted to Israel’s context.') +
      '<div class="about-interest-list">' +
        interestCard('01', 'A connected passenger journey', 'How can metro, rail, buses and walking routes work as one journey?', 'Interchanges, wayfinding, step-free access and the first and last mile.') +
        interestCard('02', 'Stations that shape neighbourhoods', 'How can station-area planning support daily life beyond the platform?', 'Transit-oriented development, public space, employment and mixed uses.') +
        interestCard('03', 'Cooperation across institutions', 'How are responsibilities coordinated across operators, cities and government?', 'Decision-making, interfaces, shared standards and long-term accountability.') +
        interestCard('04', 'Building while the city keeps moving', 'How can major works preserve access to homes, businesses and services?', 'Construction phasing, utility relocation, site logistics and public communication.') +
        interestCard('05', 'Readiness for long-term operation', 'What must be planned early to support reliable service over decades?', 'Workforce development, maintenance, station management and passenger experience.') +
        interestCard('06', 'Infrastructure that serves communities', 'How can project decisions translate into better access and wider public benefit?', 'Connections to opportunity, inclusive design and the relationship between mobility and urban development.') +
      '</div>';

    var interestsSectionJa =
      '<h3 class="about-subhead">観察から実践的な問いへ。</h3>' +
      para('視察団は、日本の公的機関、地方自治体、鉄道事業者、都市開発事業者、エンジニアリングチーム、研究者との対話を求めています。システムの背景にある選択を理解し、イスラエルの文脈にどのように適応できるかを考えることに重点を置いています。') +
      '<div class="about-interest-list">' +
        interestCard('01', 'つながりのある乗客の移動', '地下鉄、鉄道、バス、徒歩経路を一つの移動として、どのように機能させられるか。', '乗換、案内、段差のないアクセス、ファースト／ラストマイル。') +
        interestCard('02', 'まちを形づくる駅', '駅周辺の計画は、ホームの外の日常生活をどのように支えられるか。', '公共交通指向型開発、公共空間、雇用、複合用途。') +
        interestCard('03', '機関をまたぐ協力', '事業者、都市、政府の間で、責任はどのように調整されるか。', '意思決定、インターフェース、共通基準、長期的な説明責任。') +
        interestCard('04', '都市を動かしながらの建設', '大規模工事は、住宅、事業、サービスへのアクセスをどのように守れるか。', '工事の段階化、埋設物移設、現場物流、広報。') +
        interestCard('05', '長期運営への備え', '数十年にわたる安定したサービスのために、何を早期に計画すべきか。', '人材育成、維持管理、駅運営、利用者体験。') +
        interestCard('06', '地域社会に資するインフラ', '事業判断は、より良いアクセスとより広い公共の利益にどうつながるか。', '機会への接続、包摂的なデザイン、モビリティと都市開発の関係。') +
      '</div>';

    container.innerHTML = '<div class="about-page-shell">' +
      '<div class="participants-header-wrap">' +
        '<div class="participants-header-inner">' +
          '<div class="title-tools">' +
            pageRefreshButtonHtml() +
            '<div class="participants-header-copy"><h1>About</h1></div>' +
            '<button type="button" class="about-section-flip-hint about-lang-btn" id="about-lang-btn" aria-pressed="false" aria-label="Show Japanese">' +
              '<span class="about-lang-btn-label">日本語</span>' +
            '</button>' +
          '</div>' +
          '<div class="stats-bar-wrap" id="about-stops-bar">'+aboutStopsHtml+'</div>' +
        '</div>' +
      '</div>' +
      '<div class="participants-content about-page-content">' +
        '<section class="about-section" id="about-overview">' +
          '<h2 class="all-participants-title about-section-title">Forumetro Overview</h2>' +
          '<div class="about-panel">' +
            buildAboutSectionFlipHtml(
              'about-delegation-flip',
              overviewSectionEn,
              overviewSectionJa,
              '<button type="button" id="cta-metro" class="home-cta cta-metro">Metro Project</button>'
            ) +
          '</div>' +
        '</section>' +
        '<section class="about-section" id="about-delegation">' +
          '<h2 class="all-participants-title about-section-title">The Delegation</h2>' +
          '<div class="about-panel">' +
            buildAboutSectionFlipHtml('about-background-flip', delegationSectionEn, delegationSectionJa) +
          '</div>' +
        '</section>' +
        '<section class="about-section" id="about-interests">' +
          '<h2 class="all-participants-title about-section-title">Areas of Professional Interest</h2>' +
          '<div class="about-panel">' +
            buildAboutSectionFlipHtml('about-objectives-flip', interestsSectionEn, interestsSectionJa) +
          '</div>' +
          '<section class="about-group-image">' +
            '<img src="images/group-photo.jpg?v=2" alt="FORUMETRO delegation group photo"/>' +
          '</section>' +
          '<section class="about-cta">' +
            '<button id="cta-participants" class="home-cta">Meet the Delegates</button>' +
          '</section>' +
        '</section>' +
      '</div></div>';

    container.querySelector('#cta-participants').onclick = function () { setPage('participants'); };
    var metroCta = container.querySelector('#cta-metro');
    if (metroCta) {
      metroCta.onclick = function (e) {
        e.preventDefault();
        e.stopPropagation();
        setPage('metro');
      };
    }
    bindAboutStops(container);
    bindAboutSectionFlips(container);
    initAboutOverviewCarousels(container);
    requestAnimationFrame(function () {
      requestAnimationFrame(syncAboutLineAnchor);
    });
  }

  var ABOUT_STOPS = [
    { id: 'about-overview', page: 'about', letter: 'M', num: '02', short: 'Overview', line: '#F62E36' },
    { id: 'about-delegation', page: 'about', letter: 'T', num: '03', short: 'Delegation', line: '#009BBF' },
    { id: 'about-interests', page: 'about', letter: 'C', num: '04', short: 'Program Objectives', line: '#00BB85' },
    { id: 'metro-project', page: 'metro', letter: 'U', num: '05', short: 'Metro Project', line: '#C9A227' }
  ];

  function buildAboutStopsHtml(activeId) {
    return ABOUT_STOPS.map(function (s) {
      var active = s.id === activeId ? ' active' : '';
      return '<button type="button" data-about-stop="'+s.id+'" class="sector-btn'+active+'" style="--station:'+s.line+'">' +
        '<span class="nav-mark" aria-hidden="true"><span class="nav-mark-line">'+s.letter+'</span><span class="nav-mark-id">'+s.num+'</span></span>' +
        '<span class="nav-caption">'+s.short+'</span></button>';
    }).join('');
  }

  var aboutStopLockUntil = 0;

  function setAboutStopActive(id) {
    var rootId = state.page === 'metro' ? 'metro-page' : 'about-page';
    var bar = document.querySelector('#' + rootId + ' #about-stops-bar');
    if (!bar) return;
    bar.querySelectorAll('[data-about-stop]').forEach(function (btn) {
      var on = btn.getAttribute('data-about-stop') === id;
      btn.classList.toggle('active', on);
      if (on) btn.setAttribute('aria-current', 'true');
      else btn.removeAttribute('aria-current');
    });
    if (window.matchMedia('(max-width: 900px)').matches) syncMobileBranchLine();
  }

  function syncAboutStopFromScroll() {
    if (state.page !== 'about') return;
    if (Date.now() < aboutStopLockUntil) return;
    var line = stickyHeaderOffset('about-page');
    var current = 'about-overview';
    var i;
    for (i = 0; i < ABOUT_STOPS.length; i++) {
      var stop = ABOUT_STOPS[i];
      if (stop.page !== 'about') continue;
      var el = document.getElementById(stop.id);
      if (!el) continue;
      if (el.getBoundingClientRect().top <= line + 12) current = stop.id;
    }
    setAboutStopActive(current);
  }

  function bindAboutStops(container) {
    container.querySelectorAll('#about-stops-bar [data-about-stop]').forEach(function (btn) {
      btn.onclick = function () { openAboutStop(btn.getAttribute('data-about-stop')); };
    });
  }

  function openAboutStop(id) {
    var stop = null;
    var i;
    for (i = 0; i < ABOUT_STOPS.length; i++) {
      if (ABOUT_STOPS[i].id === id) stop = ABOUT_STOPS[i];
    }
    if (!stop) return;
    if (stop.page === 'metro') {
      if (state.page !== 'metro') setPage('metro');
      return;
    }
    aboutStopLockUntil = Date.now() + 900;
    if (state.page !== 'about') setPage('about');
    setAboutStopActive(stop.id);
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        var el = document.querySelector('#about-page #' + stop.id);
        if (!el) return;
        var y = el.getBoundingClientRect().top + window.pageYOffset - stickyHeaderOffset('about-page');
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      });
    });
  }

  function renderMetroPage(container) {
    var pStyle = 'margin:0 0 16px;font-size:16px;line-height:1.85;color:#12263A';
    var para = function (text) {
      return '<p style="'+pStyle+'">'+text+'</p>';
    };
    var figure = function (src, alt, caption) {
      return '<figure class="metro-figure metro-aside"><img src="'+src+'" alt="'+alt+'"/><figcaption>'+caption+'</figcaption></figure>';
    };
    var lineCard = function (color, name, meta, text) {
      return '<article class="metro-line" style="--metro-line:'+color+'">' +
        '<div class="metro-line-name">'+name+'</div>' +
        '<div class="metro-line-meta">'+meta+'</div>' +
        '<p>'+text+'</p></article>';
    };
    var themeCard = function (num, title, detail) {
      return '<article class="about-interest-card" style="--line-interest:#C9A227">' +
        '<div class="about-interest-num">'+num+'</div>' +
        '<h3 class="about-interest-title">'+title+'</h3>' +
        '<p class="about-interest-d">'+detail+'</p></article>';
    };
    var links = function (items) {
      return '<ul class="metro-links">' + items.map(function (item) {
        return '<li><a href="'+item[1]+'" target="_blank" rel="noopener">'+item[0]+'</a></li>';
      }).join('') + '</ul>';
    };
    var stat = function (n, t) {
      return '<div class="about-metro-stat"><div class="about-metro-stat-n">'+n+'</div><div class="about-metro-stat-t">'+t+'</div></div>';
    };
    var refItemsJa = [
      ['NTA — テルアビブ・メトロ', 'https://www.nta.co.il/en/metro/'],
      ['NTA — ライトレール', 'https://www.nta.co.il/en/light-rail/'],
      ['NTA — メトロ整備・段階的開業', 'https://www.nta.co.il/en/metro-israel/'],
      ['イスラエル計画局 — メトロおよびTAMA 70公式地図', 'https://www.gov.il/en/service/metro-system-map']
    ];

    var ja =
      '<p class="about-lede">イスラエルの交通システム — 都市の成長、既存インフラ、テルアビブ都市圏メトロ</p>' +
      '<p class="about-date">日本側受入機関向け事前資料 · Forumetro Tokyo 2026 · 2026年12月14日〜20日</p>' +
      '<h3 class="about-subhead">01 · イスラエルの都市成長と交通課題</h3>' +
      '<h4 class="metro-kicker">都市開発と大都市圏の構造</h4>' +
      para('イスラエルは国土面積約22,000 km²、人口1,000万人超の高度に都市化した国です。人口増加率は多くの先進国より高く、住宅、雇用へのアクセス、インフラに対する需要が拡大しています。人口は現在の約1,000万人から2050年に約1,570万人へ増加すると推計されており、住宅・交通・都市基盤への負荷が一層高まる見込みです。') +
      para('テルアビブ都市圏は「グッシュ・ダン」と呼ばれ、イスラエル最大の経済・雇用集積地です。複数の自治体にまたがり、業務地区、大学、住宅地、商業拠点が集積しています。鉄道が長年にわたり都市圏の形成を支えてきた首都圏東京とは異なり、イスラエルの郊外開発の多くは道路と自家用車を中心に進みました。') +
      '<h4 class="metro-kicker">自動車依存と交通渋滞</h4>' +
      para('通勤や自治体間の移動では、現在も自家用車への依存が高い状況です。2022年のイスラエルの自動車総走行距離は約659億台キロで、その約79％を自家用車が占めました。人口増加、郊外化、自動車保有の増加により、特にテルアビブへのアクセス道路で渋滞が深刻化しています。渋滞は移動時間の不確実性、雇用機会へのアクセス低下、大気汚染、生産性損失をもたらします。重要な課題は、自家用車に代わる信頼性の高い大容量の公共交通を統合的に整備することです。') +
      '<h3 class="about-subhead">02 · 既存および整備中の公共交通</h3>' +
      '<h4 class="metro-kicker">国鉄（Israel Railways）</h4>' +
      figure('images/metro-brief-railways.jpg', 'イスラエル鉄道の路線図', 'イスラエル鉄道。旅客線、貨物専用線、計画中の路線。') +
      para('イスラエル鉄道は、線路延長約1,500 km、駅数約72の全国ネットワークを運営し、テルアビブとエルサレム、ハイファ、ベエルシェバなどを結んでいます。路線拡張、電化、エルサレム〜テルアビブ高速鉄道によって都市間の接続性は向上しました。しかし、国鉄だけでは都市圏内のきめ細かな移動や最終目的地までのアクセスを十分に担えません。') +
      '<h4 class="metro-kicker">バス：大手協同組合中心から複数事業者体制へ</h4>' +
      para('バスは引き続き公共交通の基幹を担っています。歴史的には、国営企業ではなく組合員所有の協同組合として運営されたEggedが大きなシェアを占めていました。その後、競争入札と制度改革により、国の交通計画、免許・監督制度の下で、民間企業を含む多数の事業者が参入しました。主な事業者はEgged、Dan、Kavim、Metropoline、Superbusなどです。') +
      '<h4 class="metro-kicker">パークアンドライドとネットワーク統合</h4>' +
      figure('images/metro-brief-parkride.jpg', 'イスラエルのパークアンドライド施設の航空写真', 'パークアンドライド施設（イスラエル、2026年10月開業）。駐車場とバスサービスを一体化した交通結節拠点。テルアビブ都市圏中心部への自動車流入の削減を目指します。') +
      para('新たなパークアンドライド施設、バス優先レーン、交通結節ターミナルの整備は、郊外からの自動車移動を公共交通へ転換し、中心業務地区に流入する車両を減らすことを目的としています。効果を発揮するには、便利な乗換え、高頻度運行、信頼性の高い接続交通が不可欠です。') +
      '<h4 class="metro-kicker">都市型ライトレール</h4>' +
      para('エルサレムでは2011年にイスラエル初の近代的ライトレールが開業しました。テルアビブ都市圏では、Dankalレッドラインが2023年に開業し、バト・ヤム、テルアビブ、ラマト・ガン、ブネイ・ブラク、ペタハ・ティクヴァを約24 kmにわたって結びます。グリーンラインとパープルラインも整備中です。3路線全体では約90 km、139駅・停留所が計画されています（NTA計画値）。') +
      '<h3 class="about-subhead">03 · テルアビブ都市圏のメトロ・ライトレール</h3>' +
      '<h4 class="metro-kicker">ライトレールとメトロの整備｜2026年</h4>' +
      para('テルアビブ都市圏では、Dankalライトレール（LRT）と計画中のテルアビブ・メトロという、相互補完的な2つの都市鉄道ネットワークを整備しています。交通接続性の向上、自動車依存の低減、公共交通指向型開発（TOD）の促進を目指しています。') +
      '<h4 class="metro-kicker">ライトレール（LRT）ネットワーク</h4>' +
      para('Dankalは3路線で構成され、総延長は約90 km、駅・停留所数は130以上です。グリーンラインとパープルラインの開業時期は、事業の進捗により変更される可能性があります。') +
      '<div class="metro-lines">' +
        lineCard('#F62E36', 'レッドライン', '2023年8月開業', 'ペタハ・ティクヴァ、テルアビブ、バト・ヤムを結ぶ約24 km。地下区間と地上区間を組み合わせています。') +
        lineCard('#00BB85', 'グリーンライン', '建設中', 'ヘルツリヤおよびテルアビブ北部からホロン、リション・レツィヨンを結ぶ約39 km。') +
        lineCard('#8F76D6', 'パープルライン', '建設中', '東部郊外とテルアビブ中心部を結ぶ約27 km。主に地上を走行します。') +
      '</div>' +
      '<h4 class="metro-kicker">計画中の大容量メトロネットワーク</h4>' +
      para('イスラエル最大規模の交通インフラ計画で、全線地下の3路線から構成されます。全線開業時の想定利用者数は1日約200万人回です。初期開業段階は2037年頃と見込まれていますが、事業進捗により変更される可能性があります。') +
      '<div class="about-metro-stats">' +
        stat('150', '計画延長（km）') +
        stat('109', '駅') +
        stat('4', '車両基地') +
        stat('24', '自治体') +
        stat('3', '路線 · M1 / M2 / M3') +
        stat('200万', '1日あたりの利用者（全線開業時）') +
      '</div>' +
      '<div class="metro-lines">' +
        lineCard('#2F6BFF', 'M1', '南北軸', '北部・南部の郊外と都市圏中心部を結びます。') +
        lineCard('#0B6B3A', 'M2', '東西軸', '東部自治体とテルアビブ中心部・南部を結びます。') +
        lineCard('#E87722', 'M3', '半環状線', '中心市街地を経由せずに、郊外の主要拠点間を結びます。') +
      '</div>' +
      '<h4 class="metro-kicker">現在の入札・調達状況｜2026年10月</h4>' +
      para('NTAは主要インフラの調達段階に進んでいます。Infra 1（トンネル・駅建設）の事前資格審査（PQ）は2026年6月に応募を締め切りました。NTAによると、33社で構成する20の企業連合が13工区への参加を競っており、最初の工区入札は2026年末以降に予定されています。Infra 2（鉄道システム等）のPQは2026年8月に開始され、応募期限は2027年1月、主要入札は2027年中に予定されています。先行工事や車両基地関連の調達も進行中です。これらは調達手続き上の節目であり、主要建設契約の落札決定を意味するものではありません。') +
      links([['NTA公式入札・調達情報', 'https://www.nta.co.il/en/tenders/']]) +
      '<h4 class="metro-kicker">駅周辺まちづくりと TAMA 70</h4>' +
      '<div class="metro-stack">' +
        figure('images/metro-brief-network.jpg', '計画中のテルアビブ・ライトレールとメトロの路線図', '計画ネットワーク。ライトレール（赤・緑・紫）とメトロM1・M2・M3。') +
        figure('images/metro-brief-shibuya.jpg', '駅周辺の公共空間と歩行者動線のイメージ', '駅周辺の公共空間。歩行者動線、街路、そして駅を囲むまち。') +
      '</div>' +
      para('テルアビブ・メトロは交通整備にとどまらず、都市圏の空間構造を変えることが期待されています。TAMA 70は将来のメトロ駅周辺を対象とするイスラエルの国家的都市計画枠組みで、高密度・複合用途の開発、公共空間の改善、歩行者アクセスの向上を推進します。') +
      '<h3 class="about-subhead">04 · FORUMETRO TOKYO 2026：専門家視察団</h3>' +
      '<h4 class="metro-kicker">参加者について</h4>' +
      para('Forumetro Tokyo 2026には、テルアビブ都市圏メトロの計画、政策、事業推進に関わるイスラエルの上級専門家約50名が参加します。政府省庁、交通・インフラ関係機関、広域・基礎自治体、都市技師、建築家、都市計画家などで構成されます。日本側では、日本で登録された団体IJACが現地支援を行います。') +
      '<h4 class="metro-kicker">なぜ日本・東京なのか</h4>' +
      para('東京は、高密度で信頼性の高い鉄道網が都市圏の成長を支え、活気ある駅周辺地区を形成し、公共インフラと商業・市民生活を結び付ける仕組みを示しています。公営・民営鉄道事業者、自治体の都市計画、長期的なエリアマネジメントの組合せは、イスラエルにとって特に参考になります。') +
      '<h4 class="metro-kicker">主な学習テーマ</h4>' +
      '<div class="about-interest-list">' +
        themeCard('01', '一つのネットワーク', '事業者間のネットワーク計画、鉄道運行、乗換結節の統合。') +
        themeCard('02', '駅周辺のまち', '駅周辺開発、公共空間、歩行者ネットワーク。') +
        themeCard('03', '機関をまたぐ連携', '中央政府、自治体、鉄道会社、開発事業者の連携。') +
        themeCard('04', '工事中も続く都市', '地域社会との対話と、長期工事中の都市活動の維持。') +
        themeCard('05', '学ぶ場所', '都心、渋谷、新宿、下北沢、新たな駅周辺地区から得られる教訓。') +
      '</div>' +
      '<p class="metro-question">私たちの中心的な問いは、メトロを単なる交通投資にとどめず、都市圏の長期的な変革を支える枠組みへと発展させるにはどうすればよいか、ということです。</p>' +
      '<h4 class="metro-kicker">参考資料・公式地図</h4>' +
      links(refItemsJa);

    container.innerHTML = '<div class="about-page-shell">' +
      '<div class="participants-header-wrap">' +
        '<div class="participants-header-inner">' +
          '<div class="title-tools">' +
            pageRefreshButtonHtml() +
            '<div class="participants-header-copy"><h1>About</h1></div>' +
            pageRefreshBalanceHtml() +
          '</div>' +
          '<div class="stats-bar-wrap" id="about-stops-bar">'+buildAboutStopsHtml('metro-project')+'</div>' +
        '</div>' +
      '</div>' +
      '<div class="participants-content about-page-content">' +
        '<section class="about-section" id="metro-project">' +
          '<h2 class="all-participants-title about-section-title">Metro Project</h2>' +
          '<div class="about-panel" lang="ja">' +
            ja +
          '</div>' +
        '</section>' +
      '</div></div>';

    bindAboutStops(container);
    requestAnimationFrame(function () {
      requestAnimationFrame(syncAboutLineAnchor);
    });
  }

  function renderMeetTheTeamPage(container, setPage) {
    var pStyle = 'margin:0 0 16px;font-size:15px;line-height:1.75;color:'+P.mid+'';
    var jaPStyle = 'margin:0 0 14px;font-size:14px;line-height:1.8;color:'+P.mid;
    var organizer1En = '<p style="'+pStyle+'">[PLACEHOLDER] Biography will be added here.</p>';
    var organizer2En = '<p style="'+pStyle+'">[PLACEHOLDER] Biography will be added here.</p>';
    var organizer1Ja = '<p style="'+jaPStyle+'">[プレースホルダー] 経歴は後ほど追加されます。</p>';
    var organizer2Ja = '<p style="'+jaPStyle+'">[プレースホルダー] 経歴は後ほど追加されます。</p>';
    function buildTeamBioFlipHtml(flipId, jaTitle, jaBioHtml, enBioHtml) {
      return '<div class="team-bio-flip" id="'+flipId+'" role="button" tabindex="0" aria-label="Toggle English biography">' +
        '<div class="team-bio-flip-inner">' +
          '<div class="team-bio-flip-face team-bio-flip-front team-bio" lang="ja">' +
            '<h3>'+jaTitle+'</h3>'+jaBioHtml+
          '</div>' +
          '<div class="team-bio-flip-face team-bio-flip-back team-bio" lang="en">'+enBioHtml+'</div>' +
        '</div>' +
        '<div class="team-bio-flip-hint" data-hint-front="English" data-hint-back="日本語">' +
          '<span class="team-bio-flip-hint-label">English</span><span class="team-bio-flip-hint-arrow" aria-hidden="true">→</span>' +
        '</div>' +
      '</div>';
    }
    var organizer1BioFlipHtml = buildTeamBioFlipHtml('organizer-1-bio-flip', '[プレースホルダー] 主催者 1', organizer1Ja, organizer1En);
    var organizer2BioFlipHtml = buildTeamBioFlipHtml('organizer-2-bio-flip', '[プレースホルダー] 主催者 2', organizer2Ja, organizer2En);
    var teamBoxStyle = 'box-shadow:0 4px 24px rgba(0,0,0,0.15);margin-bottom:24px';
    container.innerHTML = '<div style="min-height:100vh;background:'+P.pale+'">' +
      '<div class="page-refresh-line">' + pageRefreshButtonHtml() + '</div>' +
      '<div class="about-banner team-banner" style="background:'+P.hero+';width:100%;overflow:hidden">' +
        '<div style="padding:48px 24px;text-align:center"><div class="team-banner-row"><span class="partner-logo partner-placeholder">[PLACEHOLDER]</span><h1 style="margin:0;color:white;font-size:32px;font-weight:800;letter-spacing:0.02em">Meet the Team</h1><span class="partner-logo partner-placeholder">[PLACEHOLDER]</span></div></div>' +
      '</div>' +
      '<div class="about-content team-content">' +
        '<div class="about-box team-section-box" style="'+teamBoxStyle+'">' +
          '<h2 class="team-section-title">Delegation Organizers</h2>' +
          '<div class="team-grid team-cards team-cards-main">' +
          '<div class="team-card team-card-organizer-1">' +
            '<div class="team-name"><h2>[PLACEHOLDER] Organizer 1</h2></div>' +
            '<div class="team-photo-wrap">'+photoPlaceholderHtml('[PLACEHOLDER] Photo')+'</div>' +
            organizer1BioFlipHtml +
            '<div class="team-card-logo"><span class="partner-placeholder">[PLACEHOLDER] Organization</span></div>' +
          '</div>' +
          '<div class="team-card team-card-organizer-2">' +
            '<div class="team-name"><h2>[PLACEHOLDER] Organizer 2</h2></div>' +
            '<div class="team-photo-wrap">'+photoPlaceholderHtml('[PLACEHOLDER] Photo')+'</div>' +
            organizer2BioFlipHtml +
            '<div class="team-card-logo"><span class="partner-placeholder">[PLACEHOLDER] Organization</span></div>' +
          '</div>' +
        '</div></div></div></div>';
    function bindTeamBioFlip(flipEl) {
      if (!flipEl) return;
      var hint = flipEl.querySelector('.team-bio-flip-hint');
      function updateFlipHint(flipped) {
        if (!hint) return;
        var label = hint.querySelector('.team-bio-flip-hint-label');
        var arrow = hint.querySelector('.team-bio-flip-hint-arrow');
        if (label && arrow) {
          label.textContent = flipped ? hint.getAttribute('data-hint-back') : hint.getAttribute('data-hint-front');
          arrow.textContent = flipped ? '←' : '→';
          hint.classList.toggle('is-flipped', flipped);
        }
      }
      function toggleBioFlip() {
        var flipped = flipEl.classList.toggle('is-flipped');
        updateFlipHint(flipped);
      }
      flipEl.onclick = function (e) {
        if (e.target.closest('.team-bio-flip-face')) return;
        toggleBioFlip();
      };
      if (hint) {
        hint.onclick = function (e) {
          e.stopPropagation();
          toggleBioFlip();
        };
      }
      flipEl.onkeydown = function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleBioFlip();
        }
      };
    }
    bindTeamBioFlip(container.querySelector('#organizer-1-bio-flip'));
    bindTeamBioFlip(container.querySelector('#organizer-2-bio-flip'));
  }

  function steeringPhotoHtml(m) {
    var nameEn = escapeHtml(m.nameEn);
    if (m.photo) {
      var ver = m.photoVer != null ? m.photoVer : ((m.bioEn && m.bioJa) ? PROGRAM_PHOTO_VER : STEERING_PHOTO_VER);
      var photoSrc = encodeURI(PHOTO_DIR + m.photo) + '?v=' + ver;
      return '<img src="'+photoSrc+'" alt="'+nameEn+'" loading="lazy" decoding="async"/>';
    }
    return photoPlaceholderHtml('[PLACEHOLDER] Photo');
  }

  function renderSteeringCard(m) {
    var c = { bg:'#063755', border:'#063755', light:'#E8F2F6', text:'#ffffff', back:'#1B6B88' };
    var badge = m.badge || STEERING_BADGE;
    var nameEn = escapeHtml(m.nameEn);
    var nameJa = escapeHtml(m.nameJa || '');
    var nameHe = escapeHtml(m.nameHe || '');
    var nameJaHtml = nameJa ? '<div style="font-size:13px;color:'+P.mid+';opacity:0.9">'+nameJa+'</div>' : '';
    var nameJaBackHtml = nameJa ? '<div style="font-size:12px;opacity:0.82">'+nameJa+'</div>' : '';
    var org = escapeHtml(m.org || '');
    var role = escapeHtml(m.role || '');
    var backOrg = escapeHtml(m.backOrg || m.org || '');
    var jaBack = memberJaBack(m.key);
    var orgJaBackHtml = backJaSubHtml(m.orgJa || jaBack.orgJa);
    var roleJaBackHtml = backJaSubHtml(m.roleJa || jaBack.roleJa);
    var email = escapeHtml(m.email || '');
    var bioHtml = steeringBioHtml(m.key);
    var bioFlipHtml = (m.bioEn && m.bioJa) ? buildCardBackBioFlipHtml('card-bio-'+m.id, m.jaTitle || m.nameJa, m.bioJa, m.bioEn) : '';
    var backRoleHtml = m.backOrg ? '' : '<div style="margin-top:6px"><strong>'+role+'</strong>'+roleJaBackHtml+'</div>';
    var backContentHtml;
    if (m.bioEn && m.bioJa) {
      backContentHtml =
        '<div class="steering-card-back-meta" style="flex-shrink:0;padding:6px 0 2px;font-size:13px"><div><strong>'+backOrg+'</strong>'+orgJaBackHtml+'</div>' +
        backRoleHtml +
        (m.email ? '<div style="margin-top:6px"><a href="mailto:'+email+'" style="color:'+P.pale+'" onclick="event.stopPropagation()">'+email+'</a></div>' : '') +
        '</div>' +
        '<div class="steering-card-back-bio" style="flex:1;min-height:0;display:flex;flex-direction:column;margin-top:8px;padding-top:8px;border-top:1px solid rgba(255,255,255,0.2)">'+bioFlipHtml+'</div>';
    } else {
      var bioBackHtml = bioHtml ? '<div style="margin-top:12px;padding-top:10px;border-top:1px solid rgba(255,255,255,0.2)">'+bioHtml+'</div>' : '';
      backContentHtml =
        '<div class="steering-card-back-body" style="flex:1;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:12px 0 8px;font-size:13px"><div><strong>'+backOrg+'</strong>'+orgJaBackHtml+'</div>' +
        (m.backOrg ? '' : '<div style="margin-top:8px"><strong>'+role+'</strong>'+roleJaBackHtml+'</div>') +
        (m.email ? '<div style="margin-top:8px"><a href="mailto:'+email+'" style="color:'+P.pale+'" onclick="event.stopPropagation()">'+email+'</a></div>' : '') +
        bioBackHtml + '</div>';
    }
    var cardAttrs = 'class="steering-card participant-card" data-staff-id="'+m.id+'"';
    if (m.id.indexOf('sc') === 0) cardAttrs += ' data-steering-id="'+m.id+'"';
    var photoInner = '<div class="steering-photo-inner">'+steeringPhotoHtml(m)+'</div>';
    return '<div '+cardAttrs+' style="perspective:900px;cursor:pointer">' +
      '<div class="card-inner" style="transition:transform 0.55s">' +
        '<div class="card-front" style="background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 10px 24px rgba(0,20,36,0.22)">' +
          '<div class="card-photo-wrap">'+photoInner+'</div>' +
          '<div class="card-info">' +
            '<div class="card-front-names" style="display:flex;flex-direction:column;gap:4px">' +
              '<div class="card-front-name-block" style="display:flex;flex-direction:column;gap:4px">' +
                '<div style="font-weight:800;font-size:16px;color:'+P.dark+'">'+nameEn+'</div>'+nameJaHtml +
              '</div>' +
              '<div class="card-front-org-block">' +
                (role ? '<div class="card-front-org" style="font-weight:600;color:'+P.text+'">'+role+'</div>' : '') +
                (org ? '<div class="card-org">'+org+'</div>' : '') +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="card-front-footer" style="background:'+c.light+'"><div class="card-front-label-wrap"><div style="background:'+c.bg+';color:white;font-size:12px;font-weight:700;padding:6px 12px;border-radius:20px">'+badge+'</div></div></div>' +
          '<div class="view-details">View Details</div>' +
        '</div>' +
        '<div class="card-back" style="transform:rotateY(180deg);background:'+c.back+';border-radius:16px;padding:18px 16px 14px;color:#fff;display:flex;flex-direction:column;overflow:hidden;box-sizing:border-box">' +
          '<div style="text-align:center;padding:10px 0 6px;flex-shrink:0"><div style="font-weight:800;font-size:17px">'+nameEn+'</div>'+nameJaBackHtml+(nameHe ? '<div style="font-family:Arial;direction:rtl;font-size:13px;opacity:0.88">'+nameHe+'</div>' : '')+'</div>' +
          '<div style="height:1px;background:rgba(255,255,255,0.25);flex-shrink:0"></div>' +
          backContentHtml +
          '<div style="text-align:center;font-size:10px;opacity:0.5;padding-top:4px;flex-shrink:0">TAP TO FLIP BACK</div>' +
        '</div>' +
      '</div></div>';
  }


  function initAboutOverviewCarousels(container) {
    container.querySelectorAll('.about-overview-carousel').forEach(function (carousel) {
      if (carousel.getAttribute('data-ready') === '1') return;
      carousel.setAttribute('data-ready', '1');
      var track = carousel.querySelector('.about-overview-gallery');
      var prev = carousel.querySelector('.about-overview-prev');
      var next = carousel.querySelector('.about-overview-next');
      var dots = carousel.querySelectorAll('.about-overview-dots span');
      if (!track || !prev || !next) return;
      function slides() {
        return track.querySelectorAll('.about-overview-slide');
      }
      function currentIndex() {
        var nodes = slides();
        var edge = track.getBoundingClientRect().left;
        var best = 0;
        var bestDist = Infinity;
        for (var i = 0; i < nodes.length; i++) {
          var dist = Math.abs(nodes[i].getBoundingClientRect().left - edge);
          if (dist < bestDist) { bestDist = dist; best = i; }
        }
        return best;
      }
      function go(dir) {
        var nodes = slides();
        if (!nodes.length) return;
        var i = Math.max(0, Math.min(nodes.length - 1, currentIndex() + dir));
        var left = nodes[i].getBoundingClientRect().left - track.getBoundingClientRect().left + track.scrollLeft;
        track.scrollTo({ left: left, behavior: 'smooth' });
      }
      function paint() {
        var i = currentIndex();
        dots.forEach(function (dot, n) { dot.classList.toggle('is-active', n === i); });
      }
      prev.addEventListener('click', function (e) { e.stopPropagation(); go(-1); });
      next.addEventListener('click', function (e) { e.stopPropagation(); go(1); });
      track.addEventListener('scroll', function () { window.requestAnimationFrame(paint); }, { passive: true });
      paint();
    });
  }

  function initStaffCarousels(container) {
    container.querySelectorAll('.steering-carousel').forEach(function (carousel) {
      if (carousel.getAttribute('data-ready') === '1') return;
      carousel.setAttribute('data-ready', '1');
      var track = carousel.querySelector('.steering-carousel-track');
      var prev = carousel.querySelector('.steering-carousel-prev');
      var next = carousel.querySelector('.steering-carousel-next');
      if (!track || !prev || !next) return;
      function scrollStep(dir) {
        var card = track.querySelector('.steering-card');
        var amount = card ? card.offsetWidth + 14 : 280;
        track.scrollBy({ left: dir * amount, behavior: 'smooth' });
      }
      track.scrollLeft = 0;
      prev.addEventListener('click', function (e) { e.stopPropagation(); scrollStep(-1); });
      next.addEventListener('click', function (e) { e.stopPropagation(); scrollStep(1); });
    });
  }

  function initSteeringCarousel(container) {
    initStaffCarousels(container);
  }

  function sectorBadge(sector) {
    var c = SC[sector] || { light:"#f1f5f9", text:"#3d3a5c", border:"#cbd5e1" };
    return '<span style="background:'+c.light+';color:'+c.text+';border:1.5px solid '+c.border+';font-size:11px;font-weight:700;padding:3px 10px;border-radius:20px">'+escapeHtml(sector)+'</span>';
  }
  function renderParticipantCard(p) {
    var c = SC[p.sector] || { bg:"#334155", border:"#64748b", light:"#f1f5f9", text:"#3d3a5c" };
    var initial = p.nameEn.charAt(0);
    var nameEn = escapeHtml(p.nameEn);
    var nameJa = escapeHtml(p.nameJa || '');
    var nameHe = escapeHtml(p.nameHe || '');
    var nameJaHtml = nameJa ? '<div style="font-size:13px;color:'+(c.text||P.mid)+';opacity:0.9">'+nameJa+'</div>' : '';
    var nameJaBackHtml = nameJa ? '<div style="font-size:12px;opacity:0.82">'+nameJa+'</div>' : '';
    var org = escapeHtml(p.org);
    var orgBack = escapeHtml(p.orgBack || p.org);
    var orgLine2 = (p.orgLine2 && p.orgLine2.trim()) ? '<br/>' + escapeHtml(p.orgLine2) : '';
    var role = escapeHtml(p.role);
    var jaBack = memberJaBack(p.key);
    var orgJaBackHtml = backJaSubHtml(jaBack.orgJa);
    var roleJaBackHtml = backJaSubHtml(jaBack.roleJa);
    var email = escapeHtml(p.email || '');
    var photoHtml = '<div class="participant-photo-inner">' + participantPictureFront(p) + '</div>';
    var backImg = participantPictureBack(p);
    return '<div class="participant-card" data-id="' + p.id + '" data-sector="' + escapeHtml(p.sector) + '" style="perspective:900px;cursor:pointer;height:460px;min-height:460px;margin:12px">' +
      '<div class="card-inner" style="position:relative;width:100%;height:100%;transform-style:preserve-3d;transition:transform 0.55s">' +
        '<div class="card-front" style="position:absolute;top:0;left:0;right:0;bottom:0;backface-visibility:hidden;background:white;border-radius:14px;border:2.5px solid '+c.border+';overflow:hidden;display:flex;flex-direction:column;height:100%;min-height:0;box-shadow:0 2px 12px rgba(0,0,0,0.08)">' +
          '<div class="card-photo-wrap">'+photoHtml+'</div>' +
          '<div class="card-front-info" style="background:'+P.pale+';color:'+(c.text||P.text)+'">' +
            '<div class="card-front-names">' +
              '<div class="card-front-name-block">' +
                '<div style="font-weight:800;font-size:16px;color:'+(c.text||P.dark)+'">'+nameEn+'</div>'+nameJaHtml +
              '</div>' +
              '<div class="card-front-org-block">' +
                '<div class="card-front-org" style="font-weight:600;color:'+(c.text||P.text)+'">'+org+orgLine2+'</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="card-front-footer" style="background:'+P.pale+'"><div class="card-front-label-wrap"><div style="background:'+c.bg+';color:white;font-size:14px;font-weight:700;padding:6px 14px;border-radius:20px">'+escapeHtml(p.sector)+'</div></div></div>' +
          '<div class="view-details" style="background:'+c.bg+'">View Details</div>' +
        '</div>' +
        '<div class="card-back" style="position:absolute;top:0;left:0;right:0;bottom:0;backface-visibility:hidden;transform:rotateY(180deg);background:linear-gradient(160deg,'+c.bg+','+c.bg+'ee);border-radius:14px;padding:18px;color:white;display:flex;flex-direction:column;gap:0;overflow:hidden">' +
          '<div class="card-back-upper" style="flex:1 1 33%;min-height:140px;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding:16px 0 20px;gap:12px"><div class="participant-back-thumb" style="width:140px;height:140px;min-width:140px;min-height:140px;border-radius:50%;overflow:hidden;border:3px solid rgba(255,255,255,0.5);flex-shrink:0;background:rgba(255,255,255,0.1);box-shadow:0 4px 12px rgba(0,0,0,0.2)">'+backImg+'</div><div style="text-align:center;display:flex;flex-direction:column;gap:6px"><div style="font-weight:800;font-size:17px">'+nameEn+'</div>'+nameJaBackHtml+(nameHe ? '<div style="font-family:Arial;direction:rtl;font-size:13px;opacity:0.88">'+nameHe+'</div>' : '')+'</div></div>' +
          '<div style="height:1px;background:rgba(255,255,255,0.25);flex-shrink:0"></div>' +
          '<div style="flex:1;min-height:0;overflow-y:auto;padding:12px 0 8px"><div style="font-size:13px"><strong>'+orgBack+orgLine2+'</strong>'+orgJaBackHtml+'</div>' +
          '<div style="margin-top:8px;font-size:13px"><strong>'+role+'</strong>'+roleJaBackHtml+'</div>' +
          (p.email ? '<div style="margin-top:8px"><a href="mailto:'+email+'" style="color:'+P.pale+'" onclick="event.stopPropagation()">'+email+'</a></div>' : '') + '</div>' +
          '<div style="text-align:center;font-size:10px;opacity:0.5;flex-shrink:0;padding-top:4px">TAP TO FLIP BACK</div>' +
        '</div>' +
      '</div></div>';
  }

  function sectorCaptionHtml(label, mobile) {
    var full = escapeHtml(label);
    if (mobile && mobile.length > 1) {
      return '<span class="nav-caption">' +
        '<span class="nav-caption-desktop">'+full+'</span>' +
        '<span class="nav-caption-mobile" aria-hidden="true">' +
          mobile.map(function (line) { return '<span>'+escapeHtml(line)+'</span>'; }).join('') +
        '</span></span>';
    }
    return '<span class="nav-caption">'+full+'</span>';
  }

  function renderParticipantsPage(container, activeSector, search, setActiveSector, setSearch) {
    var cnt = counts();
    var filtered = filterParticipants(activeSector, search);

    var extraStations = [
      { key: 'program-team', label: 'Program Team', mobile: ['Program','Team'], letter: 'N', line: '#00ADA9', n: PROGRAM_TEAM.length },
      { key: 'steering', label: 'Steering Committee', mobile: ['Steering','Committee'], letter: 'H', line: '#8F76D6', n: STEERING_COMMITTEE.length }
    ];
    var statsHtml = SECTORS.map(function(s){
      var n = cnt[s.key] || 0;
      var id = n < 10 ? ('0' + n) : String(n);
      var isActive = activeSector === s.key;
      return '<button type="button" data-sector="'+s.key+'" class="sector-btn'+(isActive ? ' active' : '')+'" style="--station:'+s.line+'">' +
        '<span class="nav-mark" aria-hidden="true"><span class="nav-mark-line">'+s.letter+'</span><span class="nav-mark-id">'+id+'</span></span>' +
        sectorCaptionHtml(s.label, s.mobile)+'</button>';
    }).concat(extraStations.map(function (s) {
      var id = s.n < 10 ? ('0' + s.n) : String(s.n);
      var isActive = activeSector === s.key;
      return '<button type="button" data-sector="'+s.key+'" class="sector-btn'+(isActive ? ' active' : '')+'" style="--station:'+s.line+'">' +
        '<span class="nav-mark" aria-hidden="true"><span class="nav-mark-line">'+s.letter+'</span><span class="nav-mark-id">'+id+'</span></span>' +
        sectorCaptionHtml(s.label, s.mobile)+'</button>';
    })).join('');

    var steeringMembers = STEERING_COMMITTEE.map(function (member) {
      return Object.assign({}, member, STEERING_BIOS[member.key] || {});
    }).filter(function (member) { return personMatchesQuery(member, search); });
    var steeringSectionHtml = buildStaffCarouselSection('Steering Committee', steeringMembers, 'steering-section-main');
    var programTeamMembers = PROGRAM_TEAM_ORDER.map(function (id) {
      var member = PROGRAM_TEAM.filter(function (m) { return m.id === id; })[0];
      return Object.assign({}, member, PROGRAM_BIOS[member.key] || {}, { badge: PROGRAM_TEAM_BADGE });
    }).filter(function (member) { return personMatchesQuery(member, search); });
    var programTeamSectionHtml = buildStaffCarouselSection('Program Team', programTeamMembers, 'program-team-section');
    var hasSearch = !!(search || '').trim();

    var searchRow = container.querySelector('.search-row');
    var cardsContainer = container.querySelector('#cards-container');
    var isEmpty = container.querySelector('.participants-empty');

    if (!searchRow) {
      container.innerHTML = '<div style="min-height:100vh;background:'+P.pale+'">' +
        '<div class="participants-header-wrap">' +
          '<div class="participants-header-inner">' +
            '<div class="title-tools">' +
              pageRefreshButtonHtml() +
              '<div class="participants-header-copy"><h1>Delegates</h1></div>' +
              pageRefreshBalanceHtml() +
            '</div>' +
            '<div class="search-row" dir="ltr">' +
              '<div class="search-field">' +
                '<input type="text" id="search-input" dir="ltr" autocomplete="off" placeholder="Search by name, org, role" />' +
                '<button type="button" class="search-clear" id="search-clear" aria-label="Clear search" hidden>&times;</button>' +
              '</div>' +
            '</div>' +
            '<div class="stats-bar-wrap" id="stats-bar">'+statsHtml+'</div>' +
          '</div>' +
        '</div>' +
        '<div class="participants-content">' +
          steeringSectionHtml +
          programTeamSectionHtml +
          '<section class="all-participants-section" id="participants-all">' +
          '<h2 class="all-participants-title" style="margin:0 0 16px;font-size:22px;font-weight:800;color:'+P.dark+'">All Delegates</h2>' +
          '<div class="cards-grid" style="margin-top:4px;padding:4px 0" id="cards-container">' +
            filtered.map(renderParticipantCard).join('') +
          '</div></section>' +
          '<div class="participants-empty" style="display:none;text-align:center;padding:60px;color:'+P.soft+'"><div style="font-size:44px;margin-bottom:12px">🔍</div><div style="font-size:17px;font-weight:700">No participants found</div></div>' +
        '</div></div>';

      container.querySelectorAll('#stats-bar [data-sector]').forEach(function(btn){
        btn.onclick = function () { setActiveSector(btn.getAttribute('data-sector')); };
      });
      initSteeringCarousel(container);
      bindCardBioFlips(container);
      bindStaffCardFlips(container);
      bindParticipantCardFlips(container);
    } else {
      var statsEl = container.querySelector('#stats-bar');
      if (statsEl) statsEl.outerHTML = '<div class="stats-bar-wrap" id="stats-bar">'+statsHtml+'</div>';
      var steeringEl = container.querySelector('#steering-section-main');
      var programEl = container.querySelector('#program-team-section');
      if (steeringEl) steeringEl.outerHTML = steeringSectionHtml;
      if (programEl) programEl.outerHTML = programTeamSectionHtml;
      cardsContainer = container.querySelector('#cards-container');
      if (cardsContainer) cardsContainer.innerHTML = filtered.map(renderParticipantCard).join('');
      isEmpty = container.querySelector('.participants-empty');
      var allSection = container.querySelector('#participants-all');
      if (allSection) allSection.hidden = hasSearch && filtered.length === 0;
      if (isEmpty) isEmpty.style.display = filtered.length === 0 && steeringMembers.length === 0 && programTeamMembers.length === 0 ? 'block' : 'none';
    }

    container.querySelectorAll('#stats-bar [data-sector]').forEach(function(btn){
      btn.onclick = function () { setActiveSector(btn.getAttribute('data-sector')); };
    });

    placeParticipantsSearch(container);
    bindSearchInput(container, search, setSearch);

    bindStaffCardFlips(container);
    bindParticipantCardFlips(container);
    initSteeringCarousel(container);
    bindCardBioFlips(container);
    requestAnimationFrame(function () {
      requestAnimationFrame(syncParticipantsLineAnchor);
    });
  }

  var state = { page: 'home', activeSector: 'all', search: '', programLang: 'en', usefulLang: 'en' };
  var searchScrollTimer = null;

  function isMobileViewport() {
    return window.matchMedia('(max-width: 900px)').matches;
  }

  function stickyHeaderOffset(pageId) {
    var nav = document.querySelector('nav.metro-nav');
    var header = document.querySelector('#' + pageId + ' .participants-header-wrap');
    var offset = nav ? nav.getBoundingClientRect().height : 76;
    if (header) offset += header.getBoundingClientRect().height;
    return offset + 28;
  }

  function participantsScrollOffset() {
    return stickyHeaderOffset('participants-page');
  }

  function scrollToParticipantsTarget(el) {
    if (!el) return;
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        var y = el.getBoundingClientRect().top + window.pageYOffset - participantsScrollOffset();
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      });
    });
  }

  function placeParticipantsSearch(container) {
    var page = container || document.getElementById('participants-page');
    if (!page) return;
    var row = page.querySelector('.search-row');
    var inner = page.querySelector('.participants-header-inner');
    var content = page.querySelector('.participants-content');
    var stats = page.querySelector('#stats-bar');
    if (!row || !inner || !content) return;
    if (isMobileViewport()) {
      if (row.parentNode !== content) content.insertBefore(row, content.firstChild);
      return;
    }
    if (row.parentNode === inner && (!stats || row.nextElementSibling === stats)) return;
    if (stats) inner.insertBefore(row, stats);
    else inner.appendChild(row);
  }

  function bindSearchInput(container, search, setSearch) {
    var input = container.querySelector('#search-input');
    var clearBtn = container.querySelector('#search-clear');
    if (!input) return;
    if (document.activeElement !== input && input.value !== search) input.value = search;
    if (clearBtn) clearBtn.hidden = !input.value;
    input.disabled = false;
    input.readOnly = false;
    if (input.getAttribute('data-bound') === '1') return;
    input.setAttribute('data-bound', '1');
    function syncFromInput() {
      if (clearBtn) clearBtn.hidden = !input.value;
      setSearch(input.value);
    }
    input.addEventListener('input', syncFromInput);
    input.addEventListener('keyup', syncFromInput);
    input.addEventListener('change', syncFromInput);
    if (clearBtn) {
      clearBtn.addEventListener('click', function (event) {
        event.preventDefault();
        input.value = '';
        clearBtn.hidden = true;
        setSearch('');
        input.focus();
      });
    }
  }

  function scrollToParticipantCard(card) {
    scrollToParticipantsTarget(card);
  }

  function scrollParticipantsAfterSearch(search) {
    if (searchScrollTimer) {
      clearTimeout(searchScrollTimer);
      searchScrollTimer = null;
    }
    if (state.page !== 'participants') return;
    var q = (search || '').trim();
    if (!q) return;

    searchScrollTimer = setTimeout(function () {
      searchScrollTimer = null;
      var page = document.getElementById('participants-page');
      if (!page) return;
      page.querySelectorAll('.steering-carousel-track').forEach(function (track) {
        var section = track.closest('section');
        if (section && section.hidden) return;
        track.scrollLeft = 0;
      });
      var input = document.getElementById('search-input');
      if (input && document.activeElement === input) return;
      var card = page.querySelector('#steering-section-main:not([hidden]) .steering-card, #program-team-section:not([hidden]) .steering-card, #cards-container .participant-card');
      scrollToParticipantCard(card);
    }, 300);
  }

  function scrollParticipantsAfterSector(sector) {
    if (state.page !== 'participants') return;
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        var page = document.getElementById('participants-page');
        if (!page) return;
        if (sector === 'steering') {
          scrollToParticipantsTarget(page.querySelector('#steering-section-main'));
          return;
        }
        if (sector === 'program-team') {
          scrollToParticipantsTarget(page.querySelector('#program-team-section'));
          return;
        }
        if (sector === 'all') {
          scrollToParticipantsTarget(page.querySelector('#participants-all') || page.querySelector('.all-participants-section'));
          return;
        }
        var cards = page.querySelectorAll('#cards-container .participant-card');
        var card = null;
        for (var i = 0; i < cards.length; i++) {
          if (cards[i].getAttribute('data-sector') === sector) {
            card = cards[i];
            break;
          }
        }
        if (!card) return;
        scrollToParticipantCard(card);
      });
    });
  }

  function scrollToTop() {
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }

  function updateSiteNavHeight() {
    var nav = document.querySelector('nav');
    if (!nav) return;
    var apply = function () {
      var cs = window.getComputedStyle(nav);
      var extra = (parseFloat(cs.marginTop) || 0) + (parseFloat(cs.marginBottom) || 0);
      document.documentElement.style.setProperty('--site-nav-height', (nav.offsetHeight + extra) + 'px');
    };
    apply();
    requestAnimationFrame(apply);
  }

  function ensureProgramFrame(page) {
    var frameId = page === 'useful' ? '#useful-page .program-frame' : '#program-page .program-frame';
    var frame = document.querySelector(frameId);
    if (!frame) return;
    var src = frame.getAttribute('data-src');
    if (src && window.matchMedia('(max-width: 900px)').matches && src.indexOf('mobile=') === -1) {
      src += (src.indexOf('?') >= 0 ? '&' : '?') + 'mobile=1';
    }
    // The model asks for location from inside this frame. The phone's Allow
    // setting applies to the site, but the frame still needs this permission
    // or the browser blocks the pin even after the person approves.
    var allow = frame.getAttribute('allow') || '';
    if (allow.indexOf('geolocation') === -1) {
      frame.setAttribute('allow', allow ? allow + '; geolocation' : 'geolocation');
    }
    if (src && frame.getAttribute('src') !== src) frame.setAttribute('src', src);
    if (frame.getAttribute('data-line-bound') !== '1') {
      frame.setAttribute('data-line-bound', '1');
      frame.addEventListener('load', function () {
        syncProgramLineAnchor();
        requestAnimationFrame(syncProgramLineAnchor);
        setTimeout(syncProgramLineAnchor, 80);
        try {
          var isUsefulFrame = !!frame.closest('#useful-page');
          var frameLang = isUsefulFrame ? (state.usefulLang || 'en') : (state.programLang || 'en');
          frame.contentWindow.postMessage({ type: 'forumetro:set-lang', lang: frameLang }, '*');
        } catch (e) {}
      });
    }
    if (page === 'program' || page === 'useful') {
      requestAnimationFrame(function () {
        requestAnimationFrame(syncProgramLineAnchor);
      });
    }
  }

  function stationCenterX(btn) {
    var mark = btn && (btn.querySelector('.nav-ring') || btn.querySelector('.nav-mark'));
    var el = mark || btn;
    if (!el) return 0;
    var rect = el.getBoundingClientRect();
    return rect.left + rect.width / 2;
  }

  function clearBranchAnchor(bar) {
    if (!bar) return;
    bar.classList.remove('branch-anchored', 'line-anchored-reverse');
    ['width', 'max-width', 'justify-content', 'flex-direction', 'margin-left', 'gap', 'flex', 'padding'].forEach(function (prop) {
      bar.style.removeProperty(prop);
    });
    bar.querySelectorAll('.sector-btn').forEach(function (btn) {
      btn.style.removeProperty('flex');
      btn.style.removeProperty('width');
      btn.style.removeProperty('max-width');
    });
  }

  function branchAnchorButton(bar, page) {
    if (!bar) return null;
    if (page === 'program') return bar.querySelector('[data-section="overview"]');
    if (page === 'useful') return bar.querySelector('[data-page="prep"]');
    if (page === 'participants') return bar.querySelector('[data-sector="all"]');
    return bar.querySelector('.sector-btn');
  }

  function visibleBranchButtons(bar) {
    return Array.prototype.filter.call(bar.querySelectorAll('.sector-btn'), function (btn) {
      return window.getComputedStyle(btn).display !== 'none';
    });
  }

  // Slide the station row so its first circle sits under the main-menu circle,
  // the same way the wide layout does. If the row would fall off the screen,
  // it grows the other way.
  function alignMobileBranch(bar, anchor, targetX, forceReverse) {
    var buttons = visibleBranchButtons(bar);
    var count = Math.max(1, buttons.length);
    var edge = 8;
    var vw = document.documentElement.clientWidth;
    var roomRight = Math.max(40, vw - targetX - edge);
    var roomLeft = Math.max(40, targetX - edge);
    var reverse = !!forceReverse;
    if (!reverse) {
      var trial = count * 48 + Math.max(0, count - 1) * 2;
      if (trial - 24 > roomRight && roomLeft >= roomRight) reverse = true;
    }
    var room = reverse ? roomLeft : roomRight;
    var gap = 4;
    var minBtn = 42;
    var needed = count * minBtn + Math.max(0, count - 1) * 2;
    if (needed - minBtn / 2 > room + 1) {
      clearBranchAnchor(bar);
      return false;
    }
    var btnW = (room - Math.max(0, count - 1) * gap) / (count - 0.5);
    if (btnW > 56) {
      btnW = 56;
      gap = Math.min(16, (room - count * btnW) / Math.max(1, count - 1));
      if (gap < 2) gap = 2;
    }
    btnW = Math.max(minBtn, Math.min(56, btnW));
    bar.classList.add('branch-anchored');
    bar.classList.toggle('line-anchored-reverse', reverse);
    bar.style.setProperty('--branch-btn', btnW + 'px');
    bar.style.setProperty('width', 'max-content', 'important');
    bar.style.setProperty('max-width', 'none', 'important');
    bar.style.setProperty('flex', '0 0 auto', 'important');
    bar.style.setProperty('justify-content', 'flex-start', 'important');
    bar.style.setProperty('flex-direction', reverse ? 'row-reverse' : 'row', 'important');
    bar.style.setProperty('gap', gap + 'px', 'important');
    bar.style.setProperty('padding', '0', 'important');
    bar.style.setProperty('margin-left', '0px', 'important');
    buttons.forEach(function (btn) {
      btn.style.setProperty('flex', '0 0 ' + btnW + 'px', 'important');
      btn.style.setProperty('width', btnW + 'px', 'important');
      btn.style.setProperty('max-width', btnW + 'px', 'important');
    });
    void bar.offsetWidth;
    var shift = targetX - stationCenterX(anchor);
    bar.style.setProperty('margin-left', shift + 'px', 'important');
    void bar.offsetWidth;
    var remain = targetX - stationCenterX(anchor);
    if (Math.abs(remain) > 0.5) {
      bar.style.setProperty('margin-left', (shift + remain) + 'px', 'important');
    }
    return true;
  }

  function syncMobileBranchLine() {
    if (!window.matchMedia('(max-width: 900px)').matches) {
      document.querySelectorAll('.stats-bar-wrap.branch-anchored').forEach(clearBranchAnchor);
      return false;
    }
    var join = document.querySelector('.metro-branch-connect');
    if (join) join.hidden = true;
    var page = state.page;
    var root = page === 'metro' ? 'metro-page' : page + '-page';
    var header = null;
    var bar = null;
    if (page === 'participants') {
      header = document.querySelector('#participants-page .participants-header-wrap');
      bar = document.querySelector('#participants-page #stats-bar');
    } else if (page === 'about' || page === 'metro') {
      header = document.querySelector('#' + root + ' .participants-header-wrap');
      bar = document.querySelector('#' + root + ' #about-stops-bar');
    } else if (page === 'program') {
      header = document.querySelector('#program-page .program-embed-title');
      bar = document.querySelector('#program-page .program-section-bar');
    } else if (page === 'useful') {
      header = document.querySelector('#useful-page .program-embed-title');
      bar = document.querySelector('#useful-page .useful-section-bar');
    }
    if (!header || !bar) return true;
    var navBtn = document.querySelector('nav .nav-btn.active');
    var anchor = branchAnchorButton(bar, page);
    var mark = anchor && anchor.querySelector('.nav-mark');
    if (!navBtn || !anchor || !mark) return true;
    var hebrew = (page === 'program' && document.body.classList.contains('program-lang-he'))
      || (page === 'useful' && document.body.classList.contains('useful-lang-he'));
    var dropX = stationCenterX(navBtn);
    var placed = alignMobileBranch(bar, anchor, dropX, hebrew);
    var headerRect = header.getBoundingClientRect();
    var ring = navBtn.querySelector('.nav-ring');
    var ringRect = ring ? ring.getBoundingClientRect() : navBtn.getBoundingClientRect();
    var markRect = mark.getBoundingClientRect();
    if (!placed) {
      var barRect = bar.getBoundingClientRect();
      markRect = {
        top: barRect.top + 20,
        height: 0,
        left: dropX,
        width: 0
      };
    }
    var color = window.getComputedStyle(navBtn).getPropertyValue('--station').trim() || '#009BBF';
    var reachUp = Math.max(0, headerRect.top - (ringRect.bottom - 2));
    header.style.setProperty('--join-color', color);
    header.style.setProperty('--part-line-x', (dropX - headerRect.left) + 'px');
    header.style.setProperty('--part-line-y', (markRect.top + markRect.height / 2 - headerRect.top) + 'px');
    header.style.setProperty('--part-line-up', reachUp + 'px');
    bar.style.setProperty('--run-width', '0px');
    return true;
  }

  function syncParticipantsLineAnchor() {
    if (syncMobileBranchLine()) return;
    if (state.page !== 'participants') return;
    var header = document.querySelector('#participants-page .participants-header-wrap');
    var stats = document.querySelector('#participants-page #stats-bar');
    var allMark = stats && stats.querySelector('.sector-btn[data-sector="all"] .nav-mark');
    var btn = document.querySelector('nav .nav-btn[data-page="participants"]');
    if (!header) return;
    if (stats) {
      stats.style.transform = '';
      stats.style.marginLeft = '';
    }
    if (window.matchMedia('(max-width: 900px)').matches || !stats || !allMark || !btn) {
      header.style.setProperty('--part-line-width', '0px');
      return;
    }
    var targetX = stationCenterX(btn);
    var shift = 0;
    var i;
    for (i = 0; i < 3; i++) {
      stats.style.marginLeft = shift ? shift + 'px' : '';
      var markCenter = allMark.getBoundingClientRect().left + allMark.offsetWidth / 2;
      var remaining = targetX - markCenter;
      if (Math.abs(remaining) < 1) break;
      shift = Math.max(0, shift + remaining);
    }
    var headerRect = header.getBoundingClientRect();
    var startX = targetX - headerRect.left;
    var endX = allMark.getBoundingClientRect().left + allMark.offsetWidth / 2 - headerRect.left;
    var lineY = allMark.getBoundingClientRect().top + allMark.offsetHeight / 2 - headerRect.top;
    header.style.setProperty('--part-line-x', startX + 'px');
    header.style.setProperty('--part-line-y', lineY + 'px');
    header.style.setProperty('--part-line-width', Math.max(0, endX - startX) + 'px');
  }

  function paintBranchJoin(opts) {
    var join = document.querySelector('.metro-branch-connect');
    var siteNav = document.querySelector('nav.metro-nav');
    if (!join || !siteNav) return;
    if (window.matchMedia('(max-width: 900px)').matches) {
      join.hidden = true;
      return;
    }
    var dropX = opts.dropX;
    var lineY = opts.lineY;
    var runToX = opts.runToX;
    var clipBottom = opts.clipBottom != null ? opts.clipBottom : lineY;
    var dropTop = siteNav.getBoundingClientRect().bottom - 4;
    var dropH = Math.max(0, Math.min(lineY, clipBottom) - dropTop);
    var runLeft = 0;
    var runW = 0;
    if (opts.allowRun !== false && typeof runToX === 'number' && Math.abs(dropX - runToX) > 6) {
      runLeft = Math.min(dropX, runToX);
      runW = Math.abs(dropX - runToX);
    }
    join.hidden = false;
    join.style.setProperty('--join-color', opts.color);
    join.style.setProperty('--drop-x', dropX + 'px');
    join.style.setProperty('--drop-top', dropTop + 'px');
    join.style.setProperty('--drop-h', dropH + 'px');
    join.style.setProperty('--run-left', runLeft + 'px');
    join.style.setProperty('--run-top', lineY + 'px');
    join.style.setProperty('--run-w', Math.max(0, runW) + 'px');
    join.style.setProperty('--clip-bottom', Math.max(0, clipBottom + 2) + 'px');
  }

  function syncAboutLineAnchor() {
    if (syncMobileBranchLine()) return;
    if (state.page !== 'about' && state.page !== 'metro') return;
    var rootId = state.page === 'metro' ? 'metro-page' : 'about-page';
    var join = document.querySelector('.metro-branch-connect');
    if (join) join.hidden = true;
    document.body.classList.remove('about-scrolled');
    var header = document.querySelector('#' + rootId + ' .participants-header-wrap');
    var stats = document.querySelector('#' + rootId + ' #about-stops-bar');
    var firstMark = stats && stats.querySelector('.sector-btn .nav-mark');
    var btn = document.querySelector('nav .nav-btn[data-page="about"]');
    if (!header) return;
    if (stats) stats.style.transform = '';
    if (window.matchMedia('(max-width: 900px)').matches || !stats || !firstMark || !btn) {
      header.style.setProperty('--part-line-width', '0px');
      return;
    }
    var targetX = stationCenterX(btn);
    var currentX = firstMark.getBoundingClientRect().left + firstMark.offsetWidth / 2;
    var dx = targetX - currentX;
    stats.style.transform = dx ? 'translateX(' + dx + 'px)' : '';
    var headerRect = header.getBoundingClientRect();
    var startX = targetX - headerRect.left;
    var endX = firstMark.getBoundingClientRect().left + firstMark.offsetWidth / 2 - headerRect.left;
    var lineY = firstMark.getBoundingClientRect().top + firstMark.offsetHeight / 2 - headerRect.top;
    header.style.setProperty('--part-line-x', startX + 'px');
    header.style.setProperty('--part-line-y', lineY + 'px');
    header.style.setProperty('--part-line-width', Math.max(0, endX - startX) + 'px');
  }

  function layoutProgramBranch(frame, btn, useful) {
    var win = frame.contentWindow;
    var frameRect = frame.getBoundingClientRect();
    var payload = {
      type: 'forumetro:line-anchor',
      x: stationCenterX(btn) - frameRect.left,
      anchor: useful ? 'useful' : 'day'
    };
    if (!win) return;
    try { win.postMessage(payload, '*'); } catch (e) {}
    try {
      if (typeof win.applyForumetroLineAnchor === 'function') win.applyForumetroLineAnchor(payload);
    } catch (e) {}
  }

  function onProgramJoinMessage(event) {
    if (!event || !event.data || event.data.type !== 'forumetro:line-join') return;
    if (state.page !== 'program' && state.page !== 'useful') return;
    var useful = event.data.anchor === 'useful' || state.page === 'useful';
    var frame = document.querySelector((useful ? '#useful-page' : '#program-page') + ' .program-frame');
    if (!frame) return;
    var frameRect = frame.getBoundingClientRect();
    var dayX = event.data.x;
    var lineY = event.data.y;
    if (!(dayX >= frameRect.left - 2 && dayX <= frameRect.right + 2 && lineY >= frameRect.top - 2 && lineY <= frameRect.bottom + 2)) {
      dayX += frameRect.left;
      lineY += frameRect.top;
    }
    paintBranchJoin({
      color: useful ? '#8F76D6' : '#009BBF',
      dropX: stationCenterX(document.querySelector('nav .nav-btn[data-page="' + (useful ? 'useful' : 'program') + '"]')),
      lineY: frameRect.top,
      clipBottom: frameRect.top,
      allowRun: false
    });
  }

  function syncProgramLineAnchor() {
    if (syncMobileBranchLine()) return;
    if (state.page !== 'program' && state.page !== 'useful') return;
    var isUseful = state.page === 'useful';
    var btn = document.querySelector('nav .nav-btn[data-page="' + (isUseful ? 'useful' : 'program') + '"]');
    var frame = document.querySelector((isUseful ? '#useful-page' : '#program-page') + ' .program-frame');
    if (!btn || !frame) return;
    layoutProgramBranch(frame, btn, isUseful);
    requestAnimationFrame(function () {
      layoutProgramBranch(frame, btn, isUseful);
    });
  }

  function isLocalFile() {
    return window.location.protocol === 'file:';
  }

  function siteRootPath() {
    var path = window.location.pathname;
    path = path.replace(/\/metro\/index\.html$/, '/');
    path = path.replace(/\/metro\/?$/, '/');
    path = path.replace(/\/index\.html$/, '/');
    if (path.charAt(path.length - 1) !== '/') path += '/';
    return path;
  }

  function onMetroSharePath() {
    return /\/metro\/?$/.test(window.location.pathname) || /\/metro\/index\.html$/.test(window.location.pathname);
  }

  function syncPageUrl(page, replace) {
    if (onMetroSharePath()) {
      if (page !== 'metro') return;
      var clean = siteRootPath() + 'metro/';
      var here = window.location.pathname.replace(/\/index\.html$/, '/');
      if (here.charAt(here.length - 1) !== '/') here += '/';
      if (here === clean && !window.location.search && !window.location.hash) return;
      history.replaceState({ page: 'metro' }, '', clean);
      return;
    }
    var url = new URL(window.location.href);
    if (page === 'home') url.searchParams.delete('page');
    else url.searchParams.set('page', page);
    var next = url.pathname + url.search + url.hash;
    var current = window.location.pathname + window.location.search + window.location.hash;
    if (next === current) return;
    if (replace) history.replaceState({ page: page }, '', next);
    else history.pushState({ page: page }, '', next);
  }

  function setPage(page, options) {
    options = options || {};
    var known = { home: 1, about: 1, metro: 1, participants: 1, team: 1, program: 1, useful: 1 };
    if (!known[page]) page = 'home';
    if (page === 'metro' && !onMetroSharePath() && !isLocalFile()) {
      window.location.href = siteRootPath() + 'metro/';
      return;
    }
    if (page !== 'metro' && onMetroSharePath()) {
      var root = siteRootPath();
      window.location.href = page === 'home' ? root : root + '?page=' + page;
      return;
    }
    document.body.classList.remove('model-fullscreen');
    var openFrame = document.querySelector('#program-page .program-frame');
    if (openFrame) openFrame.classList.remove('is-model-fullscreen');
    var previousPage = state.page;
    var pageChanged = state.page !== page;
    state.page = page;
    document.querySelectorAll('.nav-btn').forEach(function(b){
      var btnPage = b.getAttribute('data-page');
      var isCurrent = btnPage === page || (page === 'metro' && btnPage === 'about');
      b.classList.toggle('active', isCurrent);
      if (isCurrent) b.setAttribute('aria-current', 'page');
      else b.removeAttribute('aria-current');
      if (isCurrent) {
        try { b.scrollIntoView({ inline: 'nearest', block: 'nearest', behavior: 'smooth' }); } catch (e) {}
      }
    });
    document.getElementById('home-page').classList.toggle('active', page==='home');
    document.getElementById('about-page').classList.toggle('active', page==='about');
    document.getElementById('metro-page').classList.toggle('active', page==='metro');
    document.getElementById('participants-page').classList.toggle('active', page==='participants');
    document.getElementById('team-page').classList.toggle('active', page==='team');
    document.getElementById('program-page').classList.toggle('active', page==='program');
    document.getElementById('useful-page').classList.toggle('active', page==='useful');
    document.body.classList.toggle('program-view', page==='program' || page==='useful');
    document.body.classList.toggle('program-page', page==='program');
    document.body.classList.toggle('useful-page', page==='useful');
    document.body.classList.toggle('home-page', page==='home');
    document.body.classList.toggle('about-page', page==='about' || page==='metro');
    document.body.classList.toggle('metro-page', page==='metro');
    document.body.classList.toggle('participants-page', page==='participants');
    document.body.classList.toggle('about-scrolled', false);
    updateSiteNavHeight();
    if (page !== 'program' && page !== 'useful') {
      var joinIdle = document.querySelector('.metro-branch-connect');
      if (joinIdle) joinIdle.hidden = true;
    }
    if (page === 'home') renderHomePage(document.getElementById('home-page'), setPage);
    else if (page === 'about') {
      renderAboutPage(document.getElementById('about-page'), setPage);
      requestAnimationFrame(function () {
        requestAnimationFrame(syncAboutLineAnchor);
      });
    }
    else if (page === 'metro') {
      renderMetroPage(document.getElementById('metro-page'));
      requestAnimationFrame(function () {
        requestAnimationFrame(syncAboutLineAnchor);
      });
    }
    else if (page === 'participants') {
      renderParticipantsPage(document.getElementById('participants-page'), state.activeSector, state.search, setActiveSector, setSearch);
      requestAnimationFrame(function () {
        requestAnimationFrame(syncParticipantsLineAnchor);
      });
    }
    else if (page === 'team') renderMeetTheTeamPage(document.getElementById('team-page'), setPage);
    else if (page === 'program' || page === 'useful') {
      ensureProgramFrame(page);
      if (page === 'program') {
        document.querySelectorAll('.program-section-bar [data-section]').forEach(function (item) {
          item.classList.toggle('active', item.getAttribute('data-section') === 'overview');
        });
        if (pageChanged) {
          var programFrame = document.querySelector('#program-page .program-frame');
          if (programFrame && programFrame.contentWindow) {
            programFrame.contentWindow.postMessage({ type: 'forumetro:reset-day' }, '*');
          }
        }
      }
      if (page === 'useful') {
        document.querySelectorAll('.useful-section-bar [data-page]').forEach(function (item) {
          item.classList.toggle('active', item.getAttribute('data-page') === 'prep');
        });
      }
    }
    if (pageChanged && previousPage === 'program' && page !== 'program') {
      var liveFrame = document.querySelector('#program-page .program-frame');
      if (liveFrame && liveFrame.contentWindow) {
        liveFrame.contentWindow.postMessage({ type: 'forumetro:live-leave' }, window.location.origin);
      }
    }
    if (pageChanged) {
      scrollToTop();
      requestAnimationFrame(scrollToTop);
    }
    if (!options.skipUrl) syncPageUrl(page, !!options.replaceUrl);
    syncRefreshLabels();
  }

  function setActiveSector(s) {
    state.activeSector = s;
    renderParticipantsPage(document.getElementById('participants-page'), state.activeSector, state.search, setActiveSector, setSearch);
    scrollParticipantsAfterSector(s);
  }

  function setSearch(s) {
    if (state.search === s) return;
    state.search = s;
    renderParticipantsPage(document.getElementById('participants-page'), state.activeSector, state.search, setActiveSector, setSearch);
    scrollParticipantsAfterSearch(s);
  }

  document.querySelectorAll('.nav-btn').forEach(function(btn){
    btn.onclick = function () {
      btn.blur();
      setPage(btn.getAttribute('data-page'));
    };
  });

  function textForPageLang(el, lang) {
    if (lang === 'ja') return el.getAttribute('data-ja') || el.getAttribute('data-en');
    if (lang === 'he') {
      if (el.classList.contains('nav-caption') && el.closest('.program-section-bar, .useful-section-bar')) {
        return el.getAttribute('data-en');
      }
      return el.getAttribute('data-he') || el.getAttribute('data-en');
    }
    return el.getAttribute('data-en');
  }

  function paintPageLang(root, lang) {
    if (!root) return;
    root.querySelectorAll('[data-en]').forEach(function (el) {
      var text = textForPageLang(el, lang);
      if (text) el.textContent = text;
    });
  }

  function paintLangButton(btn, lang, target) {
    if (!btn) return;
    var active = lang === target;
    var label = btn.querySelector('.about-lang-btn-label');
    if (label) label.textContent = active ? 'English' : (target === 'he' ? 'עברית' : '日本語');
    btn.classList.toggle('is-flipped', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    btn.setAttribute('aria-label', active ? 'Show English' : (target === 'he' ? 'Show Hebrew' : 'Show Japanese'));
  }

  function applyProgramLangChrome(lang) {
    state.programLang = lang === 'he' ? 'he' : 'en';
    document.body.classList.toggle('program-lang-he', state.programLang === 'he');
    paintPageLang(document.getElementById('program-page'), state.programLang);
    paintLangButton(document.getElementById('program-lang-he-btn'), state.programLang, 'he');
    syncRefreshLabels();
  }

  function applyUsefulLangChrome(lang) {
    state.usefulLang = lang === 'he' ? 'he' : 'en';
    document.body.classList.toggle('useful-lang-he', state.usefulLang === 'he');
    paintPageLang(document.getElementById('useful-page'), state.usefulLang);
    paintLangButton(document.getElementById('useful-lang-he-btn'), state.usefulLang, 'he');
    syncRefreshLabels();
  }

  document.querySelector('#program-page').addEventListener('click', function (event) {
    var langBtn = event.target.closest('#program-page [data-lang]');
    if (langBtn) {
      event.preventDefault();
      var next = state.programLang === 'he' ? 'en' : 'he';
      applyProgramLangChrome(next);
      var frame = document.querySelector('#program-page .program-frame');
      if (frame && frame.contentWindow) {
        frame.contentWindow.postMessage({ type: 'forumetro:set-lang', lang: next }, '*');
      }
      syncProgramLineAnchor();
      requestAnimationFrame(function () {
        requestAnimationFrame(syncProgramLineAnchor);
      });
      return;
    }
    var btn = event.target.closest('.program-section-bar [data-section]');
    if (!btn) return;
    document.querySelectorAll('.program-section-bar [data-section]').forEach(function (item) {
      item.classList.toggle('active', item === btn);
    });
    syncMobileBranchLine();
    var frame = document.querySelector('#program-page .program-frame');
    if (frame && frame.contentWindow) {
      frame.contentWindow.postMessage({ type: 'forumetro:go-section', section: btn.getAttribute('data-section') }, '*');
    }
  });

  document.querySelector('#useful-page').addEventListener('click', function (event) {
    var langBtn = event.target.closest('#useful-page [data-lang]');
    if (langBtn) {
      event.preventDefault();
      var next = state.usefulLang === 'he' ? 'en' : 'he';
      applyUsefulLangChrome(next);
      var langFrame = document.querySelector('#useful-page .program-frame');
      if (langFrame && langFrame.contentWindow) {
        langFrame.contentWindow.postMessage({ type: 'forumetro:set-lang', lang: next }, '*');
      }
      syncProgramLineAnchor();
      requestAnimationFrame(function () {
        requestAnimationFrame(syncProgramLineAnchor);
      });
      return;
    }
    var btn = event.target.closest('.useful-section-bar [data-page]');
    if (!btn) return;
    document.querySelectorAll('.useful-section-bar [data-page]').forEach(function (item) {
      item.classList.toggle('active', item === btn);
    });
    syncMobileBranchLine();
    var frame = document.querySelector('#useful-page .program-frame');
    if (frame && frame.contentWindow) {
      frame.contentWindow.postMessage({ type: 'forumetro:go-page', page: btn.getAttribute('data-page') }, '*');
    }
  });

  document.querySelector('nav .logo').onclick = function () { setPage('home'); };
  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape' || !document.body.classList.contains('model-fullscreen')) return;
    var frame = document.querySelector('#program-page .program-frame');
    if (frame && frame.contentWindow) {
      frame.contentWindow.postMessage({ type: 'forumetro:exit-fullscreen' }, '*');
    }
  });
  window.addEventListener('message', function (event) {
    if (!event || !event.data) return;
    if (event.data.type === 'forumetro:line-join') {
      onProgramJoinMessage(event);
      return;
    }
    if (event.data.type === 'forumetro:model-station') {
      document.querySelectorAll('#program-page [data-section="model"]').forEach(function (btn) {
        btn.classList.toggle('is-unavailable', !event.data.show);
      });
      return;
    }
    if (event.data.type === 'forumetro:lang') {
      var usefulFrame = document.querySelector('#useful-page .program-frame');
      if (usefulFrame && event.source === usefulFrame.contentWindow) applyUsefulLangChrome(event.data.lang);
      else applyProgramLangChrome(event.data.lang);
      syncProgramLineAnchor();
      requestAnimationFrame(function () {
        requestAnimationFrame(syncProgramLineAnchor);
      });
      return;
    }
    if (event.data.type === 'forumetro:model-fullscreen') {
      document.body.classList.toggle('model-fullscreen', !!event.data.on);
      var modelFrame = document.querySelector('#program-page .program-frame');
      if (modelFrame) modelFrame.classList.toggle('is-model-fullscreen', !!event.data.on);
      return;
    }
    if (event.data.type === 'forumetro:section') {
      document.querySelectorAll('.program-section-bar [data-section]').forEach(function (item) {
        item.classList.toggle('active', item.getAttribute('data-section') === event.data.section);
      });
      syncMobileBranchLine();
      return;
    }
    if (event.data.type === 'forumetro:keep-top') {
      window.scrollTo(0, 0);
      return;
    }
    if (event.data.type !== 'forumetro:go-about') return;
    setPage('home');
  });
  window.addEventListener('resize', onNavLayout);
  window.addEventListener('scroll', function () {
    if (state.page === 'about' || state.page === 'metro') {
      syncAboutLineAnchor();
      syncAboutStopFromScroll();
    }
  }, { passive: true });
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', onNavLayout);
  }
  function onNavLayout() {
    updateSiteNavHeight();
    if (state.page === 'participants') placeParticipantsSearch();
    if (state.page === 'program' || state.page === 'useful') ensureProgramFrame(state.page);
    syncProgramLineAnchor();
    syncAboutLineAnchor();
    syncParticipantsLineAnchor();
    if (state.page !== 'program' && state.page !== 'useful') {
      var join = document.querySelector('.metro-branch-connect');
      if (join) join.hidden = true;
    }
  }
  updateSiteNavHeight();
  var openingPage = window.FORUMETRO_PAGE || new URLSearchParams(window.location.search).get('page') || 'home';
  if (onMetroSharePath()) openingPage = 'metro';
  if (openingPage === 'metro' && !onMetroSharePath() && !isLocalFile()) {
    window.location.replace(siteRootPath() + 'metro/');
  } else {
    setPage(openingPage, { replaceUrl: true });
  }
  window.addEventListener('popstate', function () {
    var page = (history.state && history.state.page) || new URLSearchParams(window.location.search).get('page') || 'home';
    setPage(page, { skipUrl: true });
  });

  function isStandaloneApp() {
    var isAppMode =
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true;
    return isAppMode;
  }

  function syncHomeAppMode() {
    document.documentElement.classList.toggle('is-home-app', isStandaloneApp());
  }

  function refreshLanguage() {
    if (state.page === 'metro') return 'ja';
    if (state.page === 'about') {
      var aboutBtn = document.getElementById('about-lang-btn');
      if (aboutBtn && aboutBtn.classList.contains('is-flipped')) return 'ja';
    }
    if (state.page === 'program' && state.programLang === 'he') return 'he';
    if (state.page === 'useful' && state.usefulLang === 'he') return 'he';
    return 'en';
  }

  function syncRefreshLabels() {
    var lang = refreshLanguage();
    var label = lang === 'he' ? 'רענון הדף' : lang === 'ja' ? 'ページを更新' : 'Refresh page';
    document.querySelectorAll('.page-refresh').forEach(function (btn) {
      btn.setAttribute('aria-label', label);
    });
  }

  function controlIsDirty(el) {
    if (!el || el.disabled || el.closest('.search-field')) return false;
    var type = (el.type || '').toLowerCase();
    if (type === 'button' || type === 'submit' || type === 'reset' || type === 'hidden' || type === 'file') return false;
    if (type === 'checkbox' || type === 'radio') return el.checked !== el.defaultChecked;
    return el.value !== el.defaultValue;
  }

  function rootHasUnsavedChanges(root) {
    if (!root || !root.querySelectorAll) return false;
    var controls = root.querySelectorAll('input, textarea, select');
    for (var i = 0; i < controls.length; i++) {
      if (controlIsDirty(controls[i])) return true;
    }
    return false;
  }

  function pageHasUnsavedChanges() {
    if (rootHasUnsavedChanges(document)) return true;
    var frames = document.querySelectorAll('iframe');
    for (var i = 0; i < frames.length; i++) {
      try {
        if (frames[i].contentDocument && rootHasUnsavedChanges(frames[i].contentDocument)) return true;
      } catch (err) {}
    }
    return false;
  }

  function refreshConfirmText() {
    var lang = refreshLanguage();
    if (lang === 'he') return 'לרענן את הדף? שינויים שלא נשמרו יאבדו.';
    if (lang === 'ja') return 'ページを再読み込みしますか？保存していない変更は失われます。';
    return 'Reload this page? Changes you have not saved will be lost.';
  }

  var refreshLocked = false;
  document.addEventListener('click', function (event) {
    var btn = event.target.closest('.page-refresh');
    if (!btn || refreshLocked || btn.disabled) return;
    if (pageHasUnsavedChanges() && !window.confirm(refreshConfirmText())) return;
    refreshLocked = true;
    document.querySelectorAll('.page-refresh').forEach(function (item) { item.disabled = true; });
    window.location.reload();
  });

  var standaloneMedia = window.matchMedia('(display-mode: standalone)');
  var mobileMedia = window.matchMedia('(max-width: 900px)');
  if (standaloneMedia.addEventListener) standaloneMedia.addEventListener('change', syncHomeAppMode);
  else if (standaloneMedia.addListener) standaloneMedia.addListener(syncHomeAppMode);
  if (mobileMedia.addEventListener) mobileMedia.addEventListener('change', syncHomeAppMode);
  else if (mobileMedia.addListener) mobileMedia.addListener(syncHomeAppMode);
  syncHomeAppMode();
  syncRefreshLabels();
})();
