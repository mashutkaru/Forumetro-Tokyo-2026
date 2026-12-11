/* Line profiles for the Line info page.
   Wording and figures follow LINE PROFILE.pdf (December 2026 edition).
   Peak-hour figures are for the section and direction named, in FY2025, not whole-line totals.
   Hourly capacity is the rated capacity of the trains observed in that hour; "carried" is the
   number of passengers counted in that hour, not daily ridership. "(est.)" marks figures
   calculated from representative timetables. */
window.LINE_PROFILES = [
  {
    id: "ginza",
    code: "G",
    color: "#FF9500",
    map: "line-maps/ginza.jpg",
    label: "GINZA LINE | 銀座線  (G)",
    intro: "Japan’s first subway, and the oldest in Asia. It was built in stages from 1925 to 1939 and is Tokyo’s historic central subway corridor, running through the city’s traditional commercial and cultural heart. Work on the Asakusa–Ueno section began on 27 September 1925, and the first 2.2 km opened on 30 December 1927, as Tokyo rebuilt after the 1923 Great Kantō Earthquake. The eastern company reached Shimbashi by 1934. A second company built westward from Shimbashi toward Shibuya in 1938–1939. Through-service on the complete Asakusa–Shibuya corridor began on 16 September 1939. Compact six-car trains, short station spacing and frequent service show how early subway infrastructure still supports Tokyo’s dense historic core.",
    rows: [
      ["operator", "Tokyo Metro"],
      ["built", "Built 1925–1939. First section Asakusa–Ueno, 1927. Through-service from 1939."],
      ["route", "Asakusa–Shibuya, 14.2 km"],
      ["stations", "19 stations, 18 intervals, average spacing 789 m"],
      ["track", "1,435 mm standard gauge, 600 V DC third rail"],
      ["stock", "Tokyo Metro 1000 series, 6 cars per train"],
      ["cars", "16 m per car, 96 m per train (nominal)"],
      ["speed", "65 km/h maximum. About 25.1 km/h average including stops (14.2 km in 34 min)."],
      ["peak", "26 trains per hour, on average every 2 min 18 sec"],
      ["goa", "GoA1: driver-operated with automatic protection. Automatic train operation (GoA2) is planned."],
      ["riders", "About 1,009,000 a day"],
      ["capacity", "610 passengers per train. 15,860 passengers per hour rated capacity. 24,266 carried in the peak hour (153%, FY2025)."],
      ["through", "No through-running. CS-ATC."],
      ["align", "Driver-operated. Mostly underground, with an elevated terminus at Shibuya. Average underground station depth about 9 m. Deepest point between stations about 16 m."]
    ]
  },
  {
    id: "hibiya",
    code: "H",
    color: "#B5B5AC",
    map: "line-maps/hibiya.jpg",
    ink: "#3E433E",
    label: "HIBIYA LINE | 日比谷線  (H)",
    intro: "Tokyo’s third subway opened in stages from 1961 to 1964. Through-running gave suburban commuters a one-seat ride through Ueno, Ginza and Roppongi. Construction beneath Ginza was so difficult that the two halves ran separately until August 1964, just before the Tokyo Olympics. In 2020, Toranomon Hills became the line’s first new station in 56 years. Crews built its platforms on either side of the operating railway.",
    rows: [
      ["operator", "Tokyo Metro"],
      ["built", "1959–1964. Minami-senju–Naka-okachimachi opened 28 March 1961. Full route opened 29 August 1964."],
      ["route", "Naka-meguro–Kita-senju, 20.3 km"],
      ["stations", "22 stations, 21 intervals, average spacing 967 m"],
      ["track", "1,067 mm gauge, 1,500 V DC overhead"],
      ["stock", "Tokyo Metro 13000 series and the Tobu 70000 series family, 7 cars per train"],
      ["cars", "7 cars × 20 m, about 140 m per train"],
      ["speed", "80 km/h maximum. 26.5 km/h including stops (20.3 km in 46 min)."],
      ["peak", "27 trains per hour, on average every 2 min 13 sec"],
      ["goa", "GoA1: driver-operated. Automatic train operation (GoA2) is planned."],
      ["riders", "About 1,176,000 passenger journeys a day"],
      ["capacity", "1,035 passengers per train at rated capacity. 27,945 per hour in the peak direction. 45,550 carried (163% of capacity, FY2025)."],
      ["through", "From Kita-senju onto Tobu’s Isesaki (Skytree) and Nikkō lines. Selected TH Liner trains have reserved seats."],
      ["align", "Mostly underground, with elevated sections near the ends. Mean underground station depth about 12 m (estimate; a historical survey before Toranomon Hills opened found 12.1 m)."]
    ]
  },
  {
    id: "yamanote",
    code: "JY",
    color: "#9ACD32",
    map: "line-maps/yamanote.jpg",
    ink: "#2F4A10",
    label: "YAMANOTE LINE | 山手線 (JY)",
    intro: "Tokyo’s iconic circular urban railway and a framework for its polycentric development. It opened in stages from 1885, and the loop was completed in 1925, binding historic central Tokyo to major subcenters including Shinjuku, Shibuya and Ikebukuro. Frequent all-day service, platform doors and recent additions such as Takanawa Gateway (2020) show how century-old surface infrastructure supports modern station-city redevelopment.",
    rows: [
      ["operator", "JR East"],
      ["built", "First section opened 1885. Loop completed 1925. Takanawa Gateway station added 2020."],
      ["route", "Circular service through Tokyo, Shimbashi, Shinagawa, Shibuya, Shinjuku, Ikebukuro and Ueno, 34.5 km"],
      ["stations", "30 stations, 30 intervals, average spacing about 1.15 km"],
      ["track", "1,067 mm gauge, 1,500 V DC overhead"],
      ["stock", "JR East E235-0 series, 11 cars per train"],
      ["cars", "About 20 m per car, about 220 m per train"],
      ["speed", "90 km/h maximum. About 35.1 km/h average for a 34.5 km loop in 59 min (illustrative scheduled time)."],
      ["peak", "FY2025 peak: inner loop 21 trains per hour (every 2 min 51 sec), outer loop 17 trains per hour (every 3 min 32 sec)"],
      ["goa", "GoA1: driver-operated in 2026. JR East plans GoA2 (automatic operation) around 2028, one-person operation around 2030 and GoA3 around 2035 (announced December 2026)."],
      ["riders", "Over 3 million passengers a day (historical JR East figure, 2017)"],
      ["capacity", "FY2025 peak capacity: inner loop 34,167 per hour, outer loop 27,659 per hour. Passengers carried: 46,370 and 37,350."],
      ["through", "A loop with no regular through-running. D-ATC."],
      ["align", "At grade and elevated, no subway tunnel, so station depth does not apply. Platform doors at most stations."]
    ]
  },
  {
    id: "oedo",
    code: "E",
    color: "#B6007A",
    map: "line-maps/oedo.jpg",
    label: "ŌEDO LINE | 大江戸線 (E)",
    intro: "A deep subway built in stages between 1991 and 2000 to link central Tokyo with outer neighborhoods. Its unusual route joins a loop around inner Tokyo to a radial branch toward Hikarigaoka, with Tochōmae as the junction. Compact trains driven by linear-induction motors allow smaller tunnels and steep gradients, which makes the line a useful case study in engineering beneath a mature, operating city.",
    rows: [
      ["operator", "Toei Subway (Tokyo Metropolitan Bureau of Transportation)"],
      ["built", "First section Hikarigaoka–Nerima opened 1991. Tochōmae reached 1997. Loop completed 2000."],
      ["route", "Tochōmae loop plus the Tochōmae–Hikarigaoka branch, 40.7 km"],
      ["stations", "38 stations, 38 track intervals including the loop closure, average spacing about 1.07 km"],
      ["track", "1,435 mm standard gauge, 1,500 V DC overhead, linear-induction motor propulsion"],
      ["stock", "Toei 12-000 and 12-600 series, 8 cars per train"],
      ["cars", "About 16.5 m per car, about 132 m per train (nominal)"],
      ["speed", "70 km/h maximum. Scheduled average 29.0–29.2 km/h."],
      ["peak", "20 trains per hour, on average every 3 min"],
      ["goa", "GoA2: automatic train operation with a driver on board"],
      ["riders", "888,957 average daily boardings"],
      ["capacity", "780 passengers per train at rated capacity. 15,600 passengers per hour."],
      ["through", "No through-running with other operators. ATC and ATO."],
      ["align", "Entirely underground, with relatively deep stations and small-profile tunnels designed for linear motors."]
    ]
  },
  {
    id: "toyoko",
    code: "TY",
    color: "#E60012",
    map: "line-maps/toyoko.jpg",
    label: "TŌYOKO LINE | 東横線 (TY)",
    intro: "A major privately run metropolitan corridor linking Shibuya and Yokohama through established residential and commercial centers such as Nakameguro, Jiyūgaoka and Musashi-Kosugi. Its history combines suburban railway building with integrated real estate planning. In 2013 the Shibuya terminal moved underground to connect with the Fukutoshin Line, extending through-services across Tokyo, and the former railway alignment helped create new urban spaces.",
    rows: [
      ["operator", "Tokyu Railways (Tokyu Corporation group)"],
      ["built", "Opened in stages from 1926. Shibuya–Yokohama completed 1932. Shibuya underground through-station opened 2013."],
      ["route", "Shibuya–Yokohama, 24.2 km"],
      ["stations", "21 stations, 20 intervals, average spacing 1.21 km"],
      ["track", "1,067 mm gauge, 1,500 V DC overhead"],
      ["stock", "Tokyu 5050 series and through-running partner trains. Typically 8-car locals and 10-car expresses."],
      ["cars", "About 20 m per car. About 160 m (8 cars) or 200 m (10 cars), nominal."],
      ["speed", "110 km/h maximum. Limited express Yokohama–Shibuya in 27 min, an average of 53.8 km/h (2022 timetable)."],
      ["peak", "24 trains per hour, on average every 2 min 30 sec (Yūtenji → Naka-meguro, 07:50–08:50, FY2025)"],
      ["goa", "GoA1: driver-operated with automatic protection. Partner services may differ."],
      ["riders", "1,125,951 average daily passengers (FY2025, Tokyu official line figure)"],
      ["capacity", "32,220 passengers per hour rated capacity. 39,950 carried (124%, FY2025)."],
      ["through", "At Shibuya with the Tokyo Metro Fukutoshin Line, then onward to the Tobu Tōjō and Seibu networks. At Yokohama with the Minatomirai Line."],
      ["align", "Surface, elevated and underground sections. The Shibuya underground terminal was rebuilt in 2013."]
    ]
  },
  {
    id: "odakyu",
    code: "OH",
    color: "#2B5DAA",
    map: "line-maps/odakyu.jpg?v=2",
    label: "ODAKYU ODAWARA LINE | 小田急小田原線 (OH)",
    intro: "Opened in 1927 as a private railway from central Tokyo toward the western suburbs and Odawara. It mixes local urban trains, express commuting and longer-distance Romancecar limited expresses. The decades-long grade-separation and four-track project through Setagaya removed level crossings, moved Shimokitazawa’s platforms underground and freed space for new public routes and neighborhood development.",
    rows: [
      ["operator", "Odakyu Electric Railway"],
      ["built", "Shinjuku–Odawara opened 1 April 1927. Major Setagaya grade-separation and four-track works substantially completed 2018."],
      ["route", "Shinjuku–Odawara, 82.5 km"],
      ["stations", "47 stations, 46 intervals, average spacing about 1.79 km"],
      ["track", "1,067 mm gauge, 1,500 V DC overhead"],
      ["stock", "Various Odakyu commuter trains, commonly 10 cars on busy services. Romancecar formations vary."],
      ["cars", "Commuter cars generally about 20 m. About 200 m for a 10-car train (nominal). Romancecar varies."],
      ["speed", "110 km/h maximum. Rapid Express average about 55 km/h including stops (est.; 82.5 km in 90 min, representative 2026 service)."],
      ["peak", "37 trains per hour, on average every 1 min 37 sec (Setagaya-daita → Shimokitazawa, 07:35–08:35, FY2025, four-track section)"],
      ["goa", "GoA1: driver-operated with automatic protection"],
      ["riders", "1,456,930 average daily line passengers (FY2024)"],
      ["capacity", "48,878 passengers per hour rated capacity. 73,109 carried (150%, FY2025, four-track section)."],
      ["through", "Selected services run onto the Tokyo Metro Chiyoda Line via Yoyogi-uehara, and onward onto JR Jōban local services. D-ATS-P."],
      ["align", "Surface, elevated and underground. Shimokitazawa is an underground two-level station."]
    ]
  },
  {
    id: "chiyoda",
    code: "C",
    color: "#00BB85",
    map: "line-maps/chiyoda.jpg",
    label: "CHIYODA LINE | 千代田線 (C)",
    intro: "A cross-city Tokyo Metro subway linking the western private-rail suburbs with the government, office and university districts around Omotesando, Kasumigaseki, Ōtemachi and Nishi-Nippori. Built in stages from 1969, it pioneered extensive through-running and now connects Odakyu services in the west with JR Jōban local trains in the northeast. The short Kita-ayase branch shows how a mature subway network can be extended step by step.",
    rows: [
      ["operator", "Tokyo Metro"],
      ["built", "Kita-senju–Ōtemachi opened 1969. Yoyogi-kōen 1972. Yoyogi-uehara 1978. Kita-ayase branch 1979. Ten-car through-services on the branch added 2019."],
      ["route", "Yoyogi-uehara–Ayase, with the Ayase–Kita-ayase branch. Total 24.0 km."],
      ["stations", "20 stations: the main line plus a one-station branch. Average spacing about 1.26 km over 19 intervals (rough indicator)."],
      ["track", "1,067 mm gauge, 1,500 V DC overhead"],
      ["stock", "Tokyo Metro 16000 series plus Odakyu and JR East through-running trains. Mostly 10 cars."],
      ["cars", "About 20 m per car, about 200 m per train (nominal)"],
      ["speed", "80 km/h maximum on the central subway. Published local running time Ayase–Yoyogi-uehara 39 min 30 sec. The average depends on the section measured."],
      ["peak", "29 trains per hour, on average every 2 min 04 sec (Machiya → Nishi-nippori, 07:45–08:45, FY2025)"],
      ["goa", "GoA1: driver-operated. Automatic train operation (GoA2) is planned."],
      ["riders", "About 1,175,900 passenger journeys a day (FY2024: 429.203 million a year ÷ 365)"],
      ["capacity", "44,022 passengers per hour rated capacity. 66,033 carried (150%, FY2025)."],
      ["through", "West via Yoyogi-uehara onto the Odakyu Odawara and Tama lines. Northeast via Ayase onto JR Jōban local services. ATC."],
      ["align", "Almost wholly underground within Tokyo Metro territory, with branch arrangements at Ayase and Kita-ayase."]
    ]
  },
  {
    id: "asakusa",
    code: "A",
    color: "#E85298",
    map: "line-maps/asakusa.jpg",
    label: "ASAKUSA LINE | 浅草線 (A)",
    intro: "Tokyo’s first municipally built subway and a pioneering model of through-running between a subway operator and private railways. The first 3.1 km, Asakusabashi–Oshiage, opened in December 1960 with direct services onto the Keisei network from the start. The line was extended south via Nihombashi, Higashi-Ginza and Shimbashi, reached Nishi-magome in 1968 and connected with Keikyū the same year. Today it links several railway operators and leads toward both Haneda and Narita airports. The Toei 5500 series entered service in 2018, and platform doors were completed in 2024. The corridor shows the technical and institutional coordination that cross-operator services require.",
    rows: [
      ["operator", "Toei Subway (Tokyo Metropolitan Bureau of Transportation)"],
      ["built", "Asakusabashi–Oshiage opened 4 December 1960. Nishi-magome–Oshiage completed 15 November 1968."],
      ["route", "Nishi-magome–Oshiage, 18.3 km"],
      ["stations", "20 stations, 19 intervals, average spacing about 963 m"],
      ["track", "1,435 mm standard gauge, 1,500 V DC overhead"],
      ["stock", "Toei 5500 series plus through-running partner fleets, 8 cars per train"],
      ["cars", "18 m per car, about 144 m per train (nominal, Toei 5500 series)"],
      ["speed", "70 km/h maximum. Scheduled average about 29.0–29.2 km/h including stops (Toei operating overview)."],
      ["peak", "23 trains per hour observed (Honjo-azumabashi → Asakusa, 07:30–08:30, FY2025). Minimum operating headway 2 min 30 sec."],
      ["goa", "GoA1: driver-operated with automatic protection"],
      ["riders", "About 729,000 average daily boardings in FY2024 (Toei line figure). Boardings only, not boardings plus alightings."],
      ["capacity", "1,046 passengers per train (Toei 5500 series). 22,080 passengers per hour rated capacity. 27,130 carried (123%, FY2025)."],
      ["through", "North to the Keisei, Hokusō and Shibayama networks. South to Keikyū, including Haneda Airport. C-ATS."],
      ["align", "Underground on the Toei section. Local and Airport Kaitoku services. Platform doors installed line-wide by 2024."]
    ]
  },
  {
    id: "yurikamome",
    code: "U",
    color: "#00A0E9",
    map: "line-maps/yurikamome.jpg?v=2",
    label: "YURIKAMOME LINE | ゆりかもめ (U)",
    intro: "Tokyo’s automated waterfront transit system opened in 1995 and reached Toyosu in 2006. Its elevated guideway links Shimbashi, Shiodome, Odaiba and Toyosu, crossing the Rainbow Bridge. It shows how driverless transit supports the development of new urban districts.",
    rows: [
      ["operator", "Yurikamome Inc."],
      ["built", "Opened 1995. Extended to Toyosu 2006."],
      ["route", "Shimbashi–Toyosu, 14.7 km"],
      ["stations", "16 stations, 15 intervals, average spacing 980 m"],
      ["track", "Rubber-tired automated guideway transit with side guidance, three-phase AC 600 V"],
      ["stock", "7300 and 7500 series, 6 cars per train"],
      ["speed", "31 min end to end, a calculated average of 28.5 km/h"],
      ["peak", "15–20 trains per hour each way (est.), every 3–4 min at the peak (published typical weekday rush-hour interval)"],
      ["goa", "GoA4: unattended automatic operation"],
      ["riders", "124,924 average daily users (FY2023)"],
      ["capacity", "306–338 passengers per train"],
      ["through", "None"],
      ["align", "Elevated, double-track guideway"]
    ]
  },
  {
    id: "chuo",
    code: "JC",
    color: "#FC8000",
    map: "line-maps/chuo.jpg",
    label: "CHŪŌ RAPID LINE | 中央線快速 (JC)",
    intro: "The Chūō Rapid Line connects central Tokyo with the western suburbs via Shinjuku, Nakano, Mitaka, Tachikawa and Hachiōji. Rapid and special rapid services share the main corridor, showing the role of express rail in metropolitan commuting. Paid Green Car service began in March 2025.",
    rows: [
      ["operator", "JR East"],
      ["route", "Tokyo–Takao, 53.1 km (rapid service core)"],
      ["stations", "24 stations, 23 intervals, average spacing 2.31 km"],
      ["track", "1,067 mm gauge, 1,500 V DC overhead"],
      ["stock", "E233 series. 12-car trains, including two double-deck Green Cars on principal services."],
      ["cars", "Nominal 20 m per car, about 240 m for 12 cars"],
      ["speed", "100 km/h maximum. Rapid services average about 46 km/h."],
      ["peak", "28 trains per hour at Nakano, on average every 2 min 09 sec"],
      ["goa", "GoA1: driver-operated with automatic protection"],
      ["riders", "1.92 million daily users"],
      ["capacity", "41,440 passengers per hour. 65,330 carried (158%)."],
      ["through", "Selected services continue onto the Ōme Line and beyond Takao."],
      ["align", "Mainly surface and elevated railway"]
    ]
  }
];

