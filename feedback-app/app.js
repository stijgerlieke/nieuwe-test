(() => {
  const $ = (id) => document.getElementById(id);
  const translations = {
    nl:{subtitle:"Speel, geef feedback, klaar!",welcome:"Jouw mening telt.",intro:"Kies je taal en spel. Na ieder level krijg je één korte feedbackvraag.",name:"1. Hoe heet je?",language:"2. Kies je taal",game:"3. Hoe wil je feedback geven?",start:"Start de challenge",levels:["Even inkomen","Lekker bezig!","Je hebt het ritme te pakken","Nog één stap verder","De laatste uitdaging"],questions:["Wat ging er volgens jou goed in de samenwerking?","Wat kan er beter aan mijn communicatie of houding?","Wanneer vond je mijn hulp of inzet waardevol?","Wat zou ik de volgende keer anders kunnen doen?","Is er nog iets dat je mij wilt meegeven?"],next:"Volgende",finish:"Bedankt voor je feedback!",done:"Je antwoorden zijn verstuurd. Fijn dat je hebt meegedaan.",placeholder:"Typ hier je antwoord...",nameRequired:"Vul eerst je naam in.",answerRequired:"Vul alsjeblieft je feedback in.",play:"Speel level",formOnly:"Je hebt gekozen voor alleen het feedbackformulier."},
    en:{subtitle:"Play, give feedback, done!",welcome:"Your opinion matters.",intro:"Choose your language and game. After each level, you’ll get one short feedback question.",name:"1. What is your name?",language:"2. Choose your language",game:"3. How would you like to give feedback?",start:"Start challenge",levels:["Warm-up","Nice work!","You're getting the hang of it","One step further","The final challenge"],questions:["What do you think went well in our collaboration?","What could I improve about my communication or attitude?","When did you find my help or effort valuable?","What could I do differently next time?","Is there anything else you would like to tell me?"],next:"Next",finish:"Thanks for your feedback!",done:"Your answers have been submitted. Thanks for taking part.",placeholder:"Type your answer here...",nameRequired:"Please enter your name.",answerRequired:"Please enter your feedback.",play:"Play level",formOnly:"You chose the feedback form only."},
    pl:{subtitle:"Zagraj, przekaż opinię i gotowe!",welcome:"Twoja opinia jest ważna.",intro:"Wybierz język i grę. Po każdym poziomie pojawi się jedno krótkie pytanie.",name:"1. Jak masz na imię?",language:"2. Wybierz język",game:"3. Jak chcesz przekazać opinię?",start:"Rozpocznij",levels:["Rozgrzewka","Dobra robota!","Łapiesz rytm","Jeszcze jeden krok","Ostatnie wyzwanie"],questions:["Co Twoim zdaniem dobrze działało we współpracy?","Co mogę poprawić w komunikacji lub podejściu?","Kiedy moja pomoc lub zaangażowanie były wartościowe?","Co mogę następnym razem zrobić inaczej?","Czy chcesz mi jeszcze coś przekazać?"],next:"Dalej",finish:"Dziękuję za opinię!",done:"Odpowiedzi zostały wysłane. Dziękuję za udział.",placeholder:"Wpisz tutaj odpowiedź...",nameRequired:"Najpierw wpisz swoje imię.",answerRequired:"Wpisz swoją opinię.",play:"Zagraj",formOnly:"Wybrano sam formularz opinii."},
    hu:{subtitle:"Játssz, adj visszajelzést, kész!",welcome:"Számít a véleményed.",intro:"Válaszd ki a nyelvet és a játékot. Minden szint után egy rövid kérdés következik.",name:"1. Hogy hívnak?",language:"2. Válassz nyelvet",game:"3. Hogyan szeretnél visszajelzést adni?",start:"Kezdés",levels:["Bemelegítés","Szép munka!","Kezdesz belejönni","Még egy lépés","Az utolsó kihívás"],questions:["Szerinted mi működött jól az együttműködésben?","Min javíthatnék a kommunikációmban vagy a hozzáállásomban?","Mikor volt értékes a segítségem vagy az erőfeszítésem?","Mit csinálhatnék másképp legközelebb?","Van még valami, amit szeretnél elmondani?"],next:"Tovább",finish:"Köszönöm a visszajelzést!",done:"A válaszokat elküldtük. Köszönöm, hogy részt vettél.",placeholder:"Írd ide a válaszod...",nameRequired:"Először add meg a neved.",answerRequired:"Kérlek, írd be a visszajelzésed.",play:"Játék indítása",formOnly:"A csak visszajelzési űrlapot választottad."}
  };
  const interfaceTranslations={
    nl:{welcomeEyebrow:"WELKOM",namePlaceholder:"Vul je naam in",privacy:"Je antwoorden zijn alleen zichtbaar voor de beheerder.",gameHint:"Gebruik de knop of spatiebalk.",answerHint:"Een paar zinnen is genoeg.",cards:{aa:"Schiet pijlen in de draaiende cirkel",geometry:"Spring over obstakels",flappy:"Tik om te vliegen en ontwijk de poorten",form:"Alleen de feedbackvragen"},formTitle:"Geen spel",actions:{aa:"Schiet pijl",geometry:"Spring",flappy:"Vlieg!","default":"Tik om te spelen"},levelWord:"Level",levelCounter:"LEVEL {current} / 5",feedbackCounter:"FEEDBACKVRAAG {current} / 5",levelIntro:["Heel makkelijk: probeer het spel uit.","Een klein beetje sneller.","Let goed op het ritme.","Iets meer uitdaging, jij kunt dit.","De laatste ronde – succes!"],aaInstruction:"Tik op de knop om een pijl te schieten. Doel: {count} pijlen.",geometryInstruction:"START → FINISH · Spring door de stad en ontwijk de driehoeken.",flappyInstruction:"Tik of druk op spatie om te vliegen. Doel: {count} poorten.",otherInstruction:"Voltooi de korte opdracht.",aaOverlay:"Schiet {count} pijlen in het draaiende rondje.",geometryOverlay:"START → FINISH: spring door de neonstad en ontwijk de driehoeken.",flappyOverlay:"Tik om op te stijgen en vlieg door {count} poorten.",arrowCount:"{current}/{goal} pijlen",geometryStart:"START",geometryFinish:"FINISH",seconds:"{count}s",geometryCollision:"RAAK! EVEN TERUG...",flappyCount:"POORTEN  {current}/{goal}",flappyStart:"TIK OM TE VLIEGEN",flappyCrashTitle:"Botsing!",flappyCrashText:"Je raakte een poort. Probeer dit level opnieuw.",retry:"Opnieuw",successTitle:"Goed gedaan!",successText:"Je mag door naar de feedbackvraag.",submit:"Versturen",finishEyebrow:"CHALLENGE VOLTOOID",footer:"Kort, leuk en vertrouwelijk",sendError:"Versturen via Supabase is niet gelukt. Controleer config.js en de Edge Function submit-feedback. Je antwoorden zijn nog niet bevestigd.",feedbackCount:"5 feedbackvragen",formSummary:"Alleen formulier",flagLabels:{nl:"Nederlandse vlag",en:"Engelse vlag",pl:"Poolse vlag",hu:"Hongaarse vlag"}},
    en:{welcomeEyebrow:"WELCOME",namePlaceholder:"Enter your name",privacy:"Your answers are only visible to the administrator.",gameHint:"Use the button or spacebar.",answerHint:"A few sentences are enough.",cards:{aa:"Shoot arrows into the spinning circle",geometry:"Jump over obstacles",flappy:"Tap to fly and avoid the gates",form:"Feedback questions only"},formTitle:"No game",actions:{aa:"Shoot arrow",geometry:"Jump",flappy:"Flap!","default":"Tap to play"},levelWord:"Level",levelCounter:"LEVEL {current} / 5",feedbackCounter:"FEEDBACK QUESTION {current} / 5",levelIntro:["Easy start: try the game.","A little faster.","Watch the rhythm.","A bigger challenge—you can do it.","The final round—good luck!"],aaInstruction:"Tap the button to shoot an arrow. Goal: {count} arrows.",geometryInstruction:"START → FINISH · Jump through the city and dodge the triangles.",flappyInstruction:"Tap or press space to fly. Goal: {count} gates.",otherInstruction:"Complete the short challenge.",aaOverlay:"Shoot {count} arrows into the spinning circle.",geometryOverlay:"START → FINISH: jump through the neon city and dodge the triangles.",flappyOverlay:"Tap to flap and fly through {count} gates.",arrowCount:"{current}/{goal} arrows",geometryStart:"START",geometryFinish:"FINISH",seconds:"{count}s",geometryCollision:"HIT! BACK UP...",flappyCount:"GATES  {current}/{goal}",flappyStart:"TAP TO FLY",flappyCrashTitle:"Crash!",flappyCrashText:"You hit a gate. Try this level again.",retry:"Retry",successTitle:"Well done!",successText:"Continue to the feedback question.",submit:"Submit",finishEyebrow:"CHALLENGE COMPLETE",footer:"Short, fun and confidential",sendError:"Could not submit via Supabase. Check config.js and the submit-feedback Edge Function. Your answers have not been confirmed.",feedbackCount:"5 feedback questions",formSummary:"Form only",flagLabels:{nl:"Dutch flag",en:"English flag",pl:"Polish flag",hu:"Hungarian flag"}},
    pl:{welcomeEyebrow:"WITAMY",namePlaceholder:"Wpisz swoje imię",privacy:"Twoje odpowiedzi są widoczne tylko dla administratora.",gameHint:"Użyj przycisku lub spacji.",answerHint:"Wystarczy kilka zdań.",cards:{aa:"Wystrzel strzały w obracający się krąg",geometry:"Przeskakuj przeszkody",flappy:"Dotknij, aby lecieć, i omijaj bramki",form:"Tylko pytania z opinią"},formTitle:"Bez gry",actions:{aa:"Strzel",geometry:"Skacz",flappy:"Leć!","default":"Dotknij, aby grać"},levelWord:"Poziom",levelCounter:"POZIOM {current} / 5",feedbackCounter:"PYTANIE {current} / 5",levelIntro:["Na początek: wypróbuj grę.","Trochę szybciej.","Uważaj na rytm.","Większe wyzwanie — dasz radę.","Ostatnia runda — powodzenia!"],aaInstruction:"Dotknij przycisku, aby wystrzelić. Cel: {count} strzałów.",geometryInstruction:"START → META · Przeskakuj przez miasto i omijaj trójkąty.",flappyInstruction:"Dotknij lub naciśnij spację, aby lecieć. Cel: {count} bramek.",otherInstruction:"Wykonaj krótkie zadanie.",aaOverlay:"Wystrzel {count} strzałów w obracający się krąg.",geometryOverlay:"START → META: skacz przez neonowe miasto i omijaj trójkąty.",flappyOverlay:"Dotknij, aby wzlecieć, i przeleć przez {count} bramek.",arrowCount:"{current}/{goal} strzałów",geometryStart:"START",geometryFinish:"META",seconds:"{count}s",geometryCollision:"TRAFIENIE! COFNIJ SIĘ...",flappyCount:"BRAMKI  {current}/{goal}",flappyStart:"DOTKNIJ, ABY LECIEĆ",flappyCrashTitle:"Kolizja!",flappyCrashText:"Uderzono w bramkę. Spróbuj ponownie.",retry:"Spróbuj ponownie",successTitle:"Dobra robota!",successText:"Przejdź do pytania o opinię.",submit:"Wyślij",finishEyebrow:"WYZWANIE UKOŃCZONE",footer:"Krótko, przyjemnie i poufnie",sendError:"Nie udało się wysłać przez Supabase. Sprawdź config.js i funkcję submit-feedback. Odpowiedzi nie zostały potwierdzone.",feedbackCount:"5 pytań",formSummary:"Tylko formularz",flagLabels:{nl:"Flaga Holandii",en:"Flaga Anglii",pl:"Flaga Polski",hu:"Flaga Węgier"}},
    hu:{welcomeEyebrow:"ÜDVÖZLÜNK",namePlaceholder:"Írd be a neved",privacy:"Válaszaidat csak a rendszergazda láthatja.",gameHint:"Használd a gombot vagy a szóközt.",answerHint:"Néhány mondat elég.",cards:{aa:"Lőj nyilakat a forgó körbe",geometry:"Ugorj át az akadályokon",flappy:"Koppints a repüléshez, és kerüld ki a kapukat",form:"Csak a visszajelző kérdések"},formTitle:"Nincs játék",actions:{aa:"Lövés",geometry:"Ugrás",flappy:"Repülj!","default":"Koppints a játékhoz"},levelWord:"Szint",levelCounter:"{current}. SZINT / 5",feedbackCounter:"VISSZAJELZÉS {current} / 5",levelIntro:["Kezdésnek próbáld ki a játékot.","Egy kicsit gyorsabb.","Figyelj a ritmusra.","Nagyobb kihívás — menni fog!","Az utolsó kör — sok sikert!"],aaInstruction:"Koppints a gombra a lövéshez. Cél: {count} nyíl.",geometryInstruction:"RAJT → CÉL · Ugorj át a városon, és kerüld ki a háromszögeket.",flappyInstruction:"Koppints vagy nyomd meg a szóközt a repüléshez. Cél: {count} kapu.",otherInstruction:"Teljesítsd a rövid feladatot.",aaOverlay:"Lőj {count} nyilat a forgó körbe.",geometryOverlay:"RAJT → CÉL: ugorj át a neonvároson, és kerüld ki a háromszögeket.",flappyOverlay:"Koppints az emelkedéshez, és repülj át {count} kapun.",arrowCount:"{current}/{goal} nyíl",geometryStart:"RAJT",geometryFinish:"CÉL",seconds:"{count} mp",geometryCollision:"ÜTKÖZÉS! LÉPJ VISSZA...",flappyCount:"KAPU  {current}/{goal}",flappyStart:"KOPPINTS A REPÜLÉSHEZ",flappyCrashTitle:"Ütközés!",flappyCrashText:"Nekiütköztél egy kapunak. Próbáld újra ezt a szintet.",retry:"Újra",successTitle:"Szép munka!",successText:"Folytasd a visszajelző kérdéssel.",submit:"Küldés",finishEyebrow:"KIHÍVÁS TELJESÍTVE",footer:"Rövid, szórakoztató és bizalmas",sendError:"A Supabase-küldés nem sikerült. Ellenőrizd a config.js fájlt és a submit-feedback Edge Functiont. A válaszok beküldése nincs megerősítve.",feedbackCount:"5 visszajelző kérdés",formSummary:"Csak űrlap",flagLabels:{nl:"Holland zászló",en:"Angol zászló",pl:"Lengyel zászló",hu:"Magyar zászló"}}
  };
  let lang="nl", game="aa", round=0, answers=[], timer=300, timerId=null, playing=false, completed=false, gameState={};
  const geometryDurations=[10,12,14,16,18];
  const flappyGoals=[3,4,5,6,7];
  const canvas=$("gameCanvas"), ctx=canvas.getContext("2d");
  const client=(window.supabase&&cfg.SUPABASE_ANON_KEY&&!cfg.SUPABASE_ANON_KEY.startsWith("PLAK_"))?window.supabase.createClient(cfg.SUPABASE_URL,cfg.SUPABASE_ANON_KEY):null;
  const t=()=>({...translations[lang],...interfaceTranslations[lang]});
  const format=(text,values)=>text.replace(/\{(\w+)\}/g,(_,key)=>values[key]??"");
  function applyLanguage(){
    const x=t();
    document.documentElement.lang=lang;
    $("topSubtitle").textContent=x.subtitle;
    $("welcomeEyebrow").textContent=x.welcomeEyebrow;
    $("welcomeTitle").textContent=x.welcome;
    $("welcomeText").textContent=x.intro;
    $("nameLabel").textContent=x.name;
    $("participantName").placeholder=x.namePlaceholder;
    $("languageLabel").textContent=x.language;
    $("gameLabel").textContent=x.game;
    $("aaDescription").textContent=x.cards.aa;
    $("geometryDescription").textContent=x.cards.geometry;
    $("flappyDescription").textContent=x.cards.flappy;
    $("formTitle").textContent=x.formTitle;
    $("formDescription").textContent=x.cards.form;
    $("startBtn").innerHTML=x.start+" <span>→</span>";
    $("privacyNote").textContent=x.privacy;
    $("gameHint").textContent=x.gameHint;
    $("answerHint").textContent=x.answerHint;
    $("answerInput").placeholder=x.placeholder;
    $("gameCanvas").setAttribute("aria-label",x.game);
    $("finishEyebrow").textContent=x.finishEyebrow;
    $("footerText").textContent=x.footer;
    document.querySelectorAll(".language-card").forEach(button=>{
      button.querySelector(".flag").setAttribute("aria-label",x.flagLabels[button.dataset.lang]);
    });
  }
  document.querySelectorAll(".language-card").forEach(b=>b.addEventListener("click",()=>{lang=b.dataset.lang;document.querySelectorAll(".language-card").forEach(x=>x.classList.toggle("selected",x===b));applyLanguage()}));
  document.querySelectorAll(".game-card").forEach(b=>b.addEventListener("click",()=>{game=b.dataset.game;document.querySelectorAll(".game-card").forEach(x=>x.classList.toggle("selected",x===b))}));
  applyLanguage();
  $("startBtn").addEventListener("click",()=>{
    if(!$("participantName").value.trim()){alert(t().nameRequired);$("participantName").focus();return;}
    $("welcomeScreen").classList.add("hidden");$("gameScreen").classList.remove("hidden");
    startTimer();
    if(game==="form"){ $("gameStage").classList.add("hidden");$("gameControls").classList.add("hidden");showQuestion(); }
    else prepareRound();
  });
  function startTimer(){timerId=setInterval(()=>{timer=Math.max(0,timer-1);$("timerPill").textContent=`⏱ ${Math.floor(timer/60)}:${String(timer%60).padStart(2,"0")}`;if(timer===0)clearInterval(timerId)},1000)}
  function prepareRound(){
    playing=false;completed=false;const x=t();$("gameStage").classList.remove("hidden");$("gameControls").classList.remove("hidden");$("feedbackBox").classList.add("hidden");
    $("roundEyebrow").textContent=format(x.levelCounter,{current:round+1});$("roundTitle").textContent=x.levels[round];$("progressCount").textContent=`${round+1}/5`;$("progressBar").style.width=`${round*20+10}%`;
    const aaGoals=[5,8,12,15,15];
    const aaGoal=aaGoals[round];
    $("gameInstruction").textContent=game==="aa"?format(x.aaInstruction,{count:aaGoal}):game==="geometry"?x.geometryInstruction:game==="flappy"?format(x.flappyInstruction,{count:flappyGoals[round]}):x.otherInstruction;
    $("overlayTitle").textContent=`${x.levelWord} ${round+1}`;
    $("overlayText").textContent=game==="aa"?format(x.aaOverlay,{count:aaGoal}):game==="geometry"?x.geometryOverlay:game==="flappy"?format(x.flappyOverlay,{count:flappyGoals[round]}):x.levelIntro[round];
    $("playBtn").textContent=x.play;
    $("gameOverlay").classList.remove("hidden");
    $("actionBtn").textContent=x.actions[game]||x.actions.default;
    drawIdle();
  }
  $("playBtn").addEventListener("click",()=>{if(playing)return;playing=true;$("gameOverlay").classList.add("hidden");if(game==="aa")startAA();else if(game==="geometry")startGeometry();else startFlappy()});
  $("actionBtn").addEventListener("click",gameAction);
  document.addEventListener("keydown",e=>{if(e.code==="Space"&&!$("gameScreen").classList.contains("hidden")&&playing){e.preventDefault();gameAction()}});
  function drawIdle(){ctx.clearRect(0,0,720,360);if(game==="aa"){ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(360,165,65,0,Math.PI*2);ctx.fill();ctx.fillStyle="#097969";ctx.beginPath();ctx.arc(360,165,8,0,Math.PI*2);ctx.fill();drawAALauncher()}else if(game==="flappy"){drawCityBackground(0);drawFlappyBird(170,180)}else{drawCityBackground(0);ctx.strokeStyle="#45e2c4";ctx.lineWidth=3;ctx.strokeRect(90,255,34,35)}}
  function drawCityBackground(offset){
    ctx.fillStyle="#171e2e";
    ctx.fillRect(0,0,720,360);
    ctx.strokeStyle="#097969";
    ctx.lineWidth=1.5;
    for(let i=-1;i<7;i++){
      const x=i*145-(offset%145);
      const h=65+((i+12)*37%85);
      const top=270-h;
      ctx.globalAlpha=.5;
      ctx.strokeRect(x,top,112,h);
      ctx.beginPath();
      ctx.moveTo(x+15,top);ctx.lineTo(x+15,top-18);ctx.lineTo(x+31,top-18);ctx.lineTo(x+31,top);
      ctx.moveTo(x+70,top);ctx.lineTo(x+70,top-28);ctx.lineTo(x+88,top-28);ctx.lineTo(x+88,top);
      ctx.stroke();
      ctx.globalAlpha=.25;
      for(let wy=top+14;wy<260;wy+=22){
        for(let wx=x+12;wx<x+102;wx+=24){
          ctx.strokeRect(wx,wy,9,12);
        }
      }
    }
    ctx.globalAlpha=1;
    ctx.strokeStyle="#d8fff7";
    ctx.lineWidth=2;
    ctx.beginPath();
    ctx.moveTo(0,300);ctx.lineTo(720,300);
    ctx.moveTo(360,300);ctx.lineTo(270,360);
    ctx.moveTo(360,300);ctx.lineTo(450,360);
    for(let y=312;y<360;y+=15){ctx.moveTo(300-(y-312)*1.5,y);ctx.lineTo(420+(y-312)*1.5,y)}
    ctx.stroke();
  }
  function drawAALauncher(){ctx.fillStyle="#097969";ctx.fillRect(350,278,20,48);ctx.fillStyle="#fff";ctx.fillRect(355,286,10,32);ctx.beginPath();ctx.moveTo(360,278);ctx.lineTo(349,292);ctx.lineTo(371,292);ctx.closePath();ctx.fill()}
  function startAA(){
    const aaGoals=[5,8,12,15,15];
    gameState={pins:[],angle:0,goal:aaGoals[round],shotY:null,shooting:false};
    let start=performance.now();
    function frame(now){
      if(!playing)return;
      ctx.clearRect(0,0,720,360);
      ctx.save();
      ctx.translate(360,165);
      ctx.rotate(gameState.angle);
      ctx.fillStyle="#fff";
      ctx.beginPath();
      ctx.arc(0,0,65,0,Math.PI*2);
      ctx.fill();
      ctx.fillStyle="#097969";
      ctx.beginPath();
      ctx.arc(0,0,9,0,Math.PI*2);
      ctx.fill();
      gameState.pins.forEach(pin=>{
        ctx.save();
        ctx.rotate(pin.angle);
        ctx.fillStyle="#f6f7fb";
        ctx.fillRect(-3,-132,6,67);
        ctx.beginPath();
        ctx.arc(0,-132,6,0,Math.PI*2);
        ctx.fill();
        ctx.restore();
      });
      ctx.restore();
      gameState.angle+=0.012*(round+2);
      drawAALauncher();
      if(gameState.shotY!==null){
        ctx.fillStyle="#f6f7fb";
        ctx.fillRect(357,gameState.shotY,6,58);
        ctx.beginPath();
        ctx.moveTo(360,gameState.shotY-10);
        ctx.lineTo(352,gameState.shotY+4);
        ctx.lineTo(368,gameState.shotY+4);
        ctx.closePath();
        ctx.fill();
        gameState.shotY-=12;
        if(gameState.shotY<=230){
          const hitAngle=Math.PI-gameState.angle;
          gameState.pins.push({angle:hitAngle});
          gameState.shotY=null;
          gameState.shooting=false;
          if(gameState.pins.length>=gameState.goal){
            setTimeout(finishLevel,220);
          }
        }
      }
      ctx.fillStyle="#fff";
      ctx.font="bold 18px sans-serif";
      ctx.fillText(format(t().arrowCount,{current:gameState.pins.length,goal:gameState.goal}),22,42);
      if(now-start>18000&&gameState.pins.length<gameState.goal){finishLevel()}else requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  function startGeometry(){
    const duration=geometryDurations[round]*1000;
    const difficultyMultiplier=1.5;
    const speed=(3.2+round*.75)*difficultyMultiplier;
    const spacing=455-round*38;
    gameState={x:90,y:255,vy:0,obstacles:[],started:performance.now(),backgroundOffset:0,pausedTotal:0,recovery:null};
    function frame(now){
      if(!playing)return;
      if(gameState.recovery){
        const recoveryTime=now-gameState.recovery.started;
        if(recoveryTime<300)gameState.x=90;
        else if(recoveryTime<650)gameState.x=90-35*((recoveryTime-300)/350);
        else if(recoveryTime<1200)gameState.x=55+35*((recoveryTime-650)/550);
        else{
          gameState.pausedTotal+=recoveryTime;
          gameState.recovery=null;
          gameState.x=90;
        }
      }
      const pausedTime=gameState.recovery?now-gameState.recovery.started:0;
      const elapsed=now-gameState.started-gameState.pausedTotal-pausedTime;
      drawCityBackground(gameState.backgroundOffset);
      if(!gameState.recovery){
        gameState.vy+=.56;
        gameState.y=Math.min(255,gameState.y+gameState.vy);
        if(gameState.y>=255)gameState.vy=0;
        if(!gameState.obstacles.length||gameState.obstacles[gameState.obstacles.length-1].x<spacing){
          gameState.obstacles.push({x:740,h:(24+round*4+Math.random()*Math.max(1,round*5))*difficultyMultiplier});
        }
        gameState.obstacles.forEach(o=>{o.x-=speed});
        const hitIndex=gameState.obstacles.findIndex(o=>
          o.x<gameState.x+34&&o.x+20>gameState.x&&gameState.y+34>300-o.h
        );
        if(hitIndex!==-1){
          gameState.obstacles.splice(hitIndex,1);
          gameState.recovery={started:now};
          gameState.vy=0;
        }
        gameState.obstacles=gameState.obstacles.filter(o=>o.x>-30);
        gameState.backgroundOffset+=speed*.4;
      }
      gameState.obstacles.forEach(o=>{
        ctx.strokeStyle="#ffffff";
        ctx.lineWidth=2;
        ctx.beginPath();
        ctx.moveTo(o.x,300);ctx.lineTo(o.x+20,300);ctx.lineTo(o.x+10,300-o.h);ctx.closePath();
        ctx.stroke();
        ctx.strokeStyle="#45e2c4";
        ctx.beginPath();
        ctx.moveTo(o.x+10,300-o.h);ctx.lineTo(o.x+10,300);
        ctx.stroke();
      });
      gameState.obstacles=gameState.obstacles.filter(o=>o.x>-30);
      ctx.strokeStyle="#45e2c4";
      ctx.lineWidth=3;
      ctx.strokeRect(gameState.x,gameState.y,34,34);
      ctx.beginPath();
      ctx.moveTo(gameState.x+7,gameState.y+8);ctx.lineTo(gameState.x+27,gameState.y+8);
      ctx.moveTo(gameState.x+17,gameState.y+8);ctx.lineTo(gameState.x+17,gameState.y+26);
      ctx.stroke();
      ctx.fillStyle=gameState.recovery?"#ffcf70":"#fff";
      ctx.font="bold 11px sans-serif";
      ctx.fillText(t().geometryStart,22,57);
      ctx.textAlign="right";
      ctx.fillText(t().geometryFinish,698,57);
      ctx.textAlign="left";
      ctx.fillStyle="#ffffff55";
      ctx.fillRect(22,64,676,5);
      ctx.fillStyle="#45e2c4";
      ctx.fillRect(22,64,676*Math.min(1,elapsed/duration),5);
      ctx.beginPath();
      ctx.arc(22+676*Math.min(1,elapsed/duration),66.5,6,0,Math.PI*2);
      ctx.fill();
      ctx.fillStyle="#fff";
      ctx.font="bold 18px sans-serif";
      ctx.textAlign="right";
      ctx.fillText(format(t().seconds,{count:Math.max(0,Math.ceil((duration-elapsed)/1000))}),700,38);
      ctx.textAlign="left";
      if(gameState.recovery){
      ctx.fillStyle="#ffcf70";
      ctx.font="bold 20px sans-serif";
      ctx.textAlign="center";
      ctx.fillText(t().geometryCollision,360,125);
      ctx.textAlign="left";
      }
      if(elapsed>=duration)finishLevel();else requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  function drawFlappyBird(x,y){
    ctx.fillStyle="#45e2c4";
    ctx.strokeStyle="#fff";
    ctx.lineWidth=2;
    ctx.beginPath();
    ctx.ellipse(x,y,17,12,0,0,Math.PI*2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle="#f5c96b";
    ctx.beginPath();
    ctx.moveTo(x+13,y-2);ctx.lineTo(x+25,y+2);ctx.lineTo(x+13,y+6);ctx.closePath();
    ctx.fill();
    ctx.fillStyle="#fff";
    ctx.beginPath();
    ctx.arc(x+7,y-5,3.5,0,Math.PI*2);
    ctx.fill();
    ctx.fillStyle="#171e2e";
    ctx.beginPath();
    ctx.arc(x+8,y-5,1.5,0,Math.PI*2);
    ctx.fill();
    ctx.strokeStyle="#097969";
    ctx.beginPath();
    ctx.moveTo(x-9,y+2);ctx.lineTo(x-2,y-3);ctx.lineTo(x+4,y+3);
    ctx.stroke();
  }
  function startFlappy(){
    const speed=round===4?3.8:2.8+round*.4;
    const gap=round===4?138:Math.max(100,158-round*12);
    const spacing=round===4?245:260-round*12;
    gameState={birdX:165,birdY:180,velocity:0,pipes:[],score:0,goal:flappyGoals[round],speed,gap,spacing,backgroundOffset:0,hasFlapped:false};
    function frame(){
      if(!playing)return;
      const active=gameState.hasFlapped;
      drawCityBackground(gameState.backgroundOffset);
      if(active){
        gameState.velocity+=.32;
        gameState.birdY+=gameState.velocity;
        if(!gameState.pipes.length||gameState.pipes[gameState.pipes.length-1].x<720-gameState.spacing){
          gameState.pipes.push({x:740,gapY:115+Math.random()*125,passed:false});
        }
        gameState.pipes.forEach(pipe=>{pipe.x-=gameState.speed});
      }
      gameState.pipes.forEach(pipe=>{
        const topHeight=pipe.gapY-gameState.gap/2;
        const bottomY=pipe.gapY+gameState.gap/2;
        ctx.strokeStyle="#45e2c4";
        ctx.lineWidth=3;
        ctx.strokeRect(pipe.x,0,52,topHeight);
        ctx.strokeRect(pipe.x,bottomY,52,360-bottomY);
        ctx.strokeStyle="#ffffff";
        ctx.lineWidth=1.5;
        ctx.beginPath();
        ctx.moveTo(pipe.x+8,topHeight-10);ctx.lineTo(pipe.x+44,topHeight-10);
        ctx.moveTo(pipe.x+8,bottomY+10);ctx.lineTo(pipe.x+44,bottomY+10);
        ctx.stroke();
        if(active&&!pipe.passed&&pipe.x+52<gameState.birdX){
          pipe.passed=true;
          gameState.score++;
          if(gameState.score>=gameState.goal)setTimeout(finishLevel,150);
        }
      });
      gameState.pipes=gameState.pipes.filter(pipe=>pipe.x>-60);
      const birdRadius=13;
      const crashed=active&&(gameState.birdY-birdRadius<74||gameState.birdY+birdRadius>348||
        gameState.pipes.some(pipe=>{
          const overlapsX=gameState.birdX+birdRadius>pipe.x&&gameState.birdX-birdRadius<pipe.x+52;
          const gapTop=pipe.gapY-gameState.gap/2;
          const gapBottom=pipe.gapY+gameState.gap/2;
          return overlapsX&&(gameState.birdY-birdRadius<gapTop||gameState.birdY+birdRadius>gapBottom);
        }));
      drawFlappyBird(gameState.birdX,gameState.birdY);
      if(active)gameState.backgroundOffset+=gameState.speed*.35;
      ctx.fillStyle="#fff";
      ctx.font="bold 18px sans-serif";
      ctx.fillText(active?format(t().flappyCount,{current:gameState.score,goal:gameState.goal}):t().flappyStart,22,38);
      if(crashed)flappyCrash();else requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  function flappyCrash(){
    if(!playing)return;
    playing=false;
    $("gameOverlay").classList.remove("hidden");
    $("overlayEmoji").textContent="🐦";
    $("overlayTitle").textContent=t().flappyCrashTitle;
    $("overlayText").textContent=t().flappyCrashText;
    $("playBtn").textContent=t().retry;
    $("playBtn").classList.remove("hidden");
  }
  function gameAction(){if(!playing)return;if(game==="aa"){if(!gameState.shooting&&gameState.pins.length<gameState.goal){gameState.shooting=true;gameState.shotY=278}}else if(game==="geometry"){if(gameState.y>=250)gameState.vy=-9.5-round*.2}else if(game==="flappy"){gameState.hasFlapped=true;gameState.velocity=-5.4-round*.1}}
  function finishLevel(){if(!playing)return;const x=t();playing=false;$("gameOverlay").classList.remove("hidden");if($("overlayEmoji"))$("overlayEmoji").textContent="⭐";$("overlayTitle").textContent=x.successTitle;$("overlayText").textContent=x.successText;$("playBtn").classList.add("hidden");setTimeout(()=>{$("gameOverlay").classList.add("hidden");$("playBtn").classList.remove("hidden");showQuestion()},650)}
  function showQuestion(){const x=t();$("gameStage").classList.add("hidden");$("gameControls").classList.add("hidden");$("feedbackBox").classList.remove("hidden");$("feedbackEyebrow").textContent=format(x.feedbackCounter,{current:round+1});$("questionText").textContent=x.questions[round];$("nextBtn").textContent=round===4?x.submit:x.next;$("answerInput").value="";$("progressCount").textContent=`${round+1}/5`;$("progressBar").style.width=`${(round+1)*20}%`;}
  $("nextBtn").addEventListener("click",async()=>{const answer=$("answerInput").value.trim();if(!answer){alert(t().answerRequired);$("answerInput").focus();return;}answers.push({
  level: round + 1,
  question: t().questions[round],
  answer: answer,
  comment: ""
});if(round<4){round++;if(game==="form")showQuestion();else prepareRound()}else await submitFeedback()});
  async function submitFeedback(){
  const btn=$("nextBtn");
  btn.disabled=true;
  const payload={
    participant_name:$("participantName").value.trim(),
    language:lang,
    game:game,
    date:new Date().toISOString(),
    answers
  };
  try{
    const saved=JSON.parse(localStorage.getItem("feedback_antwoorden")||"[]");
    saved.push(payload);
    localStorage.setItem("feedback_antwoorden",JSON.stringify(saved));
  }catch(err){console.error("Opslaan mislukt:",err);}
  const x=t();
  clearInterval(timerId);
  $("gameScreen").classList.add("hidden");
  $("finishScreen").classList.remove("hidden");
  $("finishTitle").textContent=x.finish;
  $("finishText").textContent=x.done;
  $("finishSummary").textContent=`${payload.participant_name} • ${game==="form"?x.formSummary:game==="aa"?"AA":game==="geometry"?"Geometry Dash":"Flappy Bird"} • ${x.feedbackCount}`;
  if(!$("downloadBtn")){
    const dl=document.createElement("button");
    dl.id="downloadBtn";
    dl.type="button";
    dl.className=$("startBtn").className;
    dl.textContent="Download antwoorden";
    dl.addEventListener("click",()=>{
      const tekst=`Naam: ${payload.participant_name}\nDatum: ${payload.date}\n\n`+
        payload.answers.map(a=>`Vraag ${a.level}: ${a.question}\nAntwoord: ${a.answer}\n`).join("\n");
      const blob=new Blob([tekst],{type:"text/plain"});
      const link=document.createElement("a");
      link.href=URL.createObjectURL(blob);
      link.download="feedback.txt";
      link.click();
      URL.revokeObjectURL(link.href);
    });
    $("finishScreen").appendChild(dl);
  }
let success=false;
    if(client){try{const {error}=await client.functions.invoke("submit-feedback",{body:payload});if(error)throw error;success=true}catch(err){console.error("Supabase submit error:",err);}}
    if(!success){btn.disabled=false;btn.textContent=t().next;alert(t().sendError);return;}
    const x=t();
    clearInterval(timerId);$("gameScreen").classList.add("hidden");$("finishScreen").classList.remove("hidden");$("finishTitle").textContent=x.finish;$("finishText").textContent=x.done;$("finishSummary").textContent=`${$("participantName").value.trim()} • ${game==="form"?x.formOnlySummary:game==="aa"?"AA":game==="geometry"?"Geometry Dash":"Flappy Bird"} • ${x.feedbackCount}`;
  }
})();
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js');
  });
}