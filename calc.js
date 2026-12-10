// 스윙 거래만 따로 계산 (이동평균 평단가, 수수료 포함)
function calc(data) {
  const fee = data.fee / 100;
  let qty = 0, cost = 0, cash = data.seed, realized = 0, valid = true;
  const profits = {};
  for (const t of data.trades) {
    const amount = t.price * t.qty;
    if (t.side === 'buy') {
      qty += t.qty;
      cost += amount * (1 + fee);
      cash -= amount * (1 + fee);
    } else {
      if (t.qty > qty + 1e-8) { valid = false; break; }
      const sold = cost * Math.min(t.qty / qty, 1);
      const got = amount * (1 - fee);
      profits[t.id] = got - sold;
      realized += got - sold;
      cash += got;
      cost -= sold;
      qty -= t.qty;
      if (qty < 1e-8) { qty = 0; cost = 0; }
    }
  }
  return { qty, cost, cash, realized, profits, valid };
}
if (typeof module !== 'undefined') module.exports = calc;
