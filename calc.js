// 스윙 거래만 따로 계산 (이동평균). cost는 수수료 포함, gross는 제외(업비트 평단가 방식)
function calc(data) {
  const fee = data.fee / 100;
  let qty = 0, cost = 0, gross = 0, cash = data.seed, realized = 0, valid = true;
  const profits = {};
  for (const t of data.trades) {
    const amount = t.price * t.qty;
    if (t.side === 'buy') {
      qty += t.qty;
      cost += amount * (1 + fee);
      gross += amount;
      cash -= amount * (1 + fee);
    } else {
      if (t.qty > qty + 1e-8) { valid = false; break; }
      const sold = cost * Math.min(t.qty / qty, 1);
      const got = amount * (1 - fee);
      profits[t.id] = got - sold;
      realized += got - sold;
      cash += got;
      cost -= sold;
      gross -= gross * Math.min(t.qty / qty, 1);
      qty -= t.qty;
      if (qty < 1e-8) { qty = 0; cost = 0; gross = 0; }
    }
  }
  return { qty, cost, gross, cash, realized, profits, valid };
}
if (typeof module !== 'undefined') module.exports = calc;
