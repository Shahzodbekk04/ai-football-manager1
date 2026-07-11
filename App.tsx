import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Trophy, 
  Users, 
  TrendingUp, 
  DollarSign, 
  Heart, 
  MessageSquare, 
  ShieldAlert, 
  Play, 
  RefreshCw, 
  CheckCircle2, 
  AlertTriangle, 
  Volume2, 
  ChevronRight, 
  Sparkles,
  Info,
  Sliders,
  Send,
  ArrowRight,
  MapPin,
  Flame,
  X,
  Target
} from "lucide-react";
import { Metrics, TurnData, HistoryItem, GameState, FanReaction, GameOption } from "./types";
import { CLUB_PRESETS, CLUB_SQUADS, OFFLINE_SCENARIOS, Player } from "./data";
import ClubLogo from "./components/ClubLogo";

// The initial crisis preset requested by the user
const INITIAL_CRISIS: TurnData = {
  crisisTitle: "Yulduzli hujumchining tungi sarguzashtlari",
  crisisDescription: "Jamoaning eng ko'p maosh oladigan yulduzli hujumchisi Jasur Shodmonov shu haftada uchinchi bor mashg'ulotlarni o'tkazib yubordi. U o'zini 'shoshilinch isitmalab kasal bo'lib qolganligi' bilan oqlamoqda. Ammo, mahalliy blogerlar tunda uni shahar markazidagi tungi klubda ko'ngilxushlik qilib yurganini tasvirga olib, Telegram kanallariga sizdirib yuborishdi. Oldinda esa 48 soatdan keyin chempionatning taqdirini hal qiluvchi g'oyat muhim 'Nasaf'ga qarshi o'yin kutmoqda! Matbuot anjumani xonasi jurnalistlar bilan to'la va hamma sizning javobingizni kutmoqda.",
  journalistQuestion: "Championat.asia muxbiri mikrofonni tutdi: 'Bosh murabbiy, Jasur Shodmonovning mashg'ulotlarni tashlab, tunda ko'ngilxushlik qilgani isbotlandi. Bu bo'yicha qanday chora ko'rasiz va u 48 soatdan keyingi muhim o'yinda maydonga tushadimi?'",
  options: [
    {
      id: "A",
      text: "Uni tarkibdan butunlay chetlatish va 2 haftalik maoshini jarima qilish.",
      impactDescription: "Intizom hamma narsadan ustun! Jasur dublga yuboriladi va uning maoshi g'aznada qoladi. Ammo jamoaning eng yaxshi to'purarisiz o'yinda qiynalamiz.",
      impact: { budjet: 15, ichkiMuhit: -10, natija: -10, muxlislar: 10, rahbariyat: 15 }
    },
    {
      id: "B",
      text: "Jamoa manfaati uchun uni kechirish va boshlang'ich tarkibga kiritish.",
      impactDescription: "G'alaba muhimroq! U bilan shaxsan gaplashib, bu safar kechirasiz va maydonga tushirasiz. Muxlislar g'azablanishi, rahbariyat esa buni zaiflik deb bilishi mumkin.",
      impact: { budjet: 0, ichkiMuhit: 10, natija: 15, muxlislar: -20, rahbariyat: -10 }
    },
    {
      id: "C",
      text: "Kiyinish xonasida jazolash, lekin o'yinda zaxira o'rindig'iga mixlash.",
      impactDescription: "Kompromiss. Uni barchaning oldida tanbeh qilasiz va faqat o'yin oxirida zaxiradan tushishi mumkinligini aytasiz.",
      impact: { budjet: 5, ichkiMuhit: -5, natija: -2, muxlislar: 5, rahbariyat: 5 }
    },
    {
      id: "D",
      text: "Matbuotda uni ochiqchasiga himoya qilish va klub tizimini ayblash.",
      impactDescription: "'U haqiqatan kasal edi, tungi klub videosi esa eski.' U sizga sodiq qoladi, biroq jurnalistlar va fanatlar sizni yolg'onchilikda ayblaydi.",
      impact: { budjet: -5, ichkiMuhit: 15, natija: 5, muxlislar: -25, rahbariyat: -15 }
    }
  ],
  fanReactions: [
    { username: "@Tribuna_Muxlisi", avatarColor: "#e11d48", comment: "Sharmandalik! Haftasiga millionlab so'm oladigan o'yinchi o'yin oldidan tunda klubma-klub yursa-ya?! Murabbiy, qattiq qo'l bo'ling!" },
    { username: "@Paxtakor_Uz", avatarColor: "#2563eb", comment: "Uni tarkibdan quvish kerak! Jamoadan ketganing ma'qul, Jasur! Bizga fidoiylar kerak!" }
  ],
  pressHeadline: "TEZKOR EXKLYUZIV: Jasurning tungi klubdagi videolari internetda shov-shuv keltirib chiqardi!",
  matchPreview: { opponent: "Nasaf Qarshi", difficulty: "Qiyin" }
};

