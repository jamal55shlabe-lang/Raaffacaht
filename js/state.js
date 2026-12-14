window.CoreState = (function () {
  var st = {
    name: 'وهم',
    userId: '101428',
    coins: 13906,
    gems: 90,
    inf: false,
    xp: 0,
    vipTier: 'عادي',
    programVault: 0,
    friends: 0,
    following: 0,
    fans: 1,
    visitors: 0,
    activeRoom: 0,
    rooms: [
      { name: 'مجلس حوران والنشامى', viewers: 4, cup: 0 },
      { name: 'ديوانية إنخل', viewers: 3, cup: 0 },
      { name: 'مجلس درعا', viewers: 5, cup: 0 },
      { name: 'سهرة حوران', viewers: 2, cup: 0 }
    ],
    halo: true,
    selectedMult: 250,
    activeGameKey: 'cleopatra',
    selectedTier: 100,
    mics: [null, 'ليث', null, null, null, null],
    sel: [0],
    msgs: []
  };

  function calcLv(xp) {
    if (xp < 2900) return Math.min(30, 1 + Math.floor(xp / 100));
    if (xp < 17900000) return 30 + Math.floor((xp - 2900) / 3000000);
    if (xp < 167900000) return 35 + Math.floor((xp - 17900000) / 10000000);
    if (xp < 792900000) return 50 + Math.floor((xp - 167900000) / 25000000);
    return Math.min(100, 75 + Math.floor((xp - 792900000) / 50000000));
  }

  function xpForTargetLevel(targetLv) {
    if (targetLv <= 1) return 0;
    if (targetLv <= 30) return (targetLv - 1) * 100;
    if (targetLv <= 35) return 2900 + (targetLv - 30) * 3000000;
    if (targetLv <= 50) return 17900000 + (targetLv - 35) * 10000000;
    if (targetLv <= 75) return 167900000 + (targetLv - 50) * 25000000;
    return 792900000 + Math.min(25, targetLv - 75) * 50000000;
  }

  function playCoinSound() {
    try {
      var AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      var ctx = new AudioCtx();
      var notes = [987.77, 1318.51, 1567.98];
      for (var i = 0; i < notes.length; i++) {
        (function (freq, idx) {
          var osc = ctx.createOscillator();
          var gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.value = freq;
          var t = ctx.currentTime + idx * 0.07;
          gain.gain.setValueAtTime(0.12, t);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(t);
          osc.stop(t + 0.17);
        })(notes[i], i);
      }
    } catch (e) {}
  }

  function pushMsg(who, txt) {
    st.msgs.push({ who: who, lv: calcLv(st.xp), txt: txt });
    var box = document.getElementById('chatBox');
    if (!box) return;
    var html = '';
    for (var i = 0; i < st.msgs.length; i++) {
      var m = st.msgs[i];
      html += '<div class="msg">[LV.' + m.lv + '] <strong>' + m.who + ':</strong> ' + m.txt + '</div>';
    }
    box.innerHTML = html;
    box.scrollTop = box.scrollHeight;
  }

  function addXp(n) {
    var oldLv = calcLv(st.xp);
    st.xp += n;
    var newLv = calcLv(st.xp);
    if (newLv > oldLv) pushMsg('النظام', '🎉 ارتفع لفل حسابك إلى LV.' + newLv);
    renderAll();
  }

  function renderTopAndMe() {
    var lv = calcLv(st.xp);
    var coinsStr = st.inf ? '∞' : st.coins.toLocaleString('en-US');
    document.getElementById('uNameTop').textContent = st.name;
    document.getElementById('uLvTop').textContent = lv;
    document.getElementById('uCoinsTop').textContent = coinsStr;

    document.getElementById('meName').textContent = st.name;
    document.getElementById('meLv').textContent = lv;
    document.getElementById('meId').textContent = st.userId;
    document.getElementById('stFriends').textContent = st
