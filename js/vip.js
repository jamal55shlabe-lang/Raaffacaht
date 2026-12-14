window.VipModule = (function () {
  var S = window.CoreState;

  function setVip(tier, cost, xpGain) {
    var st = S.st;
    if (cost > 0 && !st.inf && st.coins < cost) {
      alert('رصيد الكوينز غير كافٍ لتفعيل VIP ' + tier);
      return;
    }
    if (cost > 0 && !st.inf) st.coins -= cost;
    st.vipTier = tier;
    st.halo = true;
    S.playCoinSound();
    S.pushMsg('النظام', '👑 تم تفعيل باقة VIP ' + tier + ' لحساب ' + st.name);
    S.addXp(xpGain || 100);
  }

  document.getElementById('btnVipSilver').addEventListener('click', function () {
    setVip('فضي', 1000, 120);
  });

  document.getElementById('btnVipGold').addEventListener('click', function () {
    setVip('ذهبي', 5000, 350);
  });

  document.getElementById('btnVipRoyal').addEventListener('click', function () {
    setVip('ملكي', 20000, 900);
  });

  return {};
})();