export default function App() {
  // Game Setup States
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [clubName, setClubName] = useState<string>("FC Paxtakor");
  const [managerName, setManagerName] = useState<string>("");
  const [difficulty, setDifficulty] = useState<string>("Muntazam");
  const [isAiDriven, setIsAiDriven] = useState<boolean>(true);

  // Active Game States
  const [gameState, setGameState] = useState<GameState>({
    clubName: "FC Paxtakor",
    managerName: "Bosh Murabbiy",
    turnIndex: 1,
    metrics: { budjet: 50, ichkiMuhit: 55, natija: 45, muxlislar: 50, rahbariyat: 60 },
    currentTurn: INITIAL_CRISIS,
    history: [],
    gameOver: false,
    isAiDriven: true
  });

  const [squad, setSquad] = useState<Player[]>(CLUB_SQUADS["FC Paxtakor"]);
  const [activeTab, setActiveTab] = useState<"crisis" | "squad" | "history">("crisis");
  const [loading, setLoading] = useState<boolean>(false);
  
  // Choice selection animation
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showResultScreen, setShowResultScreen] = useState<boolean>(false);
  const [currentResultText, setCurrentResultText] = useState<string>("");
  const [impactDetails, setImpactDetails] = useState<Metrics | null>(null);

  // Match Simulation States
  const [simulatingMatch, setSimulatingMatch] = useState<boolean>(false);
  const [matchScore, setMatchScore] = useState<string>("");
  const [matchEvents, setMatchEvents] = useState<string[]>([]);
  const [matchResultText, setMatchResultText] = useState<string>("");

  // Sound/Vibe Toggles
  const [ambientSound, setAmbientSound] = useState<boolean>(true);

  // Player Interaction Dialogue Modal
  const [talkedPlayer, setTalkedPlayer] = useState<{ name: string; message: string } | null>(null);

  // Game Initializer
  const startGame = () => {
    const finalManagerName = managerName.trim() || "Bosh Murabbiy";
    let initialMetrics = { budjet: 50, ichkiMuhit: 55, natija: 45, muxlislar: 50, rahbariyat: 60 };
    
    if (difficulty === "Oson") {
      initialMetrics = { budjet: 65, ichkiMuhit: 65, natija: 55, muxlislar: 60, rahbariyat: 70 };
    } else if (difficulty === "Qiyin") {
      initialMetrics = { budjet: 40, ichkiMuhit: 45, natija: 35, muxlislar: 40, rahbariyat: 50 };
    }

    const selectedSquad = CLUB_SQUADS[clubName] || CLUB_SQUADS["FC Paxtakor"];
    const starPlayerName = selectedSquad[0]?.name || "Jasur Shodmonov";
    const captainName = selectedSquad[1]?.name || "Farrux Sayfiyev";

    // Random first opponent from the club list (excluding current club)
    const opponents = CLUB_PRESETS.filter(c => c.name !== clubName).map(c => c.name);
    const firstOpponent = opponents[Math.floor(Math.random() * opponents.length)] || "FC Nasaf";

    // Dynamic initial crisis tailoring
    const customizedCrisis: TurnData = {
      ...INITIAL_CRISIS,
      crisisDescription: `Jamoaning eng ko'p maosh oladigan yulduzi ${starPlayerName} shu haftada uchinchi bor mashg'ulotlarni o'tkazib yubordi. U o'zini 'shoshilinch isitmalab kasal bo'lib qolganligi' bilan oqlamoqda. Ammo, mahalliy blogerlar tunda uni shahar markazidagi tungi klubda ko'ngilxushlik qilib yurganini tasvirga olib, Telegram kanallariga sizdirib yuborishdi. Oldinda esa 48 soatdan keyin chempionatning taqdirini hal qiluvchi g'oyat muhim '${firstOpponent}'ga qarshi o'yin kutmoqda! Matbuot anjumani xonasi jurnalistlar bilan to'la va hamma sizning javobingizni kutmoqda.`,
      journalistQuestion: `Championat.asia muxbiri mikrofonni tutdi: 'Bosh murabbiy, ${starPlayerName}ning mashg'ulotlarni tashlab, tunda ko'ngilxushlik qilgani isbotlandi. Bu bo'yicha qanday chora ko'rasiz va u 48 soatdan keyingi muhim o'yinda maydonga tushadimi?'`,
      options: INITIAL_CRISIS.options.map(opt => ({
        ...opt,
        text: opt.text.replace("Jasur Shodmonov", starPlayerName).replace("Jasur", starPlayerName),
        impactDescription: opt.impactDescription.replace("Jasur Shodmonov", starPlayerName).replace("Jasur", starPlayerName)
      })),
      matchPreview: { opponent: firstOpponent, difficulty: "Qiyin" }
    };

    setGameState({
      clubName,
      managerName: finalManagerName,
      turnIndex: 1,
      metrics: initialMetrics,
      currentTurn: customizedCrisis,
      history: [],
      gameOver: false,
      isAiDriven
    });
    setSquad(selectedSquad.map(p => ({ ...p, morale: p.id === 1 ? 60 : 50 + Math.floor(Math.random() * 30) })));
    setIsPlaying(true);
    setShowResultScreen(false);
    setSelectedOption(null);
    setActiveTab("crisis");
  };

  // Main Choice Impact Execution
  const handleSelectOption = (option: GameOption) => {
    setSelectedOption(option.id);
    setImpactDetails(option.impact);
    
    // Morale and squad adjustments based on decision
    const updatedSquad = squad.map(p => {
      let moraleChange = 0;
      if (option.id === "A") { // Strict Punishment
        if (p.id === 1) moraleChange = -40; // Star striker mad
        if (p.id === 2) moraleChange = 25;  // Captain loyal veteran happy with discipline
        if (p.id === 4) moraleChange = 15;  // Unhappy Sub happy he might get match time
      } else if (option.id === "B") { // Pardoned / Favored
        if (p.id === 1) moraleChange = 30;  // Striker happy
        if (p.id === 2) moraleChange = -20; // Captain veteran angry at soft treatment
        if (p.id === 4) moraleChange = -15; // Unhappy sub angry at lack of playing time
      } else if (option.id === "C") { // Benched
        if (p.id === 1) moraleChange = -15;
        if (p.id === 4) moraleChange = 10;
      } else if (option.id === "D") { // Defended
        if (p.id === 1) moraleChange = 35;
        if (p.id === 2) moraleChange = -25;
      }
      return {
        ...p,
        morale: Math.max(0, Math.min(100, p.morale + moraleChange))
      };
    });

    setSquad(updatedSquad);

    // Apply metrics
    const newMetrics = {
      budjet: Math.max(0, Math.min(100, gameState.metrics.budjet + option.impact.budjet)),
      ichkiMuhit: Math.max(0, Math.min(100, gameState.metrics.ichkiMuhit + option.impact.ichkiMuhit)),
      natija: Math.max(0, Math.min(100, gameState.metrics.natija + option.impact.natija)),
      muxlislar: Math.max(0, Math.min(100, gameState.metrics.muxlislar + option.impact.muxlislar)),
      rahbariyat: Math.max(0, Math.min(100, gameState.metrics.rahbariyat + option.impact.rahbariyat)),
    };

    // Prepare Result Description
    let resultDesc = "";
    if (option.id === "A") {
      resultDesc = `Siz nihoyatda qattiqqo'l intizomni namoyish qildingiz. Jasur Shodmonov jamoa bazasidan narsalarini yig'ishtirib chetlatildi. Uni hamma kamsitganini tushundi. Bu qaroringiz jamoada bir muddat 'kiyinish xonasida' qo'rquv va birdamlikni uyg'otdi. Muxlislar klub prinsiplarini qo'llab-quvvatladilar, rahbariyat esa sizingizda irodani ko'rdi!`;
    } else if (option.id === "B") {
      resultDesc = `Siz jamoa muvaffaqiyatini birinchi o'ringa qo'ydingiz. Jasur kechirim so'rab, o'yinga tayyorlanayotganini va maydonda 'borini berishini' ma'lum qildi. Biroq, jamoa sardorlari ochiqchasiga sizingizdan hafsalasi pir bo'lganini aytishdi. Jurnalistlar esa sizni 'yulduzlar oldida tizzalagan murabbiy' deb atashmoqda.`;
    } else if (option.id === "C") {
      resultDesc = `Kichik diplomatik kelishuv. Jasur qilgan ishini yarim-yarim tan oldi, u zaxirada qoladi. Kiyinish xonasida kichik tarตib o'rnatildi, ammo raqib oldidagi o'yin uchun asosiy to'purarning zaxiradaligi umumiy taktikamizni chigallashtirdi.`;
    } else if (option.id === "D") {
      resultDesc = `Siz Jasurni o'z ukangizdek himoya qilib, jurnalistlarga qattiq tashlandingiz. O'yinchi kiyinish xonasida siz uchun o'lishga tayyorligini bildirdi! Ammo butun o'zbek futbol jamoatchiligi, muxlislar va rahbariyat sizni ommaviy yolg'on gapirayotganlikda va tizimni obro'sizlantirishda ayblamoqda.`;
    }

    setCurrentResultText(resultDesc);

    // Save turn to history
    const historyItem: HistoryItem = {
      turnIndex: gameState.turnIndex,
      crisisTitle: gameState.currentTurn.crisisTitle,
      selectedOptionText: option.text,
      selectedOptionId: option.id,
      metricsBefore: { ...gameState.metrics },
      metricsAfter: newMetrics
    };

    const newHistory = [...gameState.history, historyItem];

    // Setup Match Day Simulation before going to next turn
    simulateMatchDay(gameState.currentTurn.matchPreview?.opponent || "Nasaf", newMetrics, updatedSquad, resultDesc, newHistory);
  };

  // Deep Match Day Simulation (interactive and dramatic)
  const simulateMatchDay = (
    opponent: string, 
    currentMetrics: Metrics, 
    currentSquad: Player[], 
    decisionDesc: string,
    history: HistoryItem[]
  ) => {
    setSimulatingMatch(true);
    setShowResultScreen(true);
    setMatchEvents([]);
    setMatchScore("0 - 0");
    
    // Dynamic odds calculation
    const teamStrength = currentMetrics.natija + (currentMetrics.ichkiMuhit * 0.4);
    const starStriker = currentSquad.find(p => p.id === 1);
    const hasStriker = starStriker && starStriker.morale > 40 && starStriker.status === "Active";
    
    let winChance = 0.45; // base
    if (teamStrength > 60) winChance += 0.15;
    if (teamStrength < 40) winChance -= 0.15;
    if (hasStriker) winChance += 0.15; // striker boosts goal chance!
    
    const randomSeed = Math.random();
    let ourGoals = 0;
    let opponentGoals = 0;
    let resultStr = "";

    if (randomSeed < winChance) {
      ourGoals = Math.floor(Math.random() * 3) + 1;
      opponentGoals = Math.max(0, ourGoals - (Math.floor(Math.random() * 2) + 1));
      resultStr = "G'alaba!";
    } else if (randomSeed < winChance + 0.3) {
      ourGoals = Math.floor(Math.random() * 2);
      opponentGoals = ourGoals;
      resultStr = "Durang!";
    } else {
      opponentGoals = Math.floor(Math.random() * 3) + 1;
      ourGoals = Math.max(0, opponentGoals - (Math.floor(Math.random() * 2) + 1));
      resultStr = "Mag'lubiyat...";
    }

    const finalScore = `${ourGoals} - ${opponentGoals}`;
    
    // Dynamic Player Lookups
    const gk = currentSquad.find(p => p.position === "Darvozabon")?.name || "Darvozabonimiz";
    const starName = currentSquad.find(p => p.id === 1)?.name || "Hujumchimiz";
    const secondScorer = currentSquad.find(p => p.position === "Yarim Himoyachi" || p.position === "Hujumchi" && p.id !== 1)?.name || "Tajribali o'yinchimiz";

    // Generate dramatic live match updates in Uzbek
    const events: string[] = [];
    events.push(`⏱️ 1' O'yinga start berildi! '${gameState.clubName}' va '${opponent}' o'rtasidagi to'qnashuv boshlandi.`);
    
    setTimeout(() => {
      events.push(`⏱️ 22' Raqib jamoa juda xavfli qarshi hujumga o'tdi, ammo darvozabonimiz ${gk} o'z o'rnida ishonchli seyvni amalga oshirdi!`);
      setMatchEvents([...events]);
    }, 1000);

    setTimeout(() => {
      if (ourGoals > 0) {
        const scorer = hasStriker ? starName : secondScorer;
        events.push(`⏱️ 45+' GOOOOL!!! Jamoamiz a'zosi ${scorer} ajoyib zarba bilan hisobni ochmoqda! Stadion larsaga keldi!`);
      } else {
        events.push(`⏱️ 45+' Birinchi bo'lim yakunlandi. Maydonda shiddatli kurash ketyapti, hisob 0-0.`);
      }
      setMatchScore(`${ourGoals > 0 ? 1 : 0} - 0`);
      setMatchEvents([...events]);
    }, 2500);

    setTimeout(() => {
      if (opponentGoals > 0) {
        events.push(`⏱️ 71' Gol... '${opponent}' qarshi hujumda himoyamizdagi bo'shliqdan unumli foydalanib gol urdi.`);
      } else {
        events.push(`⏱️ 75' Mudofaamiz mustahkam turibdi! Jamoamiz bor kuchini maydonga tashlamoqda.`);
      }
      setMatchScore(`${ourGoals > 0 ? 1 : 0} - ${opponentGoals > 0 ? 1 : 0}`);
      setMatchEvents([...events]);
    }, 4000);

    setTimeout(() => {
      events.push(`⏱️ 90+' Hakamning yakuniy hushtagi chalindi! O'yin tugadi. Yakuniy hisob: ${finalScore}`);
      setMatchScore(finalScore);
      setMatchEvents([...events]);
      
      // Update match outcome effect on metrics
      let matchImpact = { natija: 0, muxlislar: 0, rahbariyat: 0 };
      if (resultStr === "G'alaba!") {
        matchImpact = { natija: 10, muxlislar: 15, rahbariyat: 8 };
      } else if (resultStr === "Durang!") {
        matchImpact = { natija: 2, muxlislar: 2, rahbariyat: 0 };
      } else {
        matchImpact = { natija: -10, muxlislar: -15, rahbariyat: -10 };
      }

      const finalMetrics = {
        budjet: currentMetrics.budjet,
        ichkiMuhit: currentMetrics.ichkiMuhit,
        natija: Math.max(0, Math.min(100, currentMetrics.natija + matchImpact.natija)),
        muxlislar: Math.max(0, Math.min(100, currentMetrics.muxlislar + matchImpact.muxlislar)),
        rahbariyat: Math.max(0, Math.min(100, currentMetrics.rahbariyat + matchImpact.rahbariyat)),
      };

      setMatchResultText(`${resultStr} '${opponent}' bilan bo'lgan bahs yakunlandi (${finalScore}).`);
      setSimulatingMatch(false);

      // Check for Game Over conditions
      let isGameOver = false;
      let reason = "";

      if (finalMetrics.rahbariyat <= 0) {
        isGameOver = true;
        reason = "Klub rahbariyati sizga bo'lgan ishonchni butunlay yo'qotdi. Direktorlar kengashining favqulodda yig'ilishidan so'ng siz iste'foga chiqarildingiz! Ommaviy axborot vositalarida siz haqingizda salbiy maqolalar tarqaldi.";
      } else if (finalMetrics.ichkiMuhit <= 0) {
        isGameOver = true;
        reason = "Kiyinish xonasidagi janjallar va isyon murabbiylik nazoratingizni yo'qotdi. Futbolchilar sizga qarshi jamoaviy 'boykot' e'lon qilishdi, hech kim mashg'ulotlarga chiqmay qo'ydi. Siz bo'shatildingiz.";
      } else if (finalMetrics.budjet <= 0) {
        isGameOver = true;
        reason = "Klub moliyaviy bankrotlik yoqasiga keldi! Oylik va transferlarni to'lay olmaganingiz tufayli PFL klubni quyi ligaga tushirdi. Siz sharmandalik bilan loyihadan chetlashdingiz.";
      } else if (finalMetrics.muxlislar <= 0) {
        isGameOver = true;
        reason = "G'azablangan ultra-fanatlar klub bazasini o't ochishdi va sizni stadiondan quvib yuborishdi. Muxlislarsiz jamoa rahbariyati sizni jamoada qoldirolmadi.";
      } else if (gameState.turnIndex >= 32) {
        isGameOver = true;
        reason = "Tabriklaymiz! Siz 32 haftalik (butun bir mavsum) o'ta murakkab va mashaqqatli inqirozlarni yorug' yuz bilan yengib o'tdingiz. Jamoangizni g'oliblik va barqarorlik sari yetaklab, o'zbek futboli tarixiga afsonaviy bosh murabbiy sifatida o'z nomingizni yozdingiz. Klub rahbariyati sizga uzoq muddatli yirik shartnoma va faxriy unvon taklif etmoqda!";
      }

      setGameState(prev => ({
        ...prev,
        metrics: finalMetrics,
        history,
        gameOver: isGameOver,
        gameOverReason: reason
      }));

    }, 5500);
  };

  // Moving to Next Turn / Fetching Dynamic Crisis
  const handleProceedToNextTurn = async () => {
    if (gameState.gameOver) return;

    setLoading(true);
    setShowResultScreen(false);
    setSelectedOption(null);
    setImpactDetails(null);
    setActiveTab("crisis");

    const nextTurnIndex = gameState.turnIndex + 1;

    try {
      const response = await fetch("/api/game/next-turn", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clubName: gameState.clubName,
          managerName: gameState.managerName,
          turnIndex: nextTurnIndex,
          metrics: gameState.metrics,
          history: gameState.history
        })
      });

      if (!response.ok) {
        throw new Error("API call failed");
      }

      const turnData: TurnData = await response.json();

      setGameState(prev => ({
        ...prev,
        turnIndex: nextTurnIndex,
        currentTurn: turnData
      }));
    } catch (error) {
      console.warn("Failed to generate dynamic next turn. Switching to client-side fallback scenario:", error);
      
      const previousTitles = (gameState.history || []).map((h: any) => h.crisisTitle);
      const availableScenarios = OFFLINE_SCENARIOS.filter(s => !previousTitles.includes(s.crisisTitle));
      const chosenScenario = availableScenarios.length > 0 
        ? availableScenarios[Math.floor(Math.random() * availableScenarios.length)]
        : OFFLINE_SCENARIOS[Math.floor(Math.random() * OFFLINE_SCENARIOS.length)];

      setGameState(prev => ({
        ...prev,
        turnIndex: nextTurnIndex,
        currentTurn: {
          ...chosenScenario,
          _offline: true
        }
      }));
    } finally {
      setLoading(false);
    }
  };

  // Custom player actions (bonus feature for deep engagement)
  const handlePlayerTalk = (player: Player) => {
    let dialogue = "";
    if (player.morale >= 70) {
      dialogue = `"Murabbiy, men klub uchun maydonda borimni berishga tayyorman. Kiyinish xonasidagi muhit ajoyib. Menga ko'proq ishoning, taktikangiz menga juda mos kelyapti!"`;
    } else if (player.morale >= 40) {
      dialogue = `"Murabbiy, o'yinimiz yomon emas, lekin ba'zi narsalarni yaxshilashimiz kerak. Men o'z ustimda ishlayapman, maydonda ko'proq imkoniyat bersangiz xursand bo'lardim."`;
    } else {
      dialogue = `"Murabbiy... ochig'i kiyinish xonasidagi vaziyat va mening jamoada qolishim juda og'ir. Agar o'yin uslubimiz va menga bo'lgan munosabatingiz o'zgarmasa, faoliyatimni boshqa jamoada davom ettirish haqida o'ylashga majburman."`;
    }
    setTalkedPlayer({ name: player.name, message: dialogue });
  };

  const getMetricColor = (val: number) => {
    if (val >= 70) return "bg-emerald-500 shadow-emerald-500/50";
    if (val >= 35) return "bg-amber-500 shadow-amber-500/50";
    return "bg-rose-500 shadow-rose-500/50 animate-pulse";
  };

  const getMetricTextColor = (val: number) => {
    if (val >= 70) return "text-emerald-400";
    if (val >= 35) return "text-amber-400";
    return "text-rose-400 font-bold";
  };

  return (
    <div id="game-root" className="min-h-screen bg-slate-950 text-slate-100 selection:bg-emerald-500 selection:text-black">
      
      {/* Dynamic Ambient Soccer Lighting Background */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-emerald-950/20 via-transparent to-transparent pointer-events-none z-0" />

      {/* Main Container */}
      <div className="relative max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8 z-10 flex flex-col min-h-screen">
        
        {/* HEADER SECTION */}
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 border-b border-slate-800 pb-4 gap-4">
          <div>
            <h1 className="text-2xl font-black tracking-tighter uppercase text-emerald-500 italic">AI Football Manager</h1>
            <p className="text-xs text-slate-400 font-mono uppercase tracking-widest">
              {isPlaying 
                ? `Sizning boshqaruvingiz: ${gameState.clubName} | ${gameState.turnIndex}-turga tayyorgarlik` 
                : "Sizning boshqaruvingiz: O'ZBEK FUTBOLI INQIROZLARI"
              }
            </p>
          </div>

          {isPlaying && (
            <div className="flex items-center gap-3 bg-slate-900 px-4 py-2 rounded-lg border border-slate-800 text-right">
              <div className="text-right">
                <span className="block text-[10px] text-slate-500 uppercase">Hozirgi holat</span>
                <span className="text-sm font-bold text-rose-500 uppercase">
                  {activeTab === "crisis" ? "MATBUOT ANJUMANI" : activeTab === "squad" ? "KLUB TARKIBI" : "KUNDALIK LOG"}
                </span>
              </div>
              <button 
                onClick={() => {
                  if (confirm("Haqiqatan ham o'yinni boshidan boshlamoqchimisiz?")) {
                    setIsPlaying(false);
                  }
                }}
                className="p-1.5 bg-slate-950 border border-slate-800 rounded-lg text-slate-400 hover:text-rose-400 transition-colors cursor-pointer"
                title="Yangi o'yin"
                id="restart-game-btn"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          )}
        </header>

        {/* SETUP SCREEN */}
        {!isPlaying ? (
          <main className="flex-1 flex items-center justify-center py-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl shadow-black/80"
              id="setup-card"
            >
              <div className="text-center mb-8">
                <span className="px-3 py-1 bg-emerald-950 text-emerald-400 border border-emerald-800/40 rounded-full text-xs uppercase font-bold tracking-wider">
                  Yangi tayinlov • Bosh Murabbiy Shartnomasi
                </span>
                <h2 className="text-3xl font-black mt-3 tracking-tight">Klub Rulini Qo'lga Oling!</h2>
                <p className="text-sm text-slate-400 max-w-md mx-auto mt-2">
                  Egoist yulduzlar, g'azablangan ultras muxlislar, asabiy jurnalistlar va transfer bozoridagi qonli urushlar. Haqiqiy drama boshlanmoqda!
                </p>
              </div>

              <div className="space-y-6">
                
                {/* Manager Name */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                    Bosh Murabbiy Ismi
                  </label>
                  <input 
                    type="text"
                    value={managerName}
                    onChange={(e) => setManagerName(e.target.value)}
                    placeholder="Masalan: Ro'ziqul Berdiyev, Jaloliddin..."
                    className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl px-4 py-3 text-slate-100 placeholder:text-slate-600 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-all font-medium"
                    id="manager-name-input"
                  />
                </div>

                {/* Club Selection */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                    Klub Tanlash
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {CLUB_PRESETS.map((p) => (
                      <button
                        key={p.name}
                        onClick={() => setClubName(p.name)}
                        className={`p-3.5 rounded-xl border text-left transition-all relative overflow-hidden group cursor-pointer ${
                          clubName === p.name 
                            ? "bg-slate-950 border-emerald-500 ring-1 ring-emerald-500 shadow-lg shadow-emerald-950/20" 
                            : "bg-slate-950/40 border-slate-800/60 hover:border-slate-700 hover:bg-slate-950/80"
                        }`}
                        id={`club-${p.name.toLowerCase().replace(" ", "-")}`}
                      >
                        <div className="flex justify-between items-center mb-1.5">
                          <ClubLogo clubName={p.name} size="sm" />
                          {clubName === p.name && (
                            <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-lg shadow-emerald-500/50" />
                          )}
                        </div>
                        <div className="font-black text-sm text-slate-100 tracking-tight">{p.name}</div>
                        <div className="text-[10px] text-slate-500 font-mono">{p.city}, O'zbekiston</div>
                      </button>
                    ))}
                    <button
                      onClick={() => {
                        const custom = prompt("Klub nomini kiriting:", "Chig'atoy FK");
                        if (custom) setClubName(custom);
                      }}
                      className="p-3.5 rounded-xl border border-dashed border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700 hover:bg-slate-950/40 text-center flex flex-col justify-center items-center gap-1 cursor-pointer"
                      id="custom-club-btn"
                    >
                      <span className="text-lg">➕</span>
                      <span className="text-xs font-bold">Boshqa klub</span>
                    </button>
                  </div>
                </div>

                {/* Difficulty & Mode Settings */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                      Qiyinchilik Darajasi
                    </label>
                    <div className="flex rounded-xl bg-slate-950 p-1 border border-slate-800">
                      {["Oson", "Muntazam", "Qiyin"].map((d) => (
                        <button
                          key={d}
                          onClick={() => setDifficulty(d)}
                          className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                            difficulty === d 
                              ? "bg-emerald-500 text-black shadow-md" 
                              : "text-slate-400 hover:text-slate-200"
                          }`}
                          id={`difficulty-${d}`}
                        >
                          {d}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                      Generatsiya Tizimi
                    </label>
                    <div className="flex rounded-xl bg-slate-950 p-1 border border-slate-800">
                      <button
                        onClick={() => setIsAiDriven(true)}
                        className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1 cursor-pointer ${
                          isAiDriven 
                            ? "bg-emerald-500 text-black shadow-md" 
                            : "text-slate-400 hover:text-slate-200"
                        }`}
                        id="ai-mode-btn"
                      >
                        <Sparkles className="w-3.5 h-3.5" /> Dynamic AI
                      </button>
                      <button
                        onClick={() => setIsAiDriven(false)}
                        className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1 cursor-pointer ${
                          !isAiDriven 
                            ? "bg-emerald-500 text-black shadow-md" 
                            : "text-slate-400 hover:text-slate-200"
                        }`}
                        id="classic-mode-btn"
                      >
                        <Sliders className="w-3.5 h-3.5" /> Klassik
                      </button>
                    </div>
                  </div>
                </div>

                {/* Action CTA */}
                <button
                  onClick={startGame}
                  className="w-full bg-gradient-to-r from-emerald-500 via-teal-500 to-yellow-500 hover:from-emerald-400 hover:via-teal-400 hover:to-yellow-400 text-black font-black py-4 px-6 rounded-2xl shadow-xl shadow-emerald-950/30 flex items-center justify-center gap-2 tracking-wide text-sm cursor-pointer transform hover:scale-[1.01] active:scale-[0.99] transition-all"
                  id="start-contract-btn"
                >
                  SHARTNOMANI IMZOLASH <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                </button>

              </div>
            </motion.div>
          </main>
        ) : (
          
          /* ACTIVE GAME INTERFACE - Bento Layout */
          <div className="flex-1 flex flex-col gap-6 pb-12">
            
            {/* Dashboard Metrics (Bento Row 1) */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4" id="metrics-panel">
              <div className="bg-slate-900 p-4 border border-slate-800 rounded-xl flex flex-col justify-between">
                <p className="text-[10px] text-slate-400 uppercase mb-1 font-bold">💰 Budjet</p>
                <div className="flex items-end justify-between gap-2">
                  <span className={`text-2xl font-bold font-sans ${getMetricTextColor(gameState.metrics.budjet)}`}>
                    {gameState.metrics.budjet}%
                  </span>
                  <div className="w-16 h-1.5 bg-slate-800 rounded-full mb-2">
                    <div 
                      className={`h-full rounded-full transition-all duration-1000 ${getMetricColor(gameState.metrics.budjet)}`}
                      style={{ width: `${gameState.metrics.budjet}%` }}
                    />
                  </div>
                </div>
              </div>
              <div className="bg-slate-900 p-4 border border-slate-800 rounded-xl flex flex-col justify-between">
                <p className="text-[10px] text-slate-400 uppercase mb-1 font-bold">🤝 Ichki Muhit</p>
                <div className="flex items-end justify-between gap-2">
                  <span className={`text-2xl font-bold font-sans ${getMetricTextColor(gameState.metrics.ichkiMuhit)}`}>
                    {gameState.metrics.ichkiMuhit}%
                  </span>
                  <div className="w-16 h-1.5 bg-slate-800 rounded-full mb-2">
                    <div 
                      className={`h-full rounded-full transition-all duration-1000 ${getMetricColor(gameState.metrics.ichkiMuhit)}`}
                      style={{ width: `${gameState.metrics.ichkiMuhit}%` }}
                    />
                  </div>
                </div>
              </div>
              <div className="bg-slate-900 p-4 border border-slate-800 rounded-xl flex flex-col justify-between">
                <p className="text-[10px] text-slate-400 uppercase mb-1 font-bold">🏆 Natija</p>
                <div className="flex items-end justify-between gap-2">
                  <span className={`text-2xl font-bold font-sans ${getMetricTextColor(gameState.metrics.natija)}`}>
                    {gameState.metrics.natija}%
                  </span>
                  <div className="w-16 h-1.5 bg-slate-800 rounded-full mb-2">
                    <div 
                      className={`h-full rounded-full transition-all duration-1000 ${getMetricColor(gameState.metrics.natija)}`}
                      style={{ width: `${gameState.metrics.natija}%` }}
                    />
                  </div>
                </div>
              </div>
              <div className="bg-slate-900 p-4 border border-slate-800 rounded-xl flex flex-col justify-between">
                <p className="text-[10px] text-slate-400 uppercase mb-1 font-bold">📣 Muxlislar</p>
                <div className="flex items-end justify-between gap-2">
                  <span className={`text-2xl font-bold font-sans ${getMetricTextColor(gameState.metrics.muxlislar)}`}>
                    {gameState.metrics.muxlislar}%
                  </span>
                  <div className="w-16 h-1.5 bg-slate-800 rounded-full mb-2">
                    <div 
                      className={`h-full rounded-full transition-all duration-1000 ${getMetricColor(gameState.metrics.muxlislar)}`}
                      style={{ width: `${gameState.metrics.muxlislar}%` }}
                    />
                  </div>
                </div>
              </div>
              <div className="bg-slate-900 p-4 border border-slate-800 rounded-xl flex flex-col justify-between col-span-2 sm:col-span-1">
                <p className="text-[10px] text-slate-400 uppercase mb-1 font-bold">💼 Rahbariyat</p>
                <div className="flex items-end justify-between gap-2">
                  <span className={`text-2xl font-bold font-sans ${getMetricTextColor(gameState.metrics.rahbariyat)}`}>
                    {gameState.metrics.rahbariyat}%
                  </span>
                  <div className="w-16 h-1.5 bg-slate-800 rounded-full mb-2">
                    <div 
                      className={`h-full rounded-full transition-all duration-1000 ${getMetricColor(gameState.metrics.rahbariyat)}`}
                      style={{ width: `${gameState.metrics.rahbariyat}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Main Bento Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* LEFT COLUMN: PUBLIC ECHO & TABS (lg:col-span-4 flex flex-col gap-6) */}
              <section className="lg:col-span-4 flex flex-col gap-6" id="left-sidebar-panel">
                
                {/* Tab Navigation buttons */}
                <div className="bg-slate-900 p-2.5 border border-slate-800 rounded-2xl shadow-lg" id="nav-tabs">
                  <span className="block text-[10px] text-slate-500 uppercase mb-2 ml-1 font-mono tracking-wider">Bo'limni tanlang</span>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      onClick={() => setActiveTab("crisis")}
                      className={`py-3 text-[10px] uppercase tracking-wider font-bold rounded-xl flex flex-col items-center gap-1.5 cursor-pointer transition-all ${
                        activeTab === "crisis" 
                          ? "bg-emerald-500 text-black shadow-md shadow-emerald-500/20" 
                          : "bg-slate-950 text-slate-400 hover:text-slate-200 hover:bg-slate-950/80 border border-slate-800/40"
                      }`}
                      id="tab-crisis"
                    >
                      <MessageSquare className="w-4 h-4" /> Inqiroz
                    </button>
                    <button
                      onClick={() => setActiveTab("squad")}
                      className={`py-3 text-[10px] uppercase tracking-wider font-bold rounded-xl flex flex-col items-center gap-1.5 cursor-pointer transition-all ${
                        activeTab === "squad" 
                          ? "bg-emerald-500 text-black shadow-md shadow-emerald-500/20" 
                          : "bg-slate-950 text-slate-400 hover:text-slate-200 hover:bg-slate-950/80 border border-slate-800/40"
                      }`}
                      id="tab-squad"
                    >
                      <Users className="w-4 h-4" /> Tarkib
                    </button>
                    <button
                      onClick={() => setActiveTab("history")}
                      className={`py-3 text-[10px] uppercase tracking-wider font-bold rounded-xl flex flex-col items-center gap-1.5 cursor-pointer transition-all ${
                        activeTab === "history" 
                          ? "bg-emerald-500 text-black shadow-md shadow-emerald-500/20" 
                          : "bg-slate-950 text-slate-400 hover:text-slate-200 hover:bg-slate-950/80 border border-slate-800/40"
                      }`}
                      id="tab-history"
                    >
                      <TrendingUp className="w-4 h-4" /> Kundalik
                    </button>
                  </div>
                </div>

                {/* Sensation Headline Panel */}
                <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 relative overflow-hidden shadow-lg" id="press-panel">
                  <div className="absolute top-0 right-0 px-3 py-1 bg-rose-600 text-[10px] font-black text-white uppercase tracking-wider rounded-bl-xl">
                    REAKSION
                  </div>
                  <h2 className="text-xs font-black text-slate-500 uppercase tracking-tighter mb-3 flex items-center">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span> Ommaviy Axborot Vositalari
                  </h2>
                  <div className="border-t border-slate-800/80 pt-3">
                    <p className="text-[10px] text-rose-400 mb-1 font-bold uppercase tracking-widest">Sarlavha: Championat.asia</p>
                    <p className="text-sm font-black leading-snug text-slate-200 italic">
                      "{gameState.currentTurn.pressHeadline}"
                    </p>
                  </div>
                </div>

                {/* Tribal Reactions (Telegram Feed) */}
                <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 flex-grow shadow-lg" id="reactions-panel">
                  <h2 className="text-xs font-black text-slate-500 uppercase tracking-tighter mb-4 flex items-center">
                    <span className="w-2 h-2 bg-emerald-500 rounded-full mr-2 animate-pulse"></span> Muxlislar va Matbuot
                  </h2>
                  <div className="space-y-4 max-h-[300px] overflow-y-auto pr-1" id="fan-comments-list">
                    {gameState.currentTurn.fanReactions.map((f, idx) => (
                      <div key={idx} className="bg-slate-950 p-3 rounded-xl border-l-4 border-emerald-500/80">
                        <p className="text-[10px] font-bold mb-1" style={{ color: f.avatarColor }}>{f.username}</p>
                        <p className="text-xs italic font-medium text-slate-300">"{f.comment}"</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Match Card Preview if present */}
                {gameState.currentTurn.matchPreview && (
                  <div className="bg-gradient-to-r from-slate-900 to-slate-950 border border-slate-800 rounded-2xl p-4 flex justify-between items-center shadow-lg" id="match-preview-card">
                    <div>
                      <span className="text-[9px] font-bold text-emerald-400 tracking-wider uppercase">Derbi Tayyorgarligi</span>
                      <h4 className="font-black text-xs text-slate-100 tracking-tight mt-0.5">Raqib: VS {gameState.currentTurn.matchPreview.opponent}</h4>
                      <span className="text-[10px] text-slate-400 font-medium">Qiyinchilik: {gameState.currentTurn.matchPreview.difficulty}</span>
                    </div>
                    <div className="flex items-center gap-1.5 p-1 bg-slate-950 border border-slate-850 rounded-xl shadow-inner">
                      <ClubLogo clubName={gameState.clubName} size="sm" />
                      <span className="text-[8px] font-black font-mono text-slate-600">VS</span>
                      <ClubLogo clubName={gameState.currentTurn.matchPreview.opponent} size="sm" />
                    </div>
                  </div>
                )}

                {/* Game Manual Banner */}
                <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-4 text-[10px] text-slate-400 space-y-1.5 shadow-md">
                  <h4 className="font-bold text-slate-300 uppercase tracking-wider">💡 Qo'llanma:</h4>
                  <p>• Har bir parametrning 0% ga tushib ketishiga yo'l qo'ymang.</p>
                  <p>• Tanlovlaringiz jamoa kiyinish xonasidagi futbolchilar kayfiyatiga bevosita ta'sir qiladi.</p>
                </div>

              </section>

              {/* RIGHT COLUMN: ACTIVE GAME ENGINE (lg:col-span-8 flex flex-col gap-6) */}
              <main className="lg:col-span-8 flex flex-col gap-6">

                {loading ? (
                  /* Dynamic API loading spinner */
                  <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-12 text-center shadow-xl flex flex-col items-center justify-center min-h-[400px]">
                    <div className="relative">
                      <div className="w-14 h-14 border-4 border-slate-800 border-t-emerald-500 rounded-full animate-spin" />
                      <Sparkles className="w-6 h-6 text-yellow-300 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-bounce" />
                    </div>
                    <h3 className="text-lg font-black mt-6">AI Inqirozni Generatsiya Qilmoqda...</h3>
                    <p className="text-xs text-slate-400 mt-2 max-w-sm mx-auto">
                      Gemini modeli o'zbek futbolidagi haqiqiy vaziyatlardan kelib chiqib, yangi inqiroz, transfer takliflari yoki matbuot janjal ssenariysini tayyorlamoqda.
                    </p>
                  </div>
                ) : gameState.gameOver ? (
                  
                  /* GAME OVER SCREEN */
                  <motion.div 
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="bg-slate-900 border-2 border-dashed border-red-500/30 rounded-3xl p-8 text-center shadow-2xl relative overflow-hidden"
                    id="game-over-screen"
                  >
                    <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500" />
                    
                    <div className="mx-auto w-16 h-16 bg-red-900/30 border border-red-800/50 rounded-2xl flex items-center justify-center mb-6">
                      <ShieldAlert className="w-9 h-9 text-red-500" />
                    </div>

                    <h2 className="text-3xl font-black tracking-tight text-red-500 uppercase">Mavsum Yakunlandi!</h2>
                    <p className="text-sm font-mono text-slate-400 mt-1">Sizning murabbiylik faoliyatingiz xulosasi</p>

                    <div className="my-6 bg-slate-950 p-5 rounded-2xl border border-slate-800/80 text-left">
                      <p className="text-slate-200 leading-relaxed text-sm">
                        {gameState.gameOverReason}
                      </p>
                    </div>

                    {/* Career achievements based on tenure */}
                    <div className="bg-slate-950/40 p-4 rounded-xl border border-slate-800/50 mb-6 text-xs text-left space-y-2">
                      <h4 className="font-bold uppercase tracking-wider text-slate-400 mb-1 flex items-center gap-1.5">
                        <Trophy className="w-3.5 h-3.5 text-yellow-500" /> Erishilgan yutuqlar
                      </h4>
                      <div>• Jami boshqarilgan haftalar: <span className="font-mono font-bold text-emerald-400">{gameState.turnIndex} ta</span></div>
                      <div>• Qabul qilingan muhim qarorlar: <span className="font-mono font-bold text-teal-400">{gameState.history.length} ta</span></div>
                      <div>• Yakuniy Muxlislar roziligi: <span className="font-mono font-bold text-amber-400">{gameState.metrics.muxlislar}%</span></div>
                      <div>• Yakuniy Rahbariyat ishonchi: <span className="font-mono font-bold text-blue-400">{gameState.metrics.rahbariyat}%</span></div>
                    </div>

                    <button
                      onClick={startGame}
                      className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-black py-4 px-6 rounded-2xl shadow-xl shadow-emerald-950/20 flex items-center justify-center gap-2 cursor-pointer transition-all"
                      id="new-career-btn"
                    >
                      <RefreshCw className="w-4 h-4 stroke-[2.5]" /> YANGI KARYERA BOSHLASH
                    </button>
                  </motion.div>

                ) : activeTab === "crisis" ? (
                  
                  /* CRISIS SCREEN */
                  <AnimatePresence mode="wait">
                    {!showResultScreen ? (
                      
                      /* CRISIS CARD & QUESTIONS - High Contrast Spotlight styling */
                      <motion.div 
                        key="crisis-content"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="space-y-6"
                        id="active-crisis-view"
                      >
                        {/* Weekly Crisis Card */}
                        <div className="bg-slate-100 text-slate-900 p-6 md:p-8 rounded-3xl flex flex-col shadow-xl border border-slate-200">
                          
                          {/* Dynamic category badge */}
                          <div className="flex justify-between items-center mb-4">
                            <span className="px-2.5 py-1 bg-rose-600 text-white rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center gap-1 animate-pulse">
                              <Flame className="w-3 h-3" /> HAFTALIK INQIROZ • {gameState.turnIndex}-HAFTA
                            </span>
                            <span className="text-[10px] text-slate-500 font-mono">
                              {gameState.isAiDriven ? "⚡ Gemini Live Engine" : "⚙️ Klasik ssenariy"}
                            </span>
                          </div>

                          <h2 className="text-xl md:text-2xl font-black tracking-tight text-slate-950 leading-tight">
                            {gameState.currentTurn.crisisTitle}
                          </h2>

                          <p className="text-sm md:text-base text-slate-800 leading-relaxed mt-4 border-l-4 border-rose-500 pl-4 py-1">
                            {gameState.currentTurn.crisisDescription}
                          </p>

                          {/* Journalist Microphone Confrontation Box inside high contrast card */}
                          <div className="mt-6 bg-slate-900 text-white p-5 rounded-xl relative shadow-md">
                            <span className="absolute -top-3 left-4 bg-amber-500 text-slate-950 px-2 py-0.5 text-[10px] font-bold rounded">MICROPHONE ON</span>
                            <p className="text-xs font-bold text-slate-400 italic mb-1.5 tracking-wide uppercase">
                              Sport Jurnalisti Savoli:
                            </p>
                            <p className="text-base font-semibold italic leading-relaxed text-slate-200">
                              "{gameState.currentTurn.journalistQuestion}"
                            </p>
                          </div>
                        </div>

                        {/* Choice Variants in Bento Grid style */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" id="crisis-options-list">
                          {gameState.currentTurn.options.map((opt) => (
                            <button
                              key={opt.id}
                              onClick={() => handleSelectOption(opt)}
                              className="group bg-slate-900 border border-slate-800 hover:border-emerald-500/50 p-5 rounded-2xl transition-all hover:bg-slate-950 text-left relative overflow-hidden cursor-pointer"
                              id={`option-${opt.id}`}
                            >
                              {/* Glowing indicator line */}
                              <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity" />

                              <span className="text-emerald-500 group-hover:text-emerald-400 text-[10px] font-black block mb-1 tracking-wider uppercase">
                                VARIANT {opt.id}
                              </span>
                              <span className="text-sm font-bold leading-tight block text-slate-100 group-hover:text-emerald-300 transition-colors mb-2">
                                "{opt.text}"
                              </span>
                              <span className="text-xs text-slate-400 font-normal leading-relaxed block">
                                {opt.impactDescription}
                              </span>
                            </button>
                          ))}
                        </div>

                      </motion.div>
                    ) : (
                      
                      /* INTERACTIVE MATCH SIMULATOR & DECISION RESOLUTION */
                      <motion.div 
                        key="match-content"
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        className="space-y-6"
                        id="match-resolution-view"
                      >
                        {/* Decision Summary Card */}
                        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl relative overflow-hidden">
                          <div className="absolute top-0 left-0 w-1.5 h-full bg-emerald-500" />
                          <div className="flex items-center gap-2 mb-3 pl-2">
                            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                            <h3 className="text-xs font-black text-emerald-400 uppercase tracking-wider">QAROR QABUL QILINDI</h3>
                          </div>
                          <p className="text-sm text-slate-200 leading-relaxed bg-slate-950 p-4 rounded-xl border border-slate-800 pl-4">
                            {currentResultText}
                          </p>

                          {/* Impact Details Grid */}
                          {impactDetails && (
                            <div className="grid grid-cols-5 gap-2 mt-4 text-center">
                              {(Object.entries(impactDetails) as Array<[keyof Metrics, number]>).map(([key, val]) => (
                                <div key={key} className="p-2.5 bg-slate-950 rounded-xl border border-slate-800/80 text-[10px]">
                                  <div className="text-slate-500 uppercase font-black text-[8px] mb-0.5 tracking-wider">{key}</div>
                                  <div className={`font-mono font-black ${val > 0 ? "text-emerald-400" : val < 0 ? "text-rose-400" : "text-slate-400"}`}>
                                    {val > 0 ? `+${val}` : val}
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Match Day Ticker */}
                        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl relative overflow-hidden" id="match-ticker-card">
                          {/* Stadium texture overlay */}
                          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.06),transparent)] pointer-events-none" />

                          <div className="flex justify-between items-center border-b border-slate-800 pb-3 mb-4">
                            <span className="px-2.5 py-1 bg-emerald-950 text-emerald-400 border border-emerald-800/40 rounded-lg text-[9px] font-black uppercase tracking-wider flex items-center gap-1.5">
                              ⚽ MATCH DAY • O'YIN KUNI
                            </span>
                            {simulatingMatch ? (
                              <span className="text-[10px] text-amber-400 font-mono uppercase tracking-wider animate-pulse flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" /> JONLI SIMULYATSIYA...
                              </span>
                            ) : (
                              <span className="text-[10px] text-emerald-400 font-mono uppercase tracking-wider">Baxslar yakunlandi</span>
                            )}
                          </div>

                          {/* Score Board */}
                          <div className="text-center py-6 bg-slate-950 rounded-2xl border border-slate-800/80 mb-6 relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />
                            <div className="flex justify-center items-center gap-4 md:gap-6 px-4">
                              <div className="flex items-center justify-end gap-3 w-1/3 text-right">
                                <div className="hidden sm:block">
                                  <h4 className="font-black tracking-tight text-xs md:text-sm text-slate-100 uppercase">{gameState.clubName}</h4>
                                  <span className="text-[9px] font-mono text-slate-500">Muxlislar: {gameState.metrics.muxlislar}%</span>
                                </div>
                                <ClubLogo clubName={gameState.clubName} size="md" />
                              </div>
                              
                              <div className="px-5 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xl md:text-2xl font-black font-mono tracking-wider text-yellow-400 min-w-[100px] shadow-lg shadow-black/40">
                                {matchScore}
                              </div>

                              <div className="flex items-center justify-start gap-3 w-1/3 text-left">
                                <ClubLogo clubName={gameState.currentTurn.matchPreview?.opponent || "FC Nasaf"} size="md" />
                                <div className="hidden sm:block">
                                  <h4 className="font-black tracking-tight text-xs md:text-sm text-slate-100 uppercase">
                                    {gameState.currentTurn.matchPreview?.opponent || "Nasaf"}
                                  </h4>
                                  <span className="text-[9px] font-mono text-slate-500">
                                    Qiyinchilik: {gameState.currentTurn.matchPreview?.difficulty || "O'rtacha"}
                                  </span>
                                </div>
                              </div>
                            </div>
                            {/* Mobile Team Names underneath score bar */}
                            <div className="flex sm:hidden justify-between px-6 mt-4 text-[10px] font-black tracking-tight text-slate-400 uppercase">
                              <span>{gameState.clubName}</span>
                              <span>{gameState.currentTurn.matchPreview?.opponent || "FC Nasaf"}</span>
                            </div>
                          </div>

                          {/* Live commentary events log */}
                          <div className="space-y-2.5 max-h-[180px] overflow-y-auto pr-2" id="commentary-list">
                            {matchEvents.map((evt, idx) => (
                              <motion.div 
                                key={idx}
                                initial={{ opacity: 0, x: -5 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs text-slate-300 font-medium flex items-start gap-2.5"
                              >
                                <span className="shrink-0 mt-0.5">{evt.includes("GOOOOL") || evt.includes("Gol") ? "🔥" : "📣"}</span>
                                <p className="leading-relaxed">{evt}</p>
                              </motion.div>
                            ))}
                          </div>

                          {/* Proceed action CTA */}
                          {!simulatingMatch && (
                            <motion.button
                              initial={{ opacity: 0, y: 5 }}
                              animate={{ opacity: 1, y: 0 }}
                              onClick={handleProceedToNextTurn}
                              className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-black py-4 px-6 rounded-2xl mt-6 flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-emerald-500/10 transform hover:scale-[1.01] transition-all"
                              id="next-week-btn"
                            >
                              NAVBATDAGI HAFTAGA O'TISH <ChevronRight className="w-5 h-5 stroke-[2.5]" />
                            </motion.button>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                ) : activeTab === "squad" ? (
                  
                  /* SQUAD PANEL (Futbolchilar Xarakteri) */
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-6"
                    id="squad-view"
                  >
                    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl">
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-4 border-b border-slate-800 pb-4">
                        <div>
                          <h3 className="text-lg font-black tracking-tight flex items-center gap-2">
                            <Users className="w-5 h-5 text-emerald-400" /> Klub Tarkibi & Futbolchilar
                          </h3>
                          <p className="text-xs text-slate-400 mt-0.5">Har bir futbolchining o'z xarakteri, salohiyati va ruhan barqarorligi bor.</p>
                        </div>
                        <span className="px-2.5 py-1 bg-emerald-950 text-emerald-400 border border-emerald-800/40 rounded-lg text-xs font-mono font-bold">
                          Jami: {squad.length} nafar
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4" id="squad-players-list">
                        {squad.map((player) => (
                          <div 
                            key={player.id}
                            className="bg-slate-950 border border-slate-800/80 rounded-2xl p-4 flex flex-col justify-between hover:border-emerald-500/30 transition-all group animate-fadeIn"
                          >
                            <div>
                              <div className="flex justify-between items-start gap-2 mb-2">
                                <div className="flex items-center gap-2">
                                  <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-sm font-bold">
                                    ⚽
                                  </div>
                                  <div>
                                    <h4 className="font-bold text-sm text-slate-100 group-hover:text-emerald-400 transition-colors">{player.name}</h4>
                                    <span className="text-[9px] px-1.5 py-0.5 bg-slate-900 border border-slate-800 rounded text-slate-400 font-mono font-bold uppercase">{player.position}</span>
                                  </div>
                                </div>
                                <span className="text-xs font-black font-mono px-2 py-0.5 bg-slate-900 border border-slate-800 rounded-lg text-yellow-500">
                                  OVR {player.rating}
                                </span>
                              </div>
                              <p className="text-[10px] text-slate-500 font-mono">Ego: <span className="text-emerald-400 font-bold">{player.personality}</span></p>
                              <p className="text-[10px] text-slate-400 italic max-w-sm mt-1 mb-3">{player.sub}</p>
                            </div>

                            <div className="flex justify-between items-center border-t border-slate-900 pt-3">
                              <div className="flex items-center gap-1.5">
                                <span className="text-[10px] text-slate-400">Ruh (Morale):</span>
                                <span className={`font-mono font-black text-xs ${player.morale >= 70 ? "text-emerald-400" : player.morale >= 40 ? "text-amber-400" : "text-rose-400 animate-pulse"}`}>
                                  {player.morale}%
                                </span>
                              </div>
                              <button
                                onClick={() => handlePlayerTalk(player)}
                                className="px-2.5 py-1 bg-slate-900 hover:bg-emerald-500 hover:text-black border border-slate-800 rounded-lg text-[10px] font-bold text-slate-300 cursor-pointer transition-colors"
                              >
                                Gaplashish 💬
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>

                    </div>
                  </motion.div>

                ) : (
                  
                  /* JOURNAL HISTORY LOG */
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-6"
                    id="history-view"
                  >
                    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl">
                      <div className="border-b border-slate-800 pb-3 mb-4">
                        <h3 className="text-lg font-black tracking-tight flex items-center gap-2">
                          <TrendingUp className="w-5 h-5 text-emerald-400" /> Qarorlar Jurnali (Boshqaruv Tarixi)
                        </h3>
                        <p className="text-xs text-slate-400 mt-0.5">Sizning klubda qoldirgan izlaringiz va qabul qilingan muhim qarorlar.</p>
                      </div>

                      {gameState.history.length === 0 ? (
                        <div className="py-12 text-center text-slate-500 text-xs flex flex-col items-center justify-center">
                          <Info className="w-8 h-8 text-slate-600 mb-2" />
                          Siz hozircha hech qanday qaror qabul qilmadingiz. Birinchi turnni o'ynang!
                        </div>
                      ) : (
                        <div className="space-y-4" id="history-logs-list">
                          {gameState.history.map((h, idx) => (
                            <div key={idx} className="bg-slate-950 border border-slate-800 rounded-2xl p-5 space-y-3 relative overflow-hidden">
                              <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500" />
                              <div className="flex justify-between items-center pl-2">
                                <span className="px-2 py-0.5 bg-emerald-950 text-emerald-400 border border-emerald-800/40 rounded text-[9px] font-black uppercase font-mono">
                                  {h.turnIndex}-HAFTA
                                </span>
                                <span className="text-[10px] text-slate-500 font-mono font-bold">Qaror: VARIANT {h.selectedOptionId}</span>
                              </div>
                              <div className="pl-2">
                                <h4 className="font-black text-sm text-slate-100">{h.crisisTitle}</h4>
                                <p className="text-xs text-slate-300 italic mt-1.5 border-l-2 border-slate-800 pl-2">" {h.selectedOptionText} "</p>
                              </div>
                              <div className="grid grid-cols-5 gap-1.5 pt-1 text-center">
                                {(Object.entries(h.metricsAfter) as Array<[keyof Metrics, number]>).map(([key, val]) => {
                                  const diff = val - (h.metricsBefore[key] || 50);
                                  return (
                                    <div key={key} className="p-2 bg-slate-900 border border-slate-800 rounded-xl text-[9px]">
                                      <div className="text-slate-500 uppercase font-black text-[8px] mb-0.5 tracking-wider">{key}</div>
                                      <div className={`font-mono font-bold ${diff > 0 ? "text-emerald-400" : diff < 0 ? "text-rose-400" : "text-slate-400"}`}>
                                        {diff > 0 ? `+${diff}` : diff}
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}

              </main>

            </div>
          </div>
        )}

        {/* Footer info branding */}
        <footer className="mt-8 flex flex-col sm:flex-row justify-between items-center text-[10px] text-slate-600 font-mono tracking-tighter border-t border-slate-900 pt-6 gap-2">
          <span>SIMULATION ENGINE v4.2 // ENGINE_CORE: PERSISTENT_REACTIONS_ENABLED</span>
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" /> TIZIM TAYYOR. QAROR QABUL QILING.
          </span>
        </footer>

        {/* Talk Player Dialog Modal */}
        <AnimatePresence>
          {talkedPlayer && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn"
              onClick={() => setTalkedPlayer(null)}
            >
              <motion.div
                initial={{ scale: 0.95, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 15 }}
                className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-md w-full shadow-2xl relative overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Glowing decoration */}
                <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-emerald-500 to-teal-500" />
                
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">💬</span>
                    <h3 className="text-sm font-bold uppercase text-slate-400 tracking-wider">Shaxsiy Suhbat</h3>
                  </div>
                  <button
                    onClick={() => setTalkedPlayer(null)}
                    className="p-1 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-3 bg-slate-950 p-3 rounded-xl border border-slate-850">
                    <div className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-lg font-bold text-emerald-400">
                      ⚽
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-100">{talkedPlayer.name}</h4>
                      <span className="text-[10px] text-emerald-400 font-mono">Jamoa Futbolchisi</span>
                    </div>
                  </div>

                  <p className="text-sm text-slate-200 italic leading-relaxed bg-slate-950 p-4 rounded-xl border border-slate-850">
                    {talkedPlayer.message}
                  </p>
                </div>

                <button
                  onClick={() => setTalkedPlayer(null)}
                  className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-black py-3 rounded-xl mt-6 cursor-pointer transition-all"
                >
                  SUHBATNI YAKUNLASH
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
