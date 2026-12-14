window.ChargeModule = (function () {
  var S = window.CoreState;
  var PACKS = [
    [1000, 1], [5000, 5], [10000, 10], [25000, 25],
    [50000, 50], [100000, 100], [500000, 500], [1000000, 1000]
  ];
  var GAMES = [
    { key: 'cleopatra', name: 'كليوباترا', icons: ['🏺', '👑', '🐍', '📜', '💎'] },
    { key: 'fishing', name: 'صيد السمك', icons: ['🐟', '🐡', '🦈', '🐙', '⚓'] },
    { key: 'sevens', name: 'السبعات 777', icons: ['7️⃣', '🔔', '🍒', '⭐', '💎'] },
    { key: 'fruits', name: 'الفواكه', icons: ['🍒', '🍋', '🍉', '🍇', '🍓'] }
  ];
  var TIERS = [100, 500, 1000, 5000, 10000];

  function getActiveGame() {
    for (var i = 0; i < GAMES.length; i++) {
      if (GAMES[i].key === S.st.activeGameKey) return GAMES[i];
    }
    return GAMES[0];
  }

  function render() {
    var st = S.st;
    var box = document.getElementById('packsBox');
    box.innerHTML = '';
    for (var i = 0; i < PACKS.length; i++) {
      (function (p) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'pack-btn';
        b.textContent = '+' + p[0].toLocaleString('en-US') + ' ($' + p[1] + ')';
        b.addEventListener('click', function () {
          st.coins += p[0];
          S.playCoinSound();
          S.pushMsg('النظام', '💳 تم شحن +' + p[0].toLocaleString('en-US') + ' كوينز');
          S.addXp(Math.max(30, Math.round(p[0] / 500)));
        });
        box.appendChild(b);
      })(PACKS[i]);
    }

    var gBox = document.getElementById('gamesTabsBox');
    gBox.innerHTML = '';
    for (var g = 0; g < GAMES.length; g++) {
      (function (gm) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'game-tab-btn' + (st.activeGameKey === gm.key ? ' active' : '');
        btn.textContent = gm.name;
        btn.addEventListener('click', function () {
          st.activeGameKey = gm.key;
          document.getElementById('gameResult').textContent = 'لعبة ' + gm.name + ' جاهزة • حصة البرنامج ثابتة 30%';
          render();
        });
        gBox.appendChild(btn);
      })(GAMES[g]);
    }

    var tBox = document.getElementById('betTiersBox');
    tBox.innerHTML = '';
    for (var t = 0; t < TIERS.length; t++) {
      (function (tr) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'bet-tier-btn' + (st.selectedTier === tr ? ' active' : '');
        btn.textContent = tr.toLocaleString('en-US');
        btn.addEventListener('click', function () {
          st.selectedTier = tr;
          document.getElementById('betAmt').value = tr;
          render();
        });
        tBox.appendChild(btn);
      })(TIERS[t]);
    }

    var curGame = getActiveGame();
    document.getElementById('gameTitle').textContent = '🎰 ' + curGame.name;
    var rBox = document.getElementById('reelsBox');
    rBox.innerHTML = '';
    for (var r = 0; r < 3; r++) {
      var cell = document.createElement('div');
      cell.className = 'reel-cell';
      cell.textContent = curGame.icons[r % curGame.icons.length];
      rBox.appendChild(cell);
    }

    document.getElementById('vaultInfo').textContent =
      'حصة البرنامج الثابتة: 30% • خزينة البرنامج: ' + st.programVault.toLocaleString('en-US') + ' كوينز';
  }

  document.getElementById('btnPlayGame').addEventListener('click', function () {
    var st = S.st;
    var curGame = getActiveGame();
    var tierInput = parseInt(document.getElementById('betAmt').value, 10);
    var bet = (!isNaN(tierInput) && tierInput > 0) ? tierInput : st.selectedTier;

    if (!st.inf && st.coins < bet) {
      alert('رصيد الكوينز غير كافٍ للرهان');
      return;
    }

    if (!st.inf) st.coins -= bet;
    var programCut = Math.round(bet * 0.30);
    var pool = bet - programCut;
    st.programVault += programCut;

    var cells = document.querySelectorAll('#reelsBox .reel-cell');
    var picks = [];
    for (var i = 0; i < cells.length; i++) {
      var ic = curGame.icons[Math.floor(Math.random() * curGame.icons.length)];
      picks.push(ic);
      cells[i].textContent = ic;
    }

    var prize = 0;
    var statusText = '';
    if (picks[0] === picks[1] && picks[1] === picks[2]) {
      prize = pool * 3;
      statusText = '🎉 ضربة ثلاثية في ' + curGame.name + '! ربحت +' + prize.toLocaleString('en-US') + ' (بعد خصم 30% للبرنامج)';
      S.playCoinSound();
    } else if (picks[0] === picks[1] || picks[1] === picks[2] || picks[0] === picks[2]) {
      prize = Math.round(pool * 1.2);
      statusText = '✨ تطابق ثنائي في ' + curGame.name + '! ربحت +' + prize.toLocaleString('en-US') + ' (بعد خصم 30% للبرنامج)';
      S.playCoinSound();
    } else {
      statusText = 'حظ أوفر في ' + curGame.name + ' • رهان: ' + bet.toLocaleString('en-US') + ' (30% للبرنامج = ' + programCut.toLocaleString('en-US') + ')';
    }

    if (prize > 0 && !st.inf) st.coins += prize;
    document.getElementById('gameResult').textContent = statusText;
    S.pushMsg('النظام', '🎮 [' + curGame.name + '] ' + statusText);
    S.addXp(Math.max(15, Math.round(bet / 100)));
  });

  return { render: render };
})();
