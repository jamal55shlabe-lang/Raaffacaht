window.RoomsModule = (function () {
  var S = window.CoreState;

  function enterRoom(idx) {
    var st = S.st;
    if (!st.rooms[idx]) return;
    st.activeRoom = idx;
    st.rooms[idx].viewers += 1;
    document.getElementById('rTitle').textContent = st.rooms[idx].name;
    document.getElementById('rJoinStatus').textContent = 'دخل ' + st.name + ' [LV.' + S.calcLv(st.xp) + ']';
    S.pushMsg(st.name, 'دخل (' + st.rooms[idx].name + ')');
    S.renderAll();
  }

  function render() {
    var st = S.st;
    var cur = st.rooms[st.activeRoom] || st.rooms[0];
    document.getElementById('rTitle').textContent = cur.name;
    document.getElementById('rViewers').textContent = cur.viewers;
    document.getElementById('rCup').textContent = cur.cup.toLocaleString('en-US');

    var rBox = document.getElementById('roomsListBox');
    rBox.innerHTML = '';
    for (var i = 0; i < st.rooms.length; i++) {
      (function (idx) {
        var r = st.rooms[idx];
        var d = document.createElement('div');
        d.className = 'room-pick' + (idx === st.activeRoom ? ' active' : '');
        d.innerHTML = '<div class="room-pick-name">' + r.name + '</div><div class="room-pick-meta">👁️ ' + r.viewers + ' • 🏆 ' + r.cup.toLocaleString('en-US') + '</div>';
        d.addEventListener('click', function () { enterRoom(idx); });
        rBox.appendChild(d);
      })(i);
    }

    var mBox = document.getElementById('micsBox');
    mBox.innerHTML = '';
    for (var m = 0; m < 6; m++) {
      (function (idx) {
        var occ = st.mics[idx];
        var isMe = occ === st.name;
        var isSel = st.sel.indexOf(idx) > -1;
        var wrap = document.createElement('div');
        wrap.className = 'mic-wrap' + (isMe ? ' me' : '') + (isMe && st.halo ? ' halo' : '');

        var seat = document.createElement('div');
        seat.className = 'mic-seat';
        seat.textContent = '🎤 مايك ' + (idx + 1) + ': ' + (occ ? occ : 'فارغ');
        seat.addEventListener('click', function () {
          if (occ && occ !== st.name) return;
          if (isMe) st.mics[idx] = null;
          else {
            for (var k = 0; k < st.mics.length; k++) if (st.mics[k] === st.name) st.mics[k] = null;
            st.mics[idx] = st.name;
            st.halo = true;
            S.addXp(15);
          }
          S.renderAll();
        });

        var tBtn = document.createElement('button');
        tBtn.type = 'button';
        tBtn.className = 'mic-target-btn' + (isSel ? ' selected' : '');
        tBtn.textContent = isSel ? '✓ محدد للإهداء' : 'تحديد للإهداء';
        tBtn.addEventListener('click', function () {
          var pos = st.sel.indexOf(idx);
          if (pos > -1 && st.sel.length > 1) st.sel.splice(pos, 1);
          else if (pos === -1) st.sel.push(idx);
          S.renderAll();
        });

        wrap.appendChild(seat);
        wrap.appendChild(tBtn);
        mBox.appendChild(wrap);
      })(m);
    }
  }

  document.getElementById('btnVisitorJoin').addEventListener('click', function () {
    var st = S.st;
    st.rooms[st.activeRoom].viewers += 1;
    S.pushMsg('ضيف', 'دخل الروم [LV.15]');
    S.renderAll();
  });

  document.getElementById('btnToggleHalo').addEventListener('click', function () {
    S.st.halo = !S.st.halo;
    S.renderAll();
  });

  document.getElementById('btnSelectAllMics').addEventListener('click', function () {
    S.st.sel = [0, 1, 2, 3, 4, 5];
    S.renderAll();
  });

  document.getElementById('btnSendMsg').addEventListener('click', function () {
    var inp = document.getElementById('cInput');
    if (!inp.value.trim()) return;
    S.pushMsg(S.st.name, inp.value.trim());
    inp.value = '';
    S.addXp(25);
  });

  return { render: render };
})();
