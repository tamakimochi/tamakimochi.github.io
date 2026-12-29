/* =====================
  DATA
===================== */
var WD = [];
var ALL_TAGS = ["すべて"].concat(
  WD.map(function (w) {
    return w.tag;
  }).filter(function (t, i, a) {
    return a.indexOf(t) === i;
  }),
);