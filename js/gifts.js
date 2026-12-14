window.GiftsModule = (function () {
  var S = window.CoreState;
  var GIFTS = [
    ['وردة', 10, '🌹'], ['قلب', 20, '❤️'], ['عطر', 50, '🧴'], ['ساعة', 100, '⌚'],
    ['تاج', 250, '👑'], ['سيارة', 500, '🚗'], ['قصر', 1000, '🏰'], ['طائرة', 2500, '✈️'],
    ['يخت', 5000, '🛥️'], ['تنين', 10000, '🐉'], ['كوكب', 20000, '🪐'], ['مجرة', 50000, '🌌']
  ];
  var MULTS = [5, 10, 50, 100, 250, 500, 1000];
  var curGift = GIFTS[0];

  function render() {
    var st = S.st;
    var gBox = document.getElementById('giftsBox');
    gBox.innerHTML = '';
    for (var i = 0; i < GIFTS.length; i++) {
      (function (g) {
        var d = document.createElement('div');
        d.className = 'gift' + (curGift[0] === g[0] ? ' active' : '');
        d.innerHTML = '<div style="font-size:18px">' + g[2] + '</div><div>' + g[0] + '</div><div style="color:#ffd54f">' + g[1] + '</div>';
        d.addEventListener('click', function () {
          curGift = g;
          render();
        });
        gBox.appendChild(d);
      })(GIFTS[i]);
    }

    var mBox = document.getElementById('multsBox');
    mBox.innerHTML = '';
    for (var j = 0; j < MULTS.length; j++) {
      (function (ml) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'mult-btn' + (st.selectedMult === ml ? ' active' : '');
        b.textContent = '×' + ml;
        b.addEventListener('click', function () {
          st.selectedMult = ml;
          render();
        });
        mBox.appendChild(b);
      })(MULTS[j]);
    }

    var targetsCount = st.sel.length;
    var totalCost = curGift[1] * st.selectedMult * targetsCount;
    var winRoll = Math.random();
    var estWin = winRoll < 0.25 ? Math.round(totalCost * 1.4) : 0;
    document.getElementById('giftSummary').textContent =
      'الهدية: ' + curGift[0] + ' | المضاعف: ×' + st.selectedMult +
      ' | المايكات: ' + targetsCount +
      ' | الإجمالي: ' + totalCost.toLocaleString('en-US') +
      (estWin > 0 ? ' | ربح متوقع: +' + estWin.toLocaleString('en-US') : '');
  }

  document.getElementById('btnSendGift').addEventListener('click', function () {
    var st = S.st;
    var targetsCount = st.sel.length;
    var totalCost = curGift[1] * st.selectedMult * targetsCount;
    if (!st.inf && st.coins < totalCost) {
      alert('رصيد الكوينز غير كافٍ');
      return;
    }
    if (!st.inf) st.coins -= totalCost;
    st.rooms[st.activeRoom].cup += totalCost;
    st.gems += Math.max(1, Math.round(totalCost * 0.1));

    var winMultiplier = 0;
    var r = Math.random();
    if (st.selectedMult >= 500 && r < 0.12) winMultiplier = 2;
    else if (st.selectedMult >= 100 && r < 0.22) winMultiplier = 1.5;
    else if (r < 0.30) winMultiplier = 1.2;

    var banner = document.getElementById('winBanner');
    if (winMultiplier > 0) {
      var prize = Math.round(totalCost * winMultiplier);
      if (!st.inf) st.coins += prize;
      S.playCoinSound();
      banner.style.display = 'block';
      banner.textContent = '🎉 مبروك! فزت بـ +' + prize.toLocaleString('en-US') + ' كوينز من مضاعف ×' + st.selectedMult + ' على هدية ' + curGift[0] + '!';
      S.pushMsg('النظام', '🏆 ' + st.name + ' ربح +' + prize.toLocaleString('en-US') + ' كوينز بمضاعف ×' + st.selectedMult + '!');
    } else {
      banner.style.display = 'none';
    }

    S.pushMsg(st.name, 'أرسل ' + curGift[2] + ' ' + curGift[0] + ' ×' + st.selectedMult + ' على (' + targetsCount + ' مايك)');
    S.addXp(Math.max(20, Math.round(totalCost / 20)));
  });

  return { render: render };
})();