window.LINE_FIELD_LABELS = {
  operator: ["Operator", "運営", "מפעיל"],
  built: ["Construction & opening", "建設と開業", "בנייה ופתיחה"],
  route: ["Route & length", "経路と延長", "מסלול ואורך"],
  stations: ["Stations & spacing", "駅と駅間", "תחנות ומרווחים"],
  track: ["Track & power", "軌間と電力", "מסילה וחשמל"],
  stock: ["Rolling stock & formation", "車両と編成", "ציוד נייד והרכב"],
  cars: ["Car & train length", "車両と列車の長さ", "אורך קרון ורכבת"],
  speed: ["Speed (maximum / scheduled)", "速度（最高／表定）", "מהירות (מרבית / מתוכננת)"],
  peak: ["Peak frequency & headway", "ピーク時の本数と間隔", "תדירות ומרווח בשיא"],
  goa: ["Grade of Automation (GoA)", "自動化レベル (GoA)", "רמת אוטומציה (GoA)"],
  riders: ["Daily line ridership", "一日の利用者", "נוסעים ביום"],
  capacity: ["Train & hourly capacity", "列車と1時間あたりの輸送力", "קיבולת רכבת ושעתית"],
  through: ["Through-running & signaling", "直通と信号", "שירות רציף ואיתות"],
  align: ["Operation & alignment", "運行と線形", "הפעלה ותוואי"]
};
