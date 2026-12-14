window.MeModule = (function () {
  var S = window.CoreState;

  document.getElementById('btnGenId').addEventListener('click', function () {
    var rnd = Math.floor(100000 + Math.random() * 900000);
    document.getElementById('idInput').value = String(rnd);
  });

  document.getElementById('btnSaveId').addEventListener('click', function () {
    var st = S.st;
    var val = document.getElementById('idInput').value.trim();
    if (!val) return;
    st.userId = val;
    S.pushMsg('النظام', '🆔 تم حفظ ID الحساب الجديد: ' + val);
    S.addXp(30);
  });

  document.getElementById('btnIncFans').addEventListener('click', function () {
    S.st.fans += 1;
    S.addXp(10);
  });

  document.getElementById('btnIncVisitors').addEventListener('click', function () {
    S.st.visitors += 1;
    S.addXp(10);
  });

  document.getElementById('btnCheckin').addEventListener('click', function () {
    var st = S.st;
    if (!st.inf) st.coins += 200;
    st.gems += 5;
    S.playCoinSound();
    S.pushMsg('النظام', '📅 تسجيل الدخول اليومي: +200 كوينز و +5 جواهر');
    S.addXp(50);
  });

  document.getElementById('btnClaimTask').addEventListener('click', function () {
    var st = S.st;
    if (!st.inf) st.coins += 500;
    st.gems += 10;
    S.playCoinSound();
    S.pushMsg('النظام', '🎯 تم استلام مكافأة المهمة: +500 كوينز و +10 جواهر');
    S.addXp(80);
  });

  document.getElementById('btnToggleInf').addEventListener('click', function () {
    var st = S.st;
    st.inf = !st.inf;
    S.pushMsg('النظام', st.inf ? '♾️ تم تفعيل الكوينز اللانهائية' : '🪙 تم إيقاف الكوينز اللانهائية');
    S.renderAll();
  });

  document.getElementById('btnAdd10k').addEventListener('click', function () {
    var st = S.st;
    if (!st.inf) st.coins += 10000;
    S.playCoinSound();
    S.pushMsg('النظام', '💰 تمت إضافة +10,000 كوينز');
    S.addXp(40);
  });

  document.getElementById('btnSetTargetLv').addEventListener('click', function () {
    var st = S.st;
    var raw = parseInt(document.getElementById('targetLvInput').value, 10);
    if (isNaN(raw)) return;
    var targetLv = Math.max(1, Math.min(100, raw));
    st.xp = S.xpForTargetLevel(targetLv);
    S.playCoinSound();
    S.pushMsg('النظام', '⚡ تم ضبط لفل الحساب مباشرة إلى LV.' + targetLv + ' (الحد الأقصى LV.100)');
    S.renderAll();
  });

  return {};
})();
