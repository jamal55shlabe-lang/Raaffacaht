window.GiftsModule = (function () {
  var S = window.CoreState;

  var GIFTS = [
    { id: 'duck', name: 'بطة', icon: '🦆', cost: 10000 },
    { id: 'butterfly', name: 'فراشة', icon: '🦋', cost: 20000 },
    { id: 'boat', name: 'زورق', icon: '🚤', cost: 35000 },
    { id: 'ak47', name: 'بارودة كلاشنكوف', icon: '🔫', cost: 50000 },
    { id: 'car', name: 'سيارة', icon: '🚗', cost: 80000 },
    { id: 'helicopter', name: 'هليكوبتر', icon: '🚁', cost: 120000 },
    { id: 'cannon', name: 'مدفع', icon: '💣', cost: 180000 },
    { id: 'plane', name: 'طيارة', icon: '✈️', cost: 250000 },
    { id: 'airliner', name: 'طيارة سفر', icon: '🛫', cost: 400000 },
    { id: 'ship', name: 'سفينة', icon: '🚢', cost: 600000 },
    { id: 'dragon', name: 'تنين', icon: '🐉', cost: 800000 },
    { id: 'rocket', name: 'صاروخ', icon: '🚀', cost: 1000000 }
  ];

  var MULTS = [1, 10, 50, 100, 500];

  var selectedGift = GIFTS[0];
  var selectedMult = 1;

  function updateGiftSummary() {
    var targetsCount = S.st.selectedMics.length;
    var totalCost = selectedGift.cost * selectedMult * Math.max(1, targetsCount);
    document.getElementById('giftSummary').textContent =
      'الهدية: ' + selectedGift.icon + ' ' + selectedGift.name +
      ' | السعر: ' + S.fmt(selectedGift.cost) +
      ' | العدد: x' + selectedMult +
      ' | التكلفة الإجمالية: ' + S.fmt(totalCost) + ' كوينز';
  }

  function renderGifts() {
    var gBox = document.getElementById('giftsBox');
    gBox.innerHTML = '';
    GIFTS.forEach(function (g) {
      var el = document.createElement('div');
      el.className = 'gift' + (selectedGift.id === g.id ? ' active' : '');
      el.style.display = 'flex';
      el.style.flexDirection = 'column';
      el.style.alignItems = 'center';
      el.style.justifyContent = 'center';
      el.style.gap = '4px';
      el.style.padding = '10px 6px';

      el.innerHTML =
        '<div style="font-size:28px; line-height:1.1;">' + g.icon + '</div>' +
        '<div style="font-weight:700; font-size:12px;">' + g.name + '</div>' +
        '<div style="font-size:11px; color:#ffd54f; font-weight:600;">' + S.fmt(g.cost) + ' كوينز</div>';

      el.addEventListener('click', function () {
        selectedGift = g;
        renderGifts();
      });
      gBox.appendChild(el);
    });

    var mBox = document.getElementById('multsBox');
    mBox.innerHTML = '';
    MULTS.forEach(function (m) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = 'x' + m;
      if (selectedMult === m) btn.className = 'active';
      btn.addEventListener('click', function () {
        selectedMult = m;
        renderGifts();
      });
      mBox.appendChild(btn);
    });

    updateGiftSummary();
  }

  document.getElementById('btnSendGift').addEventListener('click', function () {
    var st = S.st;
    if (!st.selectedMics.length) {
      alert('اختر مايكاً واحداً على الأقل لإرسال الهدية');
      return;
    }
    var totalCost = selectedGift.cost * selectedMult * st.selectedMics.length;
    if (!st.inf && st.coins < totalCost) {
      alert('رصيد الكوينز غير كافٍ لإرسال هذه الهدية');
      return;
    }
    if (!st.inf) st.coins -= totalCost;

    var room = S.getCurrentRoom();
    var xpGain = Math.max(25, Math.floor(totalCost / 200));

    st.selectedMics.forEach(function (micNum) {
      var seatName = st.mics[micNum] || ('مايك ' + micNum);
      S.pushMsg(
        '🎁 هدية',
        st.name + ' أهدى (' + selectedGift.icon + ' ' + selectedGift.name + ' ×' + selectedMult + ') إلى ' + seatName
      );
      if (selectedMult >= 100 || totalCost >= 100000) {
        S.showBanner(
          '🔥 إعلان ضخم في المجلس: ' + st.name + ' أرسل ' + selectedGift.icon + ' ' + selectedGift.name + ' ×' + selectedMult + ' إلى ' + seatName + '!'
        );
      }
    });

    room.cup += Math.max(10, Math.floor(totalCost / 500));
    S.playCoinSound();
    S.addXp(xpGain);
  });

  renderGifts();

  return {
    renderGifts: renderGifts,
    updateGiftSummary: updateGiftSummary
  };
})();
