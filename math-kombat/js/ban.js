// Một link dùng mãi: lúc mở, game hỏi tệp ban.txt trên nhánh xem có bản mới hơn không, có thì tự chuyển sang link của bản đó.
// ban.txt chỉ có một dòng "<số bản> <mã commit>". Chỉ đi tới số lớn hơn nên không bao giờ lùi bản hay chạy vòng.
export const BAN = 3;
const GOC = 'https://raw.githubusercontent.com/trongminhn317-sketch/Ve-hinh/claude/gifted-hawking-bzhof6/math-kombat/ban.txt';
const cho = (p, ms) => Promise.race([p, new Promise((ok) => setTimeout(ok, ms, null))]);
// trả về true nếu đang chuyển trang. Hỏi quá 2 giây không được thì cứ chơi bản đang có.
export async function lenBan() {
  const m = /^(.*\/)([0-9a-f]{40})(\/math-kombat\/.*)$/.exec(location.pathname); if (!m) return false;
  try {
    const u = await cho((async () => {
      const r = await fetch(GOC + '?t=' + Math.floor(Date.now() / 6e4), { cache: 'no-store' }); if (!r.ok) return null; const q = /^(\d+) ([0-9a-f]{40})\s*$/.exec(await r.text()); if (!q || +q[1] <= BAN || q[2] === m[2]) return null;
      const to = location.origin + m[1] + q[2] + m[3] + location.search; return (await fetch(to)).ok ? to : null;
    })(), 2000);
    if (!u) return false; location.replace(u); return true;
  } catch (e) { return false; }
}
