import { TurnData } from "./types";

export interface ClubPreset {
  name: string;
  city: string;
  color: string;
  text: string;
  border: string;
  badge: string;
  logoUrl?: string;
  abbreviation?: string;
}

export interface Player {
  id: number;
  name: string;
  position: "Darvozabon" | "Himoyachi" | "Yarim Himoyachi" | "Hujumchi";
  rating: number;
  personality: string;
  sub: string;
  morale: number;
  status: "Active" | "Subbed";
}

export const CLUB_PRESETS: ClubPreset[] = [
  { name: "FC Paxtakor", city: "Toshkent", color: "from-yellow-400 to-yellow-600", text: "text-yellow-400", border: "border-yellow-400", badge: "🏆", logoUrl: "https://upload.wikimedia.org/wikipedia/en/0/00/Pakhtakor_FC_logo.png", abbreviation: "PAK" },
  { name: "FC Nasaf", city: "Qarshi", color: "from-blue-500 to-blue-700", text: "text-blue-400", border: "border-blue-400", badge: "🔵", logoUrl: "https://upload.wikimedia.org/wikipedia/en/e/e5/FC_Nasaf_logo.png", abbreviation: "NAS" },
  { name: "FC Navbahor", city: "Namangan", color: "from-red-500 to-red-700", text: "text-red-400", border: "border-red-400", badge: "🔴", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/c/ca/Navbahor_Namangan_logo.png", abbreviation: "NAV" },
  { name: "FC Neftchi", city: "Farg'ona", color: "from-green-500 to-green-700", text: "text-green-400", border: "border-green-400", badge: "🟢", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/e/ea/FC_Neftchi_Fergana_logo.png", abbreviation: "NEF" },
  { name: "FC Bunyodkor", city: "Toshkent", color: "from-indigo-500 to-indigo-700", text: "text-indigo-400", border: "border-indigo-400", badge: "🟣", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/d/df/FC_Bunyodkor_logo.png", abbreviation: "BUN" },
  { name: "FC Sog'diyona", city: "Jizzax", color: "from-amber-500 to-amber-700", text: "text-amber-400", border: "border-amber-400", badge: "🟡", logoUrl: "https://upload.wikimedia.org/wikipedia/en/4/41/FK_Sogdiana_Jizzakh_logo.png", abbreviation: "SOG" },
  { name: "FC OKMK", city: "Olmaliq", color: "from-orange-500 to-orange-700", text: "text-orange-400", border: "border-orange-400", badge: "🟠", logoUrl: "https://upload.wikimedia.org/wikipedia/en/4/4e/FC_AGMK_logo.png", abbreviation: "OKM" },
  { name: "FC Metallurg", city: "Bekobod", color: "from-slate-500 to-slate-700", text: "text-slate-400", border: "border-slate-400", badge: "🟤", logoUrl: "https://upload.wikimedia.org/wikipedia/en/0/00/FC_Metallurg_Bekabad_logo.png", abbreviation: "MET" },
  { name: "FC Surxon", city: "Termiz", color: "from-neutral-400 to-neutral-600", text: "text-neutral-300", border: "border-neutral-300", badge: "⚪", logoUrl: "https://upload.wikimedia.org/wikipedia/en/a/a9/FC_Surkhon_Termez_logo.png", abbreviation: "SUR" },
  { name: "FC Andijon", city: "Andijon", color: "from-rose-500 to-rose-700", text: "text-rose-400", border: "border-rose-400", badge: "🔥", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/e/e5/FC_Andijon_logo.png", abbreviation: "AND" },
  { name: "FC Dinamo", city: "Samarqand", color: "from-sky-500 to-sky-700", text: "text-sky-400", border: "border-sky-400", badge: "🦁", logoUrl: "https://upload.wikimedia.org/wikipedia/en/b/ba/FK_Dinamo_Samarqand_logo.png", abbreviation: "DIN" },
  { name: "FC Qizilqum", city: "Zarafshon", color: "from-teal-500 to-teal-700", text: "text-teal-400", border: "border-teal-400", badge: "💎", logoUrl: "https://upload.wikimedia.org/wikipedia/en/e/e1/FC_Qizilqum_Zarafshon_logo.png", abbreviation: "QIZ" }
];

export const CLUB_SQUADS: Record<string, Player[]> = {
  "FC Paxtakor": [
    { id: 1, name: "Dragan Ceran", position: "Hujumchi", rating: 83, personality: "Yulduzli Ego (Star Ego)", sub: "Afsonaviy to'purar. Mashg'ulotlarni yoqtirmaydi, lekin xudo bergan iqtidor. Eng ko'p oylik oladi.", morale: 60, status: "Active" },
    { id: 2, name: "Odiljon Hamrobekov", position: "Yarim Himoyachi", rating: 80, personality: "Sodiq Faxriy (Loyal Veteran)", sub: "Kiyinish xonasining yuragi va sardori. Jamoada intizomni qattiq ushlaydi.", morale: 75, status: "Active" },
    { id: 3, name: "Hojiakbar Alijonov", position: "Himoyachi", rating: 78, personality: "Sodiq Faxriy (Loyal Veteran)", sub: "O'ng qanot motori. Tezkor va jamoaga juda sadoqatli.", morale: 78, status: "Active" },
    { id: 4, name: "Sardor Sobirxo'jayev", position: "Yarim Himoyachi", rating: 77, personality: "Mehnatkash (Quiet Pro)", sub: "Sokin professional. Hech qachon muammo yaratmaydi, tinimsiz mehnat qiladi.", morale: 72, status: "Active" },
    { id: 5, name: "Diyor Xolmatov", position: "Yarim Himoyachi", rating: 75, personality: "Yevropa Orzusi (Aspiring Star)", sub: "Katta jamoalarga ketish ishtiyoqi baland, ruhan doim chet elda.", morale: 65, status: "Active" },
    { id: 6, name: "Dilshod Saitov", position: "Himoyachi", rating: 75, personality: "Mehnatkash (Quiet Pro)", sub: "Ishonchli va tartibli chap qanot himoyachisi.", morale: 70, status: "Active" },
    { id: 7, name: "Muhammadkodir Hamraliyev", position: "Himoyachi", rating: 74, personality: "Sokin Mehnatkash", sub: "Yosh, istiqbolli markaziy himoyachi. Kelajagi porloq.", morale: 68, status: "Active" },
    { id: 8, name: "Pavel Pavlyuchenko", position: "Darvozabon", rating: 76, personality: "Barqaror Himoyachi", sub: "Belaruslik legioner, darvozada mustahkam va xotirjam.", morale: 72, status: "Active" },
    { id: 9, name: "Behruz Askarov", position: "Yarim Himoyachi", rating: 72, personality: "Yosh Iqtidor (Young Talent)", sub: "Kelajakda markazni egallashi kutilayotgan iqtidorli yosh.", morale: 65, status: "Active" },
    { id: 10, name: "Pulatxo'ja Xoldorxonov", position: "Hujumchi", rating: 73, personality: "Zaxira Norozisi (Unhappy Sub)", sub: "O'yin vaqti kamligidan norozi, har doim asosiy tarkibni talab qiladi.", morale: 45, status: "Subbed" },
    { id: 11, name: "Vladimir Kozak", position: "Himoyachi", rating: 74, personality: "Sodiq Faxriy (Loyal Veteran)", sub: "Klubda 10 yildan ortiq o'ynagan, universal himoyachi.", morale: 70, status: "Subbed" },
    { id: 12, name: "Abbosbek Fayzullayev", position: "Yarim Himoyachi", rating: 82, personality: "Yulduzli Ego (Star Ego)", sub: "Eks-paxtakorchi, jamoa ramzi sifatida qayta taklif qilingan.", morale: 80, status: "Active" }
  ],
  "FC Nasaf": [
    { id: 1, name: "Bobur Abduxoliqov", position: "Hujumchi", rating: 80, personality: "To'purar Yulduz", sub: "Gol sezish qobiliyati o'ta yuqori bo'lgan voha yulduzi.", morale: 70, status: "Active" },
    { id: 2, name: "Abduvohid Ne'matov", position: "Darvozabon", rating: 81, personality: "Sokin Professional", sub: "Terma jamoa darvozaboni, o'yinlarda ko'plab seyvlar amalga oshiradi.", morale: 78, status: "Active" },
    { id: 3, name: "Sherzod Nasrullayev", position: "Himoyachi", rating: 78, personality: "Mehnatkash (Quiet Pro)", sub: "Chap qanotda charchamaydigan 'tramvay', sadoqatli futbolchi.", morale: 76, status: "Active" },
    { id: 4, name: "Akmal Mozgovoy", position: "Yarim Himoyachi", rating: 79, personality: "Intizomli Jangchi", sub: "Tayanch yarim himoyasida mustahkam devor. Hech qachon bo'sh kelmaydi.", morale: 74, status: "Active" },
    { id: 5, name: "Alibek Davronov", position: "Himoyachi", rating: 76, personality: "Yevropa Orzusi", sub: "Yosh va iqtidorli markaziy himoyachi. Kuchli klublar nishonida.", morale: 68, status: "Active" },
    { id: 6, name: "G'olib G'aybullayev", position: "Himoyachi", rating: 77, personality: "Sodiq Faxriy", sub: "Mudofaadagi etakchi, havodagi kurashlarda tengsiz.", morale: 75, status: "Active" },
    { id: 7, name: "Oybek Bozorov", position: "Hujumchi", rating: 78, personality: "Tezkor Dribler", sub: "Tezkor va texnikasi kuchli vinger. Raqib himoyasini parchalaydi.", morale: 70, status: "Active" },
    { id: 8, name: "Marko Stanoyevich", position: "Yarim Himoyachi", rating: 76, personality: "Sodiq Faxriy (Loyal Veteran)", sub: "Uzoq masofadan zarbalar ustasi bo'lgan serbiyalik faxriy.", morale: 72, status: "Active" },
    { id: 9, name: "Zafarmurod Abdirahmatov", position: "Himoyachi", rating: 75, personality: "Yosh Iqtidor", sub: "Tez rivojlanayotgan yosh universal himoyachi.", morale: 70, status: "Active" },
    { id: 10, name: "Jaba Jigauri (Legioner)", position: "Yarim Himoyachi", rating: 75, personality: "Taktik Intizomli", sub: "Gruziyalik tajribali legioner, markazda o'yinni boshqaradi.", morale: 68, status: "Subbed" },
    { id: 11, name: "Suhrob Nurulloyev", position: "Yarim Himoyachi", rating: 74, personality: "Zaxira Norozisi", sub: "Match vaqti kamligidan norozi, doim maydonga tushishni istaydi.", morale: 48, status: "Subbed" },
    { id: 12, name: "Shahzod Akramov", position: "Hujumchi", rating: 72, personality: "Sokin Professional", sub: "Akademiyadan chiqqan yosh hujumchi.", morale: 60, status: "Subbed" }
  ],
  "FC Navbahor": [
    { id: 1, name: "Toma Tabatadze", position: "Hujumchi", rating: 79, personality: "Yulduzli Ego (Star Ego)", sub: "Gruziyalik gigant hujumchi. Gol urish borasida liganing eng xavflilaridan biri.", morale: 65, status: "Active" },
    { id: 2, name: "Utkir Yusupov", position: "Darvozabon", rating: 82, personality: "Emotsional Sardor", sub: "Terma jamoa posboni, hissiyotli sardor. Kiyinish xonasini boshqaradi.", morale: 78, status: "Active" },
    { id: 3, name: "Jamshid Iskanderov", position: "Yarim Himoyachi", rating: 80, personality: "Mehnatkash (Quiet Pro)", sub: "Aql bovar qilmas uzatmalar ustasi, jamoaning miyasi.", morale: 77, status: "Active" },
    { id: 4, name: "Odilbek Shukurov", position: "Yarim Himoyachi", rating: 81, personality: "Jangovar Universal", sub: "Markazda haqiqiy motor, xalqaro tajribaga ega yetakchi.", morale: 74, status: "Active" },
    { id: 5, name: "Filip Ivanovich", position: "Himoyachi", rating: 76, personality: "Temir Devor", sub: "Serbiyalik jismoniy baquvvat himoyachi. Havodagi barcha to'plarni qaytaradi.", morale: 72, status: "Active" },
    { id: 6, name: "Jamshid Boltaboyev", position: "Yarim Himoyachi", rating: 77, personality: "Mehnatkash (Quiet Pro)", sub: "Fidoyi va jangovar yarim himoyachi, tinimsiz yuguradi.", morale: 75, status: "Active" },
    { id: 7, name: "Farruh Sayfiyev", position: "Himoyachi", rating: 77, personality: "Tajribali Etakchi", sub: "Paxtakordan kelgan tajribali himoyachi, intizomni talab qiladi.", morale: 70, status: "Active" },
    { id: 8, name: "Abror Ismoilov", position: "Yarim Himoyachi", rating: 75, personality: "Emotsional Jangchi", sub: "Agressiv va qat'iyatli tayanch yarim himoyachisi.", morale: 65, status: "Active" },
    { id: 9, name: "Ruslanbek Jiyanov", position: "Hujumchi", rating: 76, personality: "Tezkor Vinger", sub: "Yugurish tezligi o'ta yuqori bo'lgan yosh hujumchi.", morale: 70, status: "Active" },
    { id: 10, name: "Asadbek Sobirjonov", position: "Yarim Himoyachi", rating: 73, personality: "Zaxira Norozisi", sub: "O'yin vaqti ozligidan charchagan, transfer so'ramoqda.", morale: 42, status: "Subbed" },
    { id: 11, name: "Ibrohim Yoldoshev", position: "Himoyachi", rating: 74, personality: "Sokin Professional", sub: "Ishonchli va harakatchan chap qanot himoyachisi.", morale: 68, status: "Subbed" },
    { id: 12, name: "Giorgi Nikabadze", position: "Hujumchi", rating: 74, personality: "Zaxira Hujumchisi", sub: "Gruziyalik zaxira forvordi, ikkinchi bo'limda yordam beradi.", morale: 55, status: "Subbed" }
  ],
  "FC Neftchi": [
    { id: 1, name: "Jasur Jaloliddinov", position: "Yarim Himoyachi", rating: 79, personality: "Yulduzli Ego (Star Ego)", sub: "Standartlar va jarima zarbalari ustasi, yoshlikdagi yorqin iqtidor.", morale: 62, status: "Active" },
    { id: 2, name: "Sanjar Quvvatov", position: "Darvozabon", rating: 77, personality: "Loyal Faxriy", sub: "Tajribali darvozabon, jamoa xotirjamligini ta'minlaydi.", morale: 74, status: "Active" },
    { id: 3, name: "Zoir Jo'raboyev", position: "Himoyachi", rating: 76, personality: "Sodiq Faxriy", sub: "Tojikistonlik ishonchli terma jamoa himoyachisi.", morale: 75, status: "Active" },
    { id: 4, name: "Boyan Ciger", position: "Himoyachi", rating: 75, personality: "Temir Taktik", sub: "Serbiyalik aqlli va tartibli markaziy himoyachi.", morale: 73, status: "Active" },
    { id: 5, name: "Abbosjon G'ulomov", position: "Yarim Himoyachi", rating: 74, personality: "Mehnatkash (Quiet Pro)", sub: "Tinimsiz mehnat qiluvchi tayanch yarim himoyachisi.", morale: 70, status: "Active" },
    { id: 6, name: "Mirzohid G'ofurov", position: "Himoyachi", rating: 74, personality: "Sodiq Faxriy", sub: "Farg'ona futboli faxriysi, kiyinish xonasida katta hurmatga ega.", morale: 78, status: "Active" },
    { id: 7, name: "Sanjar Qodirqulov", position: "Yarim Himoyachi", rating: 75, personality: "Sokin Professional", sub: "Aqlli va universal yarim himoyachi, barqaror o'ynaydi.", morale: 72, status: "Active" },
    { id: 8, name: "Manuchehr Safarov", position: "Himoyachi", rating: 74, personality: "Yosh Jangchi", sub: "Tezkor tojikistonlik qanot himoyachisi, hujumkor uslubga ega.", morale: 70, status: "Active" },
    { id: 9, name: "Shohruz Norxonov", position: "Hujumchi", rating: 76, personality: "Tajribali Golchi", sub: "Hujum markazida xavfli forvard, har qanday vaziyatdan gol uradi.", morale: 68, status: "Active" },
    { id: 10, name: "Bilolxon Toshmirzayev", position: "Yarim Himoyachi", rating: 75, personality: "Tezkor Dribler", sub: "Tezkor qanot yarim himoyachisi, driblingi kuchli.", morale: 65, status: "Subbed" },
    { id: 11, name: "Husniddin G'ofurov", position: "Hujumchi", rating: 75, personality: "Zaxira Norozisi", sub: "Boshlang'ich tarkibga kirish uchun kurashmoqda, norozi kayfiyatda.", morale: 45, status: "Subbed" },
    { id: 12, name: "Giyosjon Komilov", position: "Himoyachi", rating: 73, personality: "Sokin Professional", sub: "Zaxira himoyachisi, har doim yordamga shay.", morale: 62, status: "Subbed" }
  ],
  "FC Bunyodkor": [
    { id: 1, name: "Mirjahon Mirahmadov", position: "Hujumchi", rating: 75, personality: "Yulduzli Ego", sub: "Qaldirg'ochlarning asosiy hujumchisi va to'purari.", morale: 64, status: "Active" },
    { id: 2, name: "Boburbek Yo'ldoshev", position: "Himoyachi", rating: 74, personality: "Sodiq Faxriy", sub: "Mudofaa markazidagi yetakchi va kiyinish xonasi sardori.", morale: 72, status: "Active" },
    { id: 3, name: "Davron Ergashev", position: "Himoyachi", rating: 73, personality: "Tajribali Jangchi", sub: "Tojikistonlik tajribali va jismoniy baquvvat himoyachi.", morale: 70, status: "Active" },
    { id: 4, name: "Usmonali Ismonaliyev", position: "Yarim Himoyachi", rating: 75, personality: "Tezkor Vinger", sub: "Tezkor va keskin uzatmalar egasi, qanot hujumlarida faol.", morale: 73, status: "Active" },
    { id: 5, name: "Rasul Yo'ldoshev", position: "Yarim Himoyachi", rating: 73, personality: "Mehnatkash (Quiet Pro)", sub: "Sokin va mehnatkash markaziy yarim himoyachi.", morale: 68, status: "Active" },
    { id: 6, name: "Sanjar Shaaxmedov", position: "Yarim Himoyachi", rating: 74, personality: "Tajribali pleymeyker", sub: "Aql bilan o'ynaydigan, maydonni ko'rish qobiliyati yuqori faxriy.", morale: 72, status: "Active" },
    { id: 7, name: "Luis Kacorri (Legioner)", position: "Hujumchi", rating: 74, personality: "Shartnoma Talabgori", sub: "Albaniyalik jismoniy baquvvat hujumchi. Bonuslarga o'ch.", morale: 55, status: "Active" },
    { id: 8, name: "Marin Tomic (Legioner)", position: "Darvozabon", rating: 74, personality: "Xorvatiyalik Qo'rg'on", sub: "Xorvatiyalik bo'ydor va ishonchli posbon.", morale: 70, status: "Active" },
    { id: 9, name: "Farhod O'tkurov", position: "Himoyachi", rating: 71, personality: "Yosh Mehnatkash", sub: "Akademiyadan ko'tarilgan istiqbolli qanot himoyachisi.", morale: 65, status: "Active" },
    { id: 10, name: "Muzaffar Olimjonov", position: "Yarim Himoyachi", rating: 70, personality: "Zaxira Norozisi", sub: "O'z vaqtini kutayotgan iqtidorli, ammo sabrsiz yosh.", morale: 40, status: "Subbed" },
    { id: 11, name: "Shavkat Salomov", position: "Yarim Himoyachi", rating: 72, personality: "Afsonaviy Faxriy", sub: "O'zbek futbolining tirik afsonasi, zaxiradan tajriba olib kiradi.", morale: 75, status: "Subbed" },
    { id: 12, name: "To'lqin Ergashev", position: "Hujumchi", rating: 71, personality: "Yosh Forvard", sub: "Tezkor zaxira hujumchisi.", morale: 60, status: "Subbed" }
  ],
  "FC Sog'diyona": [
    { id: 1, name: "Ljupcho Doriev", position: "Yarim Himoyachi", rating: 78, personality: "Yulduzli Ego (Star Ego)", sub: "Makedoniyalik o'ta iqtidorli vinger, liganing eng qimmat o'yinchilaridan.", morale: 60, status: "Active" },
    { id: 2, name: "Milan Mitrovich", position: "Darvozabon", rating: 77, personality: "Sadoqatli Devor", sub: "Serbiyalik uzoq yillik darvozabon, Jizzax muxlislari yoqimtoyi.", morale: 80, status: "Active" },
    { id: 3, name: "Iskandar Shoyqulov", position: "Himoyachi", rating: 74, personality: "Qattiqqo'l Himoyachi", sub: "Raqib hujumchilariga shafqatsiz o'ynaydigan markaziy himoyachi.", morale: 73, status: "Active" },
    { id: 4, name: "Vladimir Jovovich", position: "Yarim Himoyachi", rating: 76, personality: "Taktik Pleymeyker", sub: "Chernogoriyalik aqlli va texnikasi kuchli yarim himoyachi.", morale: 72, status: "Active" },
    { id: 5, name: "Shohrux Abdurahmonov", position: "Yarim Himoyachi", rating: 75, personality: "Mehnatkash (Quiet Pro)", sub: "Katta hajmdagi mehnatni bajaradigan markaziy yarim himoyachi.", morale: 74, status: "Active" },
    { id: 6, name: "Oleg Zoteev", position: "Himoyachi", rating: 74, personality: "Sodiq Faxriy", sub: "Terma jamoada ko'plab o'yinlar o'tkazgan universal qanot himoyachisi.", morale: 75, status: "Active" },
    { id: 7, name: "Sardor Qulmatov", position: "Himoyachi", rating: 74, personality: "Sokin Professional", sub: "Ishonchli va sovuqqon markaziy himoyachi.", morale: 70, status: "Active" },
    { id: 8, name: "Samandar Sindarov", position: "Hujumchi", rating: 73, personality: "Tezkor Hujumchi", sub: "Qanotda tezkor reydlar uyushtiruvchi vinger.", morale: 68, status: "Active" },
    { id: 9, name: "Alisher Salimov", position: "Yarim Himoyachi", rating: 72, personality: "Yosh Iqtidor", sub: "Akademiya tarbiyalanuvchisi, yaxshi uzatmalar ustasi.", morale: 66, status: "Active" },
    { id: 10, name: "Otabek Ahadov", position: "Hujumchi", rating: 73, personality: "Zaxira Norozisi", sub: "Kam o'yin vaqtidan norozi, maydon talab qilmoqda.", morale: 44, status: "Subbed" },
    { id: 11, name: "Jasur Yoqubov", position: "Himoyachi", rating: 72, personality: "Sokin Mehnatkash", sub: "Zaxira chap qanot himoyachisi.", morale: 62, status: "Subbed" },
    { id: 12, name: "Shoxrux Isoqov", position: "Darvozabon", rating: 71, personality: "Yosh Posbon", sub: "Mitrovichning ishonchli o'rinbosari.", morale: 60, status: "Subbed" }
  ],
  "FC OKMK": [
    { id: 1, name: "Xurshid G'iyosov", position: "Yarim Himoyachi", rating: 77, personality: "Yulduzli To'purar", sub: "Olmaliqlarning eng xavfli hujumkor yarim himoyachisi.", morale: 70, status: "Active" },
    { id: 2, name: "Valijon Rahimov", position: "Darvozabon", rating: 76, personality: "Sokin Devor", sub: "Ishonchli darvozabon, darvoza chizig'ida reaksiyasi kuchli.", morale: 75, status: "Active" },
    { id: 3, name: "Akramjon Komilov", position: "Himoyachi", rating: 75, personality: "Mehnatkash (Quiet Pro)", sub: "Tajribali va charchamaydigan chap qanot himoyachisi.", morale: 73, status: "Active" },
    { id: 4, name: "Sardor Rahmonov", position: "Himoyachi", rating: 74, personality: "Taktik Etakchi", sub: "Markaziy himoya ustuni va jamoa sardorlaridan biri.", morale: 74, status: "Active" },
    { id: 5, name: "Islom To'xtaxo'jayev", position: "Himoyachi", rating: 75, personality: "Sodiq Faxriy", sub: "Xalqaro darajadagi ulkan tajribaga ega bo'lgan faxriy himoyachi.", morale: 77, status: "Active" },
    { id: 6, name: "Oybek Rustamov", position: "Yarim Himoyachi", rating: 75, personality: "Mehnatkash (Quiet Pro)", sub: "Raqib hujumlarini buzishda mutaxassis bo'lgan yarim himoyachi.", morale: 72, status: "Active" },
    { id: 7, name: "Michael Okoro (Legioner)", position: "Hujumchi", rating: 76, personality: "Shartnoma Talabgori", sub: "Afrikalik jismoniy baquvvat va juda tezkor forvard.", morale: 58, status: "Active" },
    { id: 8, name: "Ruben Sanchez (Legioner)", position: "Himoyachi", rating: 74, personality: "Taktik Jangchi", sub: "Ispaniyalik texnikasi kuchli o'ng qanot himoyachisi.", morale: 68, status: "Active" },
    { id: 9, name: "Javohir Ilyosov", position: "Darvozabon", rating: 74, personality: "Sokin professional", sub: "OKMKning tajribali zaxira posboni.", morale: 70, status: "Active" },
    { id: 10, name: "Azizbek Bahromov", position: "Yarim Himoyachi", rating: 72, personality: "Yosh Iqtidor", sub: "Istiqbolli markaziy yarim himoyachi.", morale: 64, status: "Subbed" },
    { id: 11, name: "Nodirxon Kamolov", position: "Hujumchi", rating: 73, personality: "Zaxira Norozisi", sub: "Yaxshi formaga ega, ammo zaxirada qolishdan g'azabda.", morale: 46, status: "Subbed" },
    { id: 12, name: "Mirjalol Qosimov Jnr", position: "Yarim Himoyachi", rating: 73, personality: "Sokin Mehnatkash", sub: "Afsonaviy murabbiy Mirjalol Qosimovning o'g'li, aqlli yarim himoyachi.", morale: 68, status: "Subbed" }
  ],
  "FC Metallurg": [
    { id: 1, name: "Zabihillo O'rinboyev", position: "Hujumchi", rating: 75, personality: "Tajribali To'purar", sub: "Bekobod jamoasining asosiy hujumchisi va yetakchisi.", morale: 68, status: "Active" },
    { id: 2, name: "Aleksandr Lobanov", position: "Darvozabon", rating: 74, personality: "Afsonaviy Faxriy", sub: "Uzoq yillik o'zbek futboli faxriysi, darvozada ulkan tajriba sohibi.", morale: 72, status: "Active" },
    { id: 3, name: "Ivan Josovich (Legioner)", position: "Himoyachi", rating: 73, personality: "Serbiyalik Devor", sub: "Mudofaa markazidagi serbiyalik legioner, jismoniy kurashlarda kuchli.", morale: 70, status: "Active" },
    { id: 4, name: "Shahzodbek Ubaydullayev", position: "Hujumchi", rating: 74, personality: "Tezkor Forvard", sub: "Tezkor hujumchi, raqib jarima maydonchasida xavfli.", morale: 66, status: "Active" },
    { id: 5, name: "Sirojiddin Qo'ziyev", position: "Yarim Himoyachi", rating: 73, personality: "Mehnatkash (Quiet Pro)", sub: "Ishonchli va barqaror markaziy yarim himoyachi.", morale: 70, status: "Active" },
    { id: 6, name: "Kerim Palich (Legioner)", position: "Himoyachi", rating: 73, personality: "Intizomli Taktik", sub: "Bosniyalik yarim himoyachi/himoyachi, taktik intizomi yuqori.", morale: 68, status: "Active" },
    { id: 7, name: "Dilshod Saitov", position: "Himoyachi", rating: 74, personality: "Sokin Mehnatkash", sub: "Metallurg mudofaasidagi ishonchli o'ng qanot himoyachisi.", morale: 71, status: "Active" },
    { id: 8, name: "Abbos Ergashboyev", position: "Yarim Himoyachi", rating: 72, personality: "Yosh Iqtidor", sub: "Kelajagi porloq yosh yarim himoyachi.", morale: 65, status: "Active" },
    { id: 9, name: "Bobur Farhodov", position: "Yarim Himoyachi", rating: 71, personality: "Sokin Professional", sub: "Fidoyi yarim himoyachi, jamoa uchun borini beradi.", morale: 68, status: "Active" },
    { id: 10, name: "Shahzodbek Nematjonov", position: "Hujumchi", rating: 72, personality: "Zaxira Norozisi", sub: "O'yin vaqti kamligidan norozi, asosiy tarkibni istaydi.", morale: 43, status: "Subbed" },
    { id: 11, name: "Islom Isoqjonov", position: "Himoyachi", rating: 72, personality: "Mehnatkash", sub: "Zaxira himoyachisi.", morale: 62, status: "Subbed" },
    { id: 12, name: "Akmal Ortiqov", position: "Darvozabon", rating: 70, personality: "Yosh Posbon", sub: "Lobanovning yosh o'rinbosari.", morale: 60, status: "Subbed" }
  ],
  "FC Surxon": [
    { id: 1, name: "Silvanus Nimely", position: "Hujumchi", rating: 76, personality: "Yulduzli Ego", sub: "Liberiyalik chaqqon va texnikasi o'ta kuchli forvard, raqiblar dahshati.", morale: 62, status: "Active" },
    { id: 2, name: "Artem Potapov (Legioner)", position: "Darvozabon", rating: 75, personality: "Sokin Devor", sub: "Rossiyalik ishonchli darvozabon, jamoani ko'p qutqaradi.", morale: 76, status: "Active" },
    { id: 3, name: "Sunnatilla Hamidjonov", position: "Himoyachi", rating: 73, personality: "Mehnatkash (Quiet Pro)", sub: "O'ng qanot himoyasida katta hajmdagi ishlarni bajaradi.", morale: 72, status: "Active" },
    { id: 4, name: "Bobur Akbarov", position: "Himoyachi", rating: 73, personality: "Sodiq Faxriy", sub: "Tajribali markaziy himoyachi, jamoa sardori.", morale: 74, status: "Active" },
    { id: 5, name: "Jahongirbek Abdusalomov", position: "Yarim Himoyachi", rating: 74, personality: "Mehnatkash (Quiet Pro)", sub: "Fidoyi va jangovar tayanch yarim himoyachisi.", morale: 70, status: "Active" },
    { id: 6, name: "Dmitriy Pletnev (Legioner)", position: "Yarim Himoyachi", rating: 74, personality: "Texnik Pleymeyker", sub: "Yaratuvchan va aqlli rossiyalik yarim himoyachi.", morale: 72, status: "Active" },
    { id: 7, name: "Behruz Shaydulov", position: "Himoyachi", rating: 72, personality: "Taktik Intizomli", sub: "Ishonchli va tartibli chap qanot himoyachisi.", morale: 68, status: "Active" },
    { id: 8, name: "Kamron Saidazimov", position: "Yarim Himoyachi", rating: 72, personality: "Yosh Iqtidor", sub: "Tezkor va ijodkor yarim himoyachi.", morale: 65, status: "Active" },
    { id: 9, name: "Asadbek Karimov", position: "Hujumchi", rating: 72, personality: "Yosh Forvard", sub: "Yosh akademiyadan chiqqan hujumchi, yaxshi tezlikka ega.", morale: 66, status: "Active" },
    { id: 10, name: "Humoyun Sherbo'tayev", position: "Yarim Himoyachi", rating: 71, personality: "Zaxira Norozisi", sub: "Zaxira o'rindig'idan charchagan, o'zini ko'rsatmoqchi.", morale: 41, status: "Subbed" },
    { id: 11, name: "Abdug'ofur Haydarov", position: "Himoyachi", rating: 71, personality: "Sokin Mehnatkash", sub: "Zaxira markaziy himoyachisi.", morale: 62, status: "Subbed" },
    { id: 12, name: "Davron Merganov", position: "Darvozabon", rating: 70, personality: "Zaxira Posbon", sub: "Potapovning yosh o'rinbosari.", morale: 60, status: "Subbed" }
  ],
  "FC Andijon": [
    { id: 1, name: "Shahrom Samiyev", position: "Hujumchi", rating: 75, personality: "Voha To'purari", sub: "Tojikistonlik baquvvat va gol hidini biladigan hujumchi. Ultraslar qahramoni.", morale: 70, status: "Active" },
    { id: 2, name: "Igor Litovka (Legioner)", position: "Darvozabon", rating: 76, personality: "Ukrainalik Qo'rg'on", sub: "Ukrainalik ulkan tajribaga ega bo'lgan ishonchli darvozabon.", morale: 78, status: "Active" },
    { id: 3, name: "Vladimir Bubanja (Legioner)", position: "Himoyachi", rating: 75, personality: "Serbiyalik Devor", sub: "Sobiq Paxtakor a'zosi, himoya markazidagi haqiqiy jismoniy gigant.", morale: 75, status: "Active" },
    { id: 4, name: "Ilhomjon Alijonov", position: "Himoyachi", rating: 73, personality: "Sokin Mehnatkash", sub: "Qanotda barqaror va ishonchli himoyachi.", morale: 72, status: "Active" },
    { id: 5, name: "Sherzod Esanov", position: "Yarim Himoyachi", rating: 73, personality: "Yosh Iqtidor (Young Talent)", sub: "Surgut va Olimpiya terma jamoasi a'zosi bo'lgan umidli yosh.", morale: 71, status: "Active" },
    { id: 6, name: "Muhammadkarim To'xtasinov", position: "Yarim Himoyachi", rating: 74, personality: "Tajribali Jangchi", sub: "Markaziy chiziqda kurashlardan qochmaydigan futbolchi.", morale: 74, status: "Active" },
    { id: 7, name: "Ilhom Abdug'aniyev", position: "Yarim Himoyachi", rating: 73, personality: "Mehnatkash (Quiet Pro)", sub: "Tinimsiz yuguradigan, raqib hujumini buzuvchi.", morale: 70, status: "Active" },
    { id: 8, name: "Farkhod Sohibjonov", position: "Yarim Himoyachi", rating: 73, personality: "Tezkor Vinger", sub: "Texnikasi kuchli va tezkor dribling sohibi.", morale: 68, status: "Active" },
    { id: 9, name: "Armin Boshnyak (Legioner)", position: "Yarim Himoyachi", rating: 74, personality: "Taktik Pleymeyker", sub: "Bosniyalik legioner, maydon markazida to'pni nazorat qiladi.", morale: 68, status: "Active" },
    { id: 10, name: "Bektemir Abdumannonov", position: "Hujumchi", rating: 74, personality: "Zaxira Norozisi", sub: "Tarkibga qaytish ishtiyoqida, unga imkon kerak.", morale: 48, status: "Subbed" },
    { id: 11, name: "Levon Vardanyan (Legioner)", position: "Hujumchi", rating: 74, personality: "Shartnoma Talabgori", sub: "Armanistonlik hujumchi, zaxiradan xavf soladi.", morale: 56, status: "Subbed" },
    { id: 12, name: "Eldor Adhamov", position: "Darvozabon", rating: 71, personality: "Sokin professional", sub: "Andijonning zaxira posboni.", morale: 64, status: "Subbed" }
  ],
  "FC Dinamo": [
    { id: 1, name: "Joel Kojo", position: "Hujumchi", rating: 78, personality: "Yulduzli Ego (Star Ego)", sub: "Qirg'iziston terma jamoasi to'purari, Samarqand fanatlarining sevimli qahramoni.", morale: 65, status: "Active" },
    { id: 2, name: "Elguja Lobjanidze (Legioner)", position: "Hujumchi", rating: 76, personality: "Gruziyalik Tank", sub: "Baquvvat hujumchi, himoyachilarni jismonan ezadi.", morale: 70, status: "Active" },
    { id: 3, name: "Francis Narh (Legioner)", position: "Yarim Himoyachi", rating: 75, personality: "Ganalik Motor", sub: "Markazda charchamaydigan tayanch, ganalik tezkor jangchi.", morale: 74, status: "Active" },
    { id: 4, name: "Ravshan Yagudin", position: "Darvozabon", rating: 73, personality: "Loyal Faxriy", sub: "Samarqand futbolining faxri, darvoza chizig'ida ishonchli.", morale: 73, status: "Active" },
    { id: 5, name: "Anvarjon Fayzullayev", position: "Himoyachi", rating: 72, personality: "Mehnatkash (Quiet Pro)", sub: "Sokin va ishonchli markaziy himoyachi.", morale: 70, status: "Active" },
    { id: 6, name: "Salim Mustafayev", position: "Himoyachi", rating: 73, personality: "Sodiq Faxriy", sub: "Ko'p yillik tajribaga ega chap qanot himoyachisi.", morale: 72, status: "Active" },
    { id: 7, name: "Hislat Halilov", position: "Yarim Himoyachi", rating: 73, personality: "Yosh Iqtidor", sub: "Yosh va juda tezkor qanot yarim himoyachisi.", morale: 68, status: "Active" },
    { id: 8, name: "Dilshod Rahmatullayev", position: "Yarim Himoyachi", rating: 73, personality: "Tajribali etakchi", sub: "Markaziy yarim himoyadagi tartibli o'yinchi.", morale: 71, status: "Active" },
    { id: 9, name: "Dushan Mijich (Legioner)", position: "Himoyachi", rating: 73, personality: "Serbiyalik Universal", sub: "Universal serb himoyachisi, himoyaning har qanday joyida o'ynaydi.", morale: 70, status: "Active" },
    { id: 10, name: "Sanjar Shaaxmedov", position: "Yarim Himoyachi", rating: 74, personality: "Tajribali professional", sub: "Tajribali pleymeyker, kiyinish xonasi donishmandi.", morale: 72, status: "Subbed" },
    { id: 11, name: "Vohidjon Okbutayev", position: "Himoyachi", rating: 71, personality: "Zaxira Norozisi", sub: "Yosh himoyachi, ko'proq o'yin vaqtini talab qilmoqda.", morale: 42, status: "Subbed" },
    { id: 12, name: "Farhod Rahmatov", position: "Darvozabon", rating: 70, personality: "Yosh Posbon", sub: "Yagudinning yosh o'rinbosari.", morale: 60, status: "Subbed" }
  ],
  "FC Qizilqum": [
    { id: 1, name: "Giorgi Kukhianidze", position: "Yarim Himoyachi", rating: 75, personality: "Texnik Yulduz", sub: "Gruziyalik juda texnikali pleymeyker, jarima zarbalari egasi.", morale: 65, status: "Active" },
    { id: 2, name: "Roberts Ozols (Legioner)", position: "Darvozabon", rating: 74, personality: "Sokin Posbon", sub: "Latviyalik bo'ydor va reaksiyasi tez bo'lgan darvozabon.", morale: 74, status: "Active" },
    { id: 3, name: "Samandar Shukurullayev", position: "Himoyachi", rating: 72, personality: "Mehnatkash (Quiet Pro)", sub: "Navoiy viloyatilik ishonchli markaziy himoyachi.", morale: 72, status: "Active" },
    { id: 4, name: "Nikolay Tarasov (Legioner)", position: "Himoyachi", rating: 73, personality: "Qattiq Jangchi", sub: "Rossiyalik jismoniy va havo kurashlarida kuchli markaziy himoyachi.", morale: 70, status: "Active" },
    { id: 5, name: "Akali Elnur (Legioner)", position: "Yarim Himoyachi", rating: 73, personality: "Markaziy Qo'rg'on", sub: "Ganalik tayanch yarim himoyachisi, shiddatli jangchi.", morale: 72, status: "Active" },
    { id: 6, name: "Shahzodbek Nematullayev", position: "Hujumchi", rating: 74, personality: "Tezkor Hujumchi", sub: "Akademiyaning eng iqtidorli to'purar hujumchisi.", morale: 70, status: "Active" },
    { id: 7, name: "Muhammadali G'iyosov", position: "Hujumchi", rating: 73, personality: "Tezkor Vinger", sub: "O'ng qanot motori, tezkor uzatmalar tashkil qiladi.", morale: 68, status: "Active" },
    { id: 8, name: "Ilhom Kenjayev", position: "Yarim Himoyachi", rating: 72, personality: "Sokin Mehnatkash", sub: "Tinimsiz yugurib kurashadigan universal yarim himoyachi.", morale: 71, status: "Active" },
    { id: 9, name: "Asror G'ofurov", position: "Yarim Himoyachi", rating: 73, personality: "Loyal Faxriy", sub: "Klubda yillarni bergan, ishonchli yarim himoyachi.", morale: 74, status: "Active" },
    { id: 10, name: "Davron Anvarov", position: "Hujumchi", rating: 72, personality: "Zaxira Norozisi", sub: "Doim zaxirada qolishidan xafa bo'lgan yosh hujumchi.", morale: 44, status: "Subbed" },
    { id: 11, name: "Azizbek Usmonov", position: "Himoyachi", rating: 71, personality: "Sokin professional", sub: "Zaxira himoya markazi mustahkamlovchisi.", morale: 64, status: "Subbed" },
    { id: 12, name: "Humoyunshoh Sayyotov", position: "Darvozabon", rating: 70, personality: "Yosh Posbon", sub: "Ozolsning yosh o'rinbosari.", morale: 60, status: "Subbed" }
  ]
};

// Premium Fallback Offline Scenarios (12 diverse, highly localized situations)
export const OFFLINE_SCENARIOS: TurnData[] = [
  {
    crisisTitle: "Navbatdagi raqib - qasamxo'r dushman!",
    crisisDescription: "Ikki kundan so'ng azaliy raqibga qarshi 'O'zbek Klassikosi' derbisi! Biroq kiyinish xonasida jamoa sardori va yosh iqtidorli yarim himoyachi o'rtasida janjal chiqdi. Sardor uni tajribasizlikda aybladi, yosh yulduz esa sardorni 'eskirgan sekin futbol' o'ynayotganlikda ayblamoqda.",
    journalistQuestion: "Matbuot anjumanida: 'Kiyinish xonasida kelishmovchiliklar borligi to'g'rimi? Derbida kim asosiy tarkibda tushadi?'",
    options: [
      {
        id: "A",
        text: "Sardor tarafini olib, yosh futbolchini zaxiraga o'tqazish.",
        impactDescription: "Kiyinish xonasida tartib o'rnatiladi, ammo yosh muxlislar g'azabda.",
        impact: { budjet: 0, ichkiMuhit: 10, natija: 5, muxlislar: -10, rahbariyat: 10 }
      },
      {
        id: "B",
        text: "Yosh iqtidorga imkoniyat berib, sardorni zaxiraga olish.",
        impactDescription: "Tezkor zamonaviy futbol, lekin jamoa faxriylari sizga isyon qilishlari mumkin.",
        impact: { budjet: 0, ichkiMuhit: -20, natija: 15, muxlislar: 10, rahbariyat: -5 }
      },
      {
        id: "C",
        text: "Ikkalasini ham boshlang'ich tarkibga qo'shib, yarashishga majburlash.",
        impactDescription: "Diplomatik yo'l, ammo maydonda bir-birlariga pas bermasliklari xavfi bor.",
        impact: { budjet: 0, ichkiMuhit: 15, natija: -10, muxlislar: 5, rahbariyat: 5 }
      }
    ],
    fanReactions: [
      { username: "@Voha_Boyi", avatarColor: "#e11d48", comment: "Sardorni zaxiraga olish jinoyat! U bizning tirik afsonamiz! 🔵" },
      { username: "@Taktik_Muxlis", avatarColor: "#16a34a", comment: "To'g'ri qaror, zamonaviy futbol tezlikni talab qiladi, sekin o'yin bilan derbida yutib bo'lmaydi." },
      { username: "@Uz_Ultras", avatarColor: "#3b82f6", comment: "Bizga faqat g'alaba kerak! Kim o'ynasa ham maydonda borini bersin!" },
      { username: "@Adolatparvar_Futbol", avatarColor: "#ca8a04", comment: "Murabbiy o'z irodasini ko'rsatishi shart. Intizomsiz jamoa hech qachon chempion bo'lmaydi." }
    ],
    pressHeadline: "DERBI OLDIDAN CHALGINCHILIK: Kiyinish xonasida jiddiy tartibsizlik yuzaga keldimi?",
    matchPreview: { opponent: "FC Navbahor", difficulty: "Qiyin" }
  },
  {
    crisisTitle: "Yevropadan jozibali taklif!",
    crisisDescription: "Turkiyaning 'Galatasaray' klubi eng iqtidorli markaziy himoyachingiz uchun 1.5 million dollarlik rasmiy taklif yubordi. Himoyachining agenti agar o'yinchi qo'yib yuborilmasa, u mashg'ulotlarga chiqishdan bosh tortishini aytdi.",
    journalistQuestion: "Muxbir so'raydi: 'Himoyachingiz ketmoqchi ekani aniq. Fizik jihatdan uni qo'yib yuborasizmi?'",
    options: [
      {
        id: "A",
        text: "Uni darhol sotish va olingan pulni budjetga yo'naltirish.",
        impactDescription: "Klub budjeti sezilarli darajada oshadi, ammo mudofaa chizig'i butunlay zaiflashadi.",
        impact: { budjet: 40, ichkiMuhit: -10, natija: -20, muxlislar: -15, rahbariyat: 20 }
      },
      {
        id: "B",
        text: "Sotishdan bosh tortish va unga yangi shartnoma taklif etish.",
        impactDescription: "Mudofaa saqlanib qoladi, ammo klub g'aznasiga jiddiy moliyaviy yuk tushadi.",
        impact: { budjet: -25, ichkiMuhit: 15, natija: 10, muxlislar: 15, rahbariyat: -10 }
      },
      {
        id: "C",
        text: "Faqat mavsum oxirida ketishi sharti bilan kelishuvga erishish.",
        impactDescription: "Sog'lom o'rta yo'l. O'yinchi va agent biroz tinchlanadi.",
        impact: { budjet: 15, ichkiMuhit: 5, natija: 0, muxlislar: 10, rahbariyat: 10 }
      }
    ],
    fanReactions: [
      { username: "@PFL_Ekspert", avatarColor: "#2563eb", comment: "1.5 mln dollarni rad etib bo'lmaydi! Uni sotib, o'rniga 3 ta yaxshi o'yinchi olish kerak!" },
      { username: "@Real_Muxlis", avatarColor: "#9333ea", comment: "Yaxshi himoyachisiz biz ligada qolib ketamiz-ku, rahbariyat pulni emas natijani o'ylasin!" },
      { username: "@Tribuna_Sadosi", avatarColor: "#10b981", comment: "Agentlar futbolimizni buzib bo'ldi. O'yinchining o'zida sadoqat nol ekan." },
      { username: "@Championat_Sharh", avatarColor: "#f59e0b", comment: "Turkiya chempionati o'yinchi rivoji uchun zo'r tramplin. Qo'yib yuborish kerak." }
    ],
    pressHeadline: "TRANSFER BOMBASI: Himoyachimiz Turkiyaga yo'l olmoqdimi?",
    matchPreview: { opponent: "FC Nasaf", difficulty: "Qiyin" }
  },
  {
    crisisTitle: "Hakamlar mojarosi va diskvalifikatsiya xavfi!",
    crisisDescription: "Oxirgi o'yindagi mag'lubiyatdan so'ng, siz hakamni ochiqchasiga 'sotqin' deb atadingiz. PFL sizni 3 ta o'yinga diskvalifikatsiya qilish va katta miqdorda jarima solishni ko'rib chiqmoqda. Rahbariyat matbuotdagi bunday chiqishingizdan g'azabda.",
    journalistQuestion: "Bosh direktor xonasida: 'PFLdan ommaviy kechirim so'rab jarimani to'laysizmi yoki oxirigacha urushamizmi?'",
    options: [
      {
        id: "A",
        text: "Xatoni tan olib, ommaviy ravishda kechirim so'rash va jarimani to'lash.",
        impactDescription: "Klub reputatsiyasi saqlanadi, ammo muxlislar sizni 'zaif' deb hisoblashadi.",
        impact: { budjet: -10, ichkiMuhit: -5, natija: 0, muxlislar: -15, rahbariyat: 20 }
      },
      {
        id: "B",
        text: "Apellyatsiya berib oxirigacha kurashish! PFLga qarshi ochiq urush.",
        impactDescription: "Muxlislar sizni qahramon qilishadi, lekin rahbariyat va liga sizni qattiq jazolaydi.",
        impact: { budjet: -5, ichkiMuhit: 15, natija: -10, muxlislar: 25, rahbariyat: -20 }
      },
      {
        id: "C",
        text: "Klub ichida jim turib, hech qanday bayonot bermaslik.",
        impactDescription: "Hech qanday keskin o'zgarish bo'lmaydi, o'yinchilar biroz tushkunlikka tushadi.",
        impact: { budjet: -10, ichkiMuhit: 0, natija: 0, muxlislar: -5, rahbariyat: 5 }
      }
    ],
    fanReactions: [
      { username: "@Adolat_Futbol_Uz", avatarColor: "#ca8a04", comment: "Murabbiy mutlaqo haq! Bizda hakamlik darajasi o'ta achinarli! Kechirim so'ramang!" },
      { username: "@Toshkent_Ultras", avatarColor: "#0d9488", comment: "PFL bilan urushish faqat ziyon keltiradi. Aqlli bo'lish kerak." },
      { username: "@Chor_Loyi", avatarColor: "#ec4899", comment: "Ha, hakamlar o'yinni o'ldirdi o'ziyam. Murabbiy mard odam ekan." },
      { username: "@Pro_Analyst", avatarColor: "#3b82f6", comment: "Professional murabbiy hissiyotlarini jilovlay bilishi shart. Bu qiliq xunuk chiqdi." }
    ],
    pressHeadline: "PFL G'AZABDA: Bosh murabbiyimiz uzoq muddatga chetlatilishi mumkin!",
    matchPreview: { opponent: "FC Sog'diyona", difficulty: "O'rtacha" }
  },
  {
    crisisTitle: "Homiylik pullari kechikdi: Kiyinish xonasida isyon!",
    crisisDescription: "Klub bosh homiysining moliyaviy muammolari sababli futbolchilarning oylik maoshlari 2 oyga kechikdi. Jamoa yetakchilari mashg'ulotlarga chiqishdan bosh tortish va o'yinga tushmaslik bilan tahdid qilmoqdalar.",
    journalistQuestion: "Jamoa sardori: 'Murabbiy, agar oyliklar masalasi hal bo'lmasa, biz o'yinga tushmaymiz.' Nima deysiz?",
    options: [
      {
        id: "A",
        text: "Klub g'aznasidagi zaxiradan oyliklarning 50% qismini darhol to'lash.",
        impactDescription: "Futbolchilar tinchlanadi, lekin klub budjeti deyarli nolga yaqinlashadi.",
        impact: { budjet: -30, ichkiMuhit: 20, natija: 10, muxlislar: 5, rahbariyat: -10 }
      },
      {
        id: "B",
        text: "Ularga o'z cho'ntagingizdan mukofot tarqatish va sabr qilishni so'rash.",
        impactDescription: "Irodali murabbiy sadoqati! Futbolchilar siz uchun maydonda o'lishga tayyor.",
        impact: { budjet: -10, ichkiMuhit: 25, natija: 15, muxlislar: 10, rahbariyat: 5 }
      },
      {
        id: "C",
        text: "Isyonchilarni ayblash va yoshlar akademiyasi o'yinchilarini maydonga tushirish.",
        impactDescription: "Mablag' saqlanib qoladi, ammo tajribasiz yoshlar bilan o'yinda yirik mag'lubiyat xavfi bor.",
        impact: { budjet: 5, ichkiMuhit: -25, natija: -25, muxlislar: -15, rahbariyat: 10 }
      }
    ],
    fanReactions: [
      { username: "@Navoiy_Ultras", avatarColor: "#ec4899", comment: "Futbolchilarni tushunsa bo'ladi, ularning ham oilasi bor. Rahbariyat sharmanda! 😡" },
      { username: "@Realist_Uz", avatarColor: "#14b8a6", comment: "Murabbiy o'z pulini berib qutqargani daho qaror! Haqiqiy erkak ekan!" },
      { username: "@LockerRoom_Inside", avatarColor: "#8b5cf6", comment: "Bunday sharoitda jamoani boshqarish qahramonlik. Boshliqlar tezroq pulni bersin!" },
      { username: "@Ufa_Critic", avatarColor: "#3b82f6", comment: "Professional klubda bunday muammo bo'lishi futbolimizning real holatini ko'rsatadi." }
    ],
    pressHeadline: "FAVQULODDA: Klubimizda oyliklar berilmayapti, legionerlar norozi!",
    matchPreview: { opponent: "FC OKMK", difficulty: "O'rtacha" }
  },
  {
    crisisTitle: "Matbuot kotibining Instagram'dagi 'qovuni'!",
    crisisDescription: "Klubning yosh matbuot kotibi adashib shaxsiy Telegramini klubning rasmiy sahifasiga joylab yubordi, unda federatsiya, hakamlar va raqib jamoalar rahbarlari haqorat qilingan. Skrinshotlar tarqaldi.",
    journalistQuestion: "Direktor xonada: 'Ushbu kotibni darhol ishdan haydaymizmi va rasmiy uzr so'raymizmi yoki uni himoya qilamizmi?'",
    options: [
      {
        id: "A",
        text: "Matbuot kotibini zudlik bilan sharmandalik bilan ishdan bo'shatish va rasmiy uzr so'rash.",
        impactDescription: "Federatsiya tinchlanadi, lekin yosh xodimni qurban qilganingiz uchun xodimlar norozi.",
        impact: { budjet: -5, ichkiMuhit: -10,  natija: 0, muxlislar: -5, rahbariyat: 15 }
      },
      {
        id: "B",
        text: "Ayobni kotibga emas, 'tizim buzib kirilgani (xakerlar hujumi)' haqida yolg'on bayonot berish.",
        impactDescription: "Kompromiss, ammo hech kim bu ertakka ishonmadi. Jarima baribir to'lanadi.",
        impact: { budjet: -15, ichkiMuhit: 5,  natija: 0, muxlislar: 5, rahbariyat: 5 }
      },
      {
        id: "C",
        text: "Federatsiyaning o'zini nohaqlikda ayblab, postdagi tanqidlarni qo'llab-quvvatlash.",
        impactDescription: "Muxlislarning sevimlisiga aylanasiz! Ammo federatsiya sizga qarshi qora ro'yxat tuzadi.",
        impact: { budjet: -20, ichkiMuhit: 10,  natija: -5, muxlislar: 25, rahbariyat: -15 }
      }
    ],
    fanReactions: [
      { username: "@Inter_Muxlis", avatarColor: "#3b82f6", comment: "Skrinshotlarni o'qib rosa kuldim. Kotib bor gapni yozgan ekan o'zi aslida!" },
      { username: "@Sodiq_Sher", avatarColor: "#ef4444", comment: "Professionallik nol! Bunday odamlarni klubga yaqinlashtirmaslik kerak." },
      { username: "@Uz_Media", avatarColor: "#10b981", comment: "Xakerlar bahonasi o'tmadi, hamma haqiqatni bilib turibdi." },
      { username: "@Ultras_Toshkent", avatarColor: "#f59e0b", comment: "Kotibni bo'shatish kerak emas edi, u shunchaki muxlislar gapini yozgandi." }
    ],
    pressHeadline: "SHARMANDALIK: Rasmiy sahifadagi g'alati haqoratlar o'chirildi, ammo jazo kutilmoqda!",
    matchPreview: { opponent: "FC Metallurg", difficulty: "Oson" }
  },
  {
    crisisTitle: "Mahalliy hokimning 'shaxsiy iltimosi'!",
    crisisDescription: "Viloyat hokimi (jamoaning asosiy homiysi) o'zining jiyani - o'yin saviyasi o'ta past bo'lgan yosh yarim himoyachini derbida asosiy tarkibda maydonga tushirishingizni 'iltimos' qildi. Agar rad etsangiz, moliyaviy subsidiyalardan mahrum bo'lishingiz mumkin.",
    journalistQuestion: "Taktik sxemangiz bu o'yinchiga mutlaqo mos kelmaydi. Hokim jiyaniga maydonda joy bormi?",
    options: [
      {
        id: "A",
        text: "Hokimning iltimosini so'zsiz bajarish va jiyanni boshlang'ich tarkibga qo'yish.",
        impactDescription: "Hokim mamnun, homiylik pullari keldi, ammo kiyinish xonasida norozilik va taktik mag'lubiyat.",
        impact: { budjet: 25, ichkiMuhit: -15, natija: -20, muxlislar: -10, rahbariyat: 15 }
      },
      {
        id: "B",
        text: "Rad etish: 'Tarkibni faqat men belgilayman, bu professional futbol!'",
        impactDescription: "Intizom va taktik mustahkamlik saqlanadi, ammo jamoa subsidiyalardan mahrum etiladi.",
        impact: { budjet: -25, ichkiMuhit: 15, natija: 15, muxlislar: 20, rahbariyat: -20 }
      },
      {
        id: "C",
        text: "Diplomatik yo'l: Uni faqat o'yin oxirida, g'alaba deyarli aniq bo'lganda tushirish.",
        impactDescription: "O'rtacha kompromiss. Hokim batamom urush ochmaydi, jarohat xavfi ham kamayadi.",
        impact: { budjet: 5, ichkiMuhit: -5,  natija: -5, muxlislar: 0, rahbariyat: 5 }
      }
    ],
    fanReactions: [
      { username: "@Voha_Futboli", avatarColor: "#10b981", comment: "O'zbek futbolining eng katta balosi shu nepotizm! Murabbiy rad etib mardlik qildi! 💪" },
      { username: "@Haqgo'y", avatarColor: "#f59e0b", comment: "Agar rad etilsa homiylik tugaydi, klub yopilib ketadi-ku. Hokim bilan kelishish kerak." },
      { username: "@Haqiqatparvar", avatarColor: "#ef4444", comment: "Maydonga munosiblar tushishi kerak, hokimning qarindoshi emas! Futbol o'yinchoqmi?" },
      { username: "@Sokin_Ekspert", avatarColor: "#6b7280", comment: "Diplomatik yo'l to'g'ri. Ham homiy saqlanadi, ham natijaga katta ziyon yetmaydi." }
    ],
    pressHeadline: "KULIS ORTIDAGI BOSIMLAR: Bosh murabbiy hokimning talablariga bo'ysunadimi?",
    matchPreview: { opponent: "FC Surxon", difficulty: "O'rtacha" }
  },
  {
    crisisTitle: "Jamoaviy 'Osh' partiyasi va ommaviy zaharlanish!",
    crisisDescription: "Jamoa jipsligini oshirish maqsadida kiyinish xonasi yetakchilari an'anaviy 'Osh' (palov) tadbirini tashkil qilishdi. Biroq sifatsiz go'sht tufayli 4 nafar asosiy tarkib himoyachisi kechasi zaharlanib shifoxonaga yotqizildi!",
    journalistQuestion: "Shifokorlar o'yingacha ularning tiklanishiga kafolat bermayapti. O'yinga qanday tarkib bilan chiqasiz?",
    options: [
      {
        id: "A",
        text: "Oshni tashkil qilgan sardorrn jazolash va zaxiradagi yoshlar bilan o'yinga tushish.",
        impactDescription: "Qattiq intizom o'rnatildi, ammo taktik jihatdan juda zaiflashib o'yinga kirishamiz.",
        impact: { budjet: 5, ichkiMuhit: -15,  natija: -20, muxlislar: -5, rahbariyat: 10 }
      },
      {
        id: "B",
        text: "Kasallikni yashirish uchun 'karantin' bahonasini qilib, o'yinni ko'chirishni so'rash.",
        impactDescription: "PFL buni rad etdi va firibgarlik gumoni bilan klubga katta jarima soldi.",
        impact: { budjet: -15, ichkiMuhit: 5, natija: -10, muxlislar: -10, rahbariyat: -5 }
      },
      {
        id: "C",
        text: "O'yinchilarni himoya qilish, shifokorlarni parhez nazoratsizligi uchun ayblab ishdan bo'shatish.",
        impactDescription: "Futbolchilar sizning sodiqligingizni qadrlashadi, ammo shifokorlar ketishi jarohatlar ko'payishiga olib keladi.",
        impact: { budjet: -10, ichkiMuhit: 15, natija: -5, muxlislar: 0, rahbariyat: -10 }
      }
    ],
    fanReactions: [
      { username: "@Osh_Sevar", avatarColor: "#8b5cf6", comment: "Osh yeb zaharlanish?! Bu faqat bizning o'zbek futbolida bo'lishi mumkin! Komediya! 😂" },
      { username: "@Nutri_Spec", avatarColor: "#6b7280", comment: "Professional klub o'yinoldi palov yeydimi?! Tibbiy shtab qayerga qaragan?!" },
      { username: "@Toshkent_Boy", avatarColor: "#3b82f6", comment: "Yoshlar maydonda o'zini ko'rsatsin endi, har yomonlikda bir yaxshilik bor." },
      { username: "@Vatanparvar_FC", avatarColor: "#10b981", comment: "Sardorni jazolash xato, u jamoa birligini o'ylagandi. Shifokorlar aybdor." }
    ],
    pressHeadline: "SHOK XABAR: Jamoamiz a'zolari palovdan zaharlanib shifoxonaga tushdi!",
    matchPreview: { opponent: "FC Dinamo", difficulty: "Oson" }
  },
  {
    crisisTitle: "Markaziy stadion maydoni: 'Kartoshka paykali' mojarosi!",
    crisisDescription: "PFL komissari uy stadioni maydonining holatini o'ta achinarli deb baholadi (maydon kartoshka dalasiga o'xshaydi) va uy o'yinlarini o'tkazishni taqiqlash bilan tahdid qildi. Mahalliy hokimiyat yangi chim yotqizishga pul bermayapti.",
    journalistQuestion: "Muxbirlar: 'Maydoningiz sifati tanqid ostida. Keyingi o'yinni boshqa stadionda o'tkazasizmi yoki muammoni hal qilasizmi?'",
    options: [
      {
        id: "A",
        text: "Klubning o'z g'aznasidan zudlik bilan professional gibrid chim sotib olish.",
        impactDescription: "Muxlislar va o'yinchilar xursand, maydon ajoyib holatda, lekin budjetga o'ta qattiq zarba.",
        impact: { budjet: -30, ichkiMuhit: 10,  natija: 15, muxlislar: 20, rahbariyat: 5 }
      },
      {
        id: "B",
        text: "Chim qurigan joylarini yashil rangga bo'yash orqali PFL va telekanalni aldashga urinish.",
        impactDescription: "Arzon va kulgili nayrang! Ammo PFL inspektori buni aniqlab, klubni katta jarimaga tortdi.",
        impact: { budjet: -15, ichkiMuhit: -5, natija: 0, muxlislar: -15, rahbariyat: -10 }
      },
      {
        id: "C",
        text: "Maydonga moslab uzun uzatmalar va jismoniy kurashga asoslangan qo'pol taktikani qo'llash.",
        impactDescription: "Maydon tekis bo'lishi shart emas! Natija bor, lekin muxlislar chiroyli o'yin ko'rmay g'azabda.",
        impact: { budjet: 0, ichkiMuhit: 5,  natija: 10, muxlislar: -15, rahbariyat: 10 }
      }
    ],
    fanReactions: [
      { username: "@Stadion_Muxlisi", avatarColor: "#14b8a6", comment: "Chimni bo'yash?! Bu sharmandalik butun dunyoga tarqaldi-ku, daxshat masxarabozlik! 🎨" },
      { username: "@Taktik_Guru", avatarColor: "#0ea5e9", comment: "Qattiq kurash taktikasi bu maydon uchun zo'r tanlov. Murabbiy pragmatik odam." },
      { username: "@Paxtakor_Uz", avatarColor: "#f43f5e", comment: "Yaxshi maysa bo'lmasa jarohatlar ko'payadi. Budjetdan pul sarflash kerak edi." },
      { username: "@GreenGrass_Uz", avatarColor: "#10b981", comment: "Stadion chimini hokimiyat qibly berishi shart edi aslida, klub aybdor emas." }
    ],
    pressHeadline: "KULGILI TAXMINLAR: Chimni yashil bo'yoq bilan bo'yashgan klubimiz fosh etildi!",
    matchPreview: { opponent: "FC Metallurg", difficulty: "Oson" }
  },
  {
    crisisTitle: "Kiyinish xonasi sirlarining Telegramga sizishi!",
    crisisDescription: "Tanaffusda mag'lub bo'layotgan futbolchilarni juda qattiq haqorat qilganingiz va ba'zi yulduzlarni tanqid qilganingiz aks etgan audioyozuv Championat.asia Telegram kanaliga sizdirildi. Jamoada hamma bir-biridan shubhalanmoqda.",
    journalistQuestion: "Muxbirlar ovozni qo'yib verishdi: 'O'yinchilarni haqorat qilganingiz rostmi va kiyinish xonasidagi xoin kim?'",
    options: [
      {
        id: "A",
        text: "Aybni tan olib uzr so'rash va jamoaviy birdamlikni saqlab qolishga va'da berish.",
        impactDescription: "Sizning mardligingizni jamoa qadrlaydi, ammo jamoatchilik orasida obro'ingiz tushadi.",
        impact: { budjet: 0, ichkiMuhit: 15, natija: 5, muxlislar: -10, rahbariyat: 5 }
      },
      {
        id: "B",
        text: "Audio sun'iy intellekt tomonidan montaj qilinganini aytib, OAVni tuhmatda ayblash.",
        impactDescription: "Qaysar mudofaa, ammo barcha ekspertlar audio haqiqiyligini isbotlab, sizni yolg'onchiga chiqarishdi.",
        impact: { budjet: -10, ichkiMuhit: -5,  natija: 0, muxlislar: -20, rahbariyat: -15 }
      },
      {
        id: "C",
        text: "Telefonlarni taqiqlash, o'yinchilarni tekshirish va xoinni topib jamoadan quvish.",
        impactDescription: "Diktatorlik nazorati! Sotqin topildi, lekin o'yinchilar sizdan qo'rqib, dushman bo'lib olishdi.",
        impact: { budjet: 5, ichkiMuhit: -20, natija: -10, muxlislar: 5, rahbariyat: 10 }
      }
    ],
    fanReactions: [
      { username: "@Telegram_Muxlisi", avatarColor: "#3b82f6", comment: "Kiyinish xonasida hamma so'kinadi o'zi aslida, lekin buni sizdirgan sotqinni topib quvish kerak!" },
      { username: "@Insayder_Futbol", avatarColor: "#ef4444", comment: "Murabbiyning haqorat qilishga haqqi yo'q. Professionallik qayerda qoldi?" },
      { username: "@Vodiy_Boy", avatarColor: "#10b981", comment: "Uzr so'ragani yaxshi bo'ldi, xatosini tan olish ham mardlik belgisi." },
      { username: "@Ultras_Dynamics", avatarColor: "#ca8a04", comment: "AI montaji degan ertakka yosh bolalar ham ishonmaydi. O'zingizni sharmanda qildingiz." }
    ],
    pressHeadline: "SHOK INSAYD: Kiyinish xonasidagi audioyozuv butun futbol jamoatchiligini larzaga keltirdi!",
    matchPreview: { opponent: "FC Andijon", difficulty: "Qiyin" }
  },
  {
    crisisTitle: "Kelishilgan o'yin gumoni (Match-Fixing Danger)!",
    crisisDescription: "Anonim xatda aytilishicha, darvozaboningizga kelgusi muhim bahsda g'alati gol o'tkazib yuborishi evaziga raqib vakillari 10,000 dollar pora taklif etishgan. Darvozabon so'nggi paytlarda g'alati.",
    journalistQuestion: "PFL va DXX bu haqda qisman xabar topgan. Uni baribir o'yinda maydonga tushirasizmi?",
    options: [
      {
        id: "A",
        text: "Unga ishonib, maydonga tushirish va ruhan qo'llab-quvvatlash.",
        impactDescription: "U o'yinda eng yaxshi seyvlarni amalga oshirdi, ammo tekshiruv ostida qolmoqda.",
        impact: { budjet: 0, ichkiMuhit: 20, natija: 10, muxlislar: 5, rahbariyat: -10 }
      },
      {
        id: "B",
        text: "Uni tarkibdan darhol chiqarish va zaxira posbonini o'yinga qo'yish.",
        impactDescription: "Xavfsizlik birinchi o'rinda. Ammo uning ruhiyati sindi, jamoa ham bir-biridan shubhalanmoqda.",
        impact: { budjet: 0, ichkiMuhit: -20, natija: -10, muxlislar: -5, rahbariyat: 15 }
      },
      {
        id: "C",
        text: "Hukumat organlari (DXX) bilan hamkorlik qilib maxfiy operatsiya o'tkazish.",
        impactDescription: "Siyosiy jihatdan eng to'g'ri qaror, jinoyatchilar ushlandi! Rahbariyatning ishonchi cheksiz.",
        impact: { budjet: 5, ichkiMuhit: -5,  natija: 5, muxlislar: 15, rahbariyat: 25 }
      }
    ],
    fanReactions: [
      { username: "@Anti_Korrupsiya", avatarColor: "#16a34a", comment: "Kelishilgan o'yinlar futbolimizning dushmani! Maxfiy operatsiya daho yondashuv bo'ldi! 👮‍♂️" },
      { username: "@Darvoza_Muxlisi", avatarColor: "#d97706", comment: "Darvozabonimiz bunday ishga qo'l urmaydi, u oilaparvar yigit. Uni asossiz ayblashdi." },
      { username: "@Skeptik_Uz", avatarColor: "#6b7280", comment: "DXX aralashgan joyda hazillashib bo'lmaydi. Murabbiy o'zini olovdan olib qochdi." },
      { username: "@Ultras_Fargona", avatarColor: "#e11d48", comment: "Zaxira darvozaboni bilan derbida yutqazib qo'ydik-ku, bu mish-mish jamoani barbod qildi." }
    ],
    pressHeadline: "TEZKOR SURISHTIRUV: Klubimiz darvozaboni kelishilgan o'yin mojarosiga aralashganmi?",
    matchPreview: { opponent: "FC Qizilqum", difficulty: "O'rtacha" }
  },
  {
    crisisTitle: "Hakamlarga mehmondoshlik sirlari va 'Diplomatik savat'!",
    crisisDescription: "PFL yangi tartibga ko'ra hakamlarni restoranlarda mehmon qilish va sovg'alar berishni taqiqladi. Ammo klub kotibi an'anaviy 'Diplomatik savat' (asal, quruq meva) yuborishni maslahat bermoqda.",
    journalistQuestion: "Savatni yuborasizmi yoki taqiqlarga to'liq rioya qilasizmi?",
    options: [
      {
        id: "A",
        text: "Taqiqqa amal qilish, hech narsa yubormaslik va halol o'ynash.",
        impactDescription: "Halol futbol! Rahbariyat mamnun, ammo o'yinda hakam raqib foydasiga shubhali penalti belgiladi.",
        impact: { budjet: 5, ichkiMuhit: 0, natija: -15, muxlislar: 10, rahbariyat: 20 }
      },
      {
        id: "B",
        text: "Savatni yashirin vositachilar orqali yuborib, 'mehmondoshlik' sadoqatini saqlash.",
        impactDescription: "Hakam o'yinda juda yumshoq bo'ldi va g'alaba qozondik, ammo sirlar sizib chiqsa katta jarima bor.",
        impact: { budjet: -10, ichkiMuhit: 5, natija: 15, muxlislar: -5, rahbariyat: -10 }
      },
      {
        id: "C",
        text: "Hakamlarni sayohatga taklif etib ommaviy shaffoflik qilish.",
        impactDescription: "Kreativ g'oya! Ham mehmondoshlik bo'ldi, ham qonun buzilmadi. PFL buni maqtab chiqdi.",
        impact: { budjet: -5, ichkiMuhit: 10,  natija: 5, muxlislar: 15, rahbariyat: 15 }
      }
    ],
    fanReactions: [
      { username: "@Hakam_Kuzatuvchi", avatarColor: "#ec4899", comment: "Savat yuborishni to'xtatish kerak edi! Hakamlar o'z ishini halol qilsin!" },
      { username: "@Milliy_Vibe", avatarColor: "#14b8a6", comment: "Sayohat tashkil qilingani super g'oya! Ham madaniyat, ham xavfsiz yo'l. Qoyil! 👏" },
      { username: "@Real_Sharhlovchi", avatarColor: "#ca8a04", comment: "Savat ketmagani uchun hakam o'yinda bizni 'suyib' yubordi-ku. Realist bo'lish kerak." },
      { username: "@Pfl_Insayder", avatarColor: "#3b82f6", comment: "Klub kotibi eski tizim odami, uni yangilash vaqti kelgan." }
    ],
    pressHeadline: "YANGI TIZIM: Murabbiyimiz hakamlar uchun ommaviy shaffof madaniy ekskursiya tashkil qildi!",
    matchPreview: { opponent: "FC Bunyodkor", difficulty: "O'rtacha" }
  },
  {
    crisisTitle: "VIP-mehmonlarning kiyinish xonasiga tajovuzi!",
    crisisDescription: "Tanaffusda 0-2 yutqazayotgan paytda, jamoaning asosiy yirik tadbirkor homiylari kiyinish xonasiga bostirib kirib, o'yinchilarni haqoratlab almashtirishni talab qilishdi.",
    journalistQuestion: "Homiylarni haydab chiqarib eshikni qulflash kerakmi yoki ularga bo'ysunasizmi?",
    options: [
      {
        id: "A",
        text: "Homiylarni baqirib haydab chiqarish: 'Bu mening hududim!'",
        impactDescription: "O'yinchilar sizning jasoratingizdan ruhlanib kambek qilishdi, lekin homiylar budjetni qisqartirdi.",
        impact: { budjet: -25, ichkiMuhit: 25,  natija: 15, muxlislar: 20, rahbariyat: -15 }
      },
      {
        id: "B",
        text: "Ularning tanqidlarini indamay tinglash va aytgan futbolchisini maydondan olish.",
        impactDescription: "Sponsor xursand, ammo futbolchilar sizni 'qo'g'irchoq' deb hisoblab xurmat qilmay qo'ydi.",
        impact: { budjet: 15, ichkiMuhit: -25, natija: -15, muxlislar: -15, rahbariyat: 10 }
      },
      {
        id: "C",
        text: "Ular bilan diplomatik gaplashib, VIP-lojaga tinchgina qaytarib yuborish.",
        impactDescription: "Vaziyat yumshadi, kiyinish xonasida xotirjamlik saqlab qolindi.",
        impact: { budjet: 5, ichkiMuhit: 5,  natija: 5, muxlislar: 5, rahbariyat: 5 }
      }
    ],
    fanReactions: [
      { username: "@LockerRoom_Guard", avatarColor: "#3b82f6", comment: "Murabbiy homiylarni haydab chiqarib erkaklik qildi! Kiyinish xonasiga faqat murabbiy xo'jayin! 🚪" },
      { username: "@Biznes_Tahlil", avatarColor: "#f59e0b", comment: "Pul bergan odam baqirishga haqli deb o'ylaydi, ammo futbol qonunlari boshqa." },
      { username: "@Ultras_Jizzax", avatarColor: "#ef4444", comment: "Qo'g'irchoq murabbiy bo'lishdan ko'ra iste'foga ketgan ma'qul. Bizga mard murabbiy kerak!" },
      { username: "@Executive_Uz", avatarColor: "#10b981", comment: "Diplomatiya o'yinida ham g'olib bo'ldik, homiylar ham keyinchalik uzr so'rashdi." }
    ],
    pressHeadline: "DAHSHATLI TO'QNASHUV: Kiyinish xonasida murabbiy va milliarder homiy janjallashdi!",
    matchPreview: { opponent: "FC Sog'diyona", difficulty: "O'rtacha" }
  },
  {
    crisisTitle: "Qahraton qish va mashg'ulot bazasidagi gaz muammosi!",
    crisisDescription: "Qahraton sovuqda mashg'ulot bazasida isitish tizimi va issiq suv o'chdi. Futbolchilar sovuq xonalarda kiyinishga majbur, bir qator legionerlar ketmoqchi.",
    journalistQuestion: "Hukumat vakillari yordam bermayapti. Qanday chora ko'rasiz?",
    options: [
      {
        id: "A",
        text: "Butun jamoani qimmatbaho besh yulduzli mehmonxonaga ko'chirish va yopiq arenaga o'tish.",
        impactDescription: "Premium sharoit! Jamoa ruhlandi, lekin klub budjeti dahshatli tarzda kamaydi.",
        impact: { budjet: -35, ichkiMuhit: 25,  natija: 15, muxlislar: 15, rahbariyat: -5 }
      },
      {
        id: "B",
        text: "O'yinchilarni issiq kiyinib mashg'ulot qilishga majburlash: 'Chidash kerak!'",
        impactDescription: "Tushkunlik, legionerlar ketishdi, mahalliy yoshlar kasal bo'lib qoldi.",
        impact: { budjet: 15, ichkiMuhit: -30, natija: -20, muxlislar: -10, rahbariyat: 5 }
      },
      {
        id: "C",
        text: "Gaz idorasi boshlig'iga VIP-loja mavsumiy chiptalarini berib, gazni yoqtirish.",
        impactDescription: "Milliy yechim! Gaz yoqildi, o'rtacha moliyaviy ziyon, lekin muammo tez yechildi.",
        impact: { budjet: -10, ichkiMuhit: 15,  natija: 10, muxlislar: 5, rahbariyat: 10 }
      }
    ],
    fanReactions: [
      { username: "@Sovuq_Baza", avatarColor: "#0ea5e9", comment: "Bazada issiq suv yo'qligi sharmandalik! Futbolchilar qanday qilib sovuqda yugursin?! 🥶" },
      { username: "@Vatan_Sheri", avatarColor: "#10b981", comment: "Hamma xalq sovuqda o'tiribdi, futbolchilar ham chidasa o'lib qolmaydi o'zi." },
      { username: "@Ekspert_Locker", avatarColor: "#ca8a04", comment: "Premium mehmonxonaga ko'chish murabbiyning g'amxo'rligini isbotlaydi. Ofarin!" },
      { username: "@Gas_Inspector", avatarColor: "#ec4899", comment: "Chipta berib gaz yoqtirish - klassik o'zbekona yechim. Bunga ko'nikkanmiz." }
    ],
    pressHeadline: "MUZLAGAN FUTBOLCHILAR: Mashg'ulot bazasida gaz muammosi sabab legionerlar isyon ko'tardi!",
    matchPreview: { opponent: "FC Paxtakor", difficulty: "Qiyin" }
  }
];
