<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>BAS PRIX – Marketplace du Togo</title>
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Fraunces:wght@700;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@latest/tabler-icons.min.css">
<style>
:root{
  --g:#006B3F;--g2:#00883F;--gl:#d4f0e3;--gm:#4ade80;
  --y:#FFCE00;--yl:#fff8d0;
  --r:#D62828;--rl:#fde8e8;
  --dk:#0a1a0f;--dk2:#1a2e1f;
  --card:#fff;--bg:#f2f7f4;
  --bd:rgba(0,107,63,.12);--bd2:rgba(0,107,63,.25);
  --tx:#0a1a0f;--t2:#3a5a45;--t3:#7a9a85;
  --rad:16px;--rs:10px;
  --sh:0 4px 24px rgba(0,107,63,.10);--sh2:0 8px 40px rgba(0,107,63,.18)
}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:'Space Grotesk',sans-serif;background:var(--bg);color:var(--tx);min-height:100vh}
::-webkit-scrollbar{width:5px}::-webkit-scrollbar-thumb{background:var(--gl);border-radius:10px}

/* ── HEADER ── */
header{background:var(--dk);position:sticky;top:0;z-index:50;padding:0 1.25rem;border-bottom:3px solid var(--y)}
.hi{max-width:1120px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;height:60px}
.logo{font-family:'Fraunces',serif;font-size:24px;font-weight:900;color:#fff;display:flex;align-items:center;gap:8px}
.logo em{color:var(--y);font-style:normal}.logo span{color:var(--r)}
.flag{display:flex;gap:3px}.fs{width:5px;height:20px;border-radius:3px}
.fs1{background:var(--g)}.fs2{background:var(--y)}.fs3{background:var(--r)}
.hn{display:flex;gap:7px;align-items:center}

/* ── BUTTONS ── */
.btn{padding:7px 14px;border-radius:var(--rs);border:1.5px solid rgba(255,255,255,.2);background:transparent;color:#fff;font-size:13px;font-family:'Space Grotesk',sans-serif;font-weight:500;cursor:pointer;display:flex;align-items:center;gap:6px;transition:all .17s}
.btn:hover{background:rgba(255,255,255,.1)}
.by{background:var(--y);border-color:var(--y);color:var(--dk);font-weight:700}.by:hover{background:#f0c200;transform:translateY(-1px)}
.bg{background:var(--g);border-color:var(--g);color:#fff;font-weight:600}.bg:hover{background:var(--g2)}
.br{background:var(--r);border-color:var(--r);color:#fff}.br:hover{opacity:.9}
.bl{background:var(--card);border-color:var(--bd2);color:var(--tx)}.bl:hover{background:var(--bg);border-color:var(--g)}
.bo{border-color:var(--y);color:var(--y)}.bo:hover{background:rgba(255,206,0,.1)}

/* ── LAYOUT ── */
main{max-width:1120px;margin:0 auto;padding:1.25rem}
.page{display:none}.page.active{display:block}

/* ── HERO ── */
.hero{background:var(--dk2);border-radius:var(--rad);padding:2rem 1.75rem;margin-bottom:1.25rem;position:relative;overflow:hidden}
.hero::before{content:'';position:absolute;top:0;left:0;right:0;height:4px;background:linear-gradient(90deg,var(--g) 40%,var(--y) 40%,var(--y) 60%,var(--r) 60%)}
.hero h1{font-family:'Fraunces',serif;font-size:28px;font-weight:900;color:#fff;margin-bottom:5px}
.hero h1 span{color:var(--y)}
.hero p{font-size:13px;color:rgba(255,255,255,.55);margin-bottom:1.25rem}
.sbar{display:flex;gap:7px;background:rgba(255,255,255,.08);border:1.5px solid rgba(255,255,255,.15);border-radius:var(--rs);padding:5px 5px 5px 12px;align-items:center}
.sbar input{flex:1;border:none;outline:none;font-size:13px;font-family:'Space Grotesk',sans-serif;background:transparent;color:#fff}
.sbar input::placeholder{color:rgba(255,255,255,.35)}
.sbar select{border:none;outline:none;font-size:12px;color:rgba(255,255,255,.7);background:rgba(255,255,255,.1);border-radius:7px;padding:5px 8px;font-family:'Space Grotesk',sans-serif}
.sbar select option{color:var(--tx);background:#fff}
.sbar button{background:var(--y);border:none;color:var(--dk);padding:7px 16px;border-radius:7px;cursor:pointer;font-size:13px;font-weight:700;font-family:'Space Grotesk',sans-serif;transition:all .15s}

/* ── STATS ── */
.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:9px;margin-bottom:1.25rem}
.sc{background:var(--card);border:1.5px solid var(--bd);border-radius:var(--rs);padding:13px;text-align:center;position:relative;overflow:hidden;transition:transform .15s}
.sc:hover{transform:translateY(-2px)}
.sc::after{content:'';position:absolute;bottom:0;left:0;right:0;height:3px}
.sc:nth-child(1)::after{background:var(--g)}.sc:nth-child(2)::after{background:var(--y)}.sc:nth-child(3)::after{background:var(--r)}
.sc .n{font-family:'Fraunces',serif;font-size:24px;font-weight:900;color:var(--g)}
.sc .l{font-size:11px;color:var(--t3);text-transform:uppercase;letter-spacing:.05em}

/* ── GRID ── */
.sth{font-family:'Fraunces',serif;font-size:19px;font-weight:700;color:var(--dk);display:flex;align-items:center;gap:8px}
.sth::after{content:'';flex:1;height:1.5px;background:linear-gradient(90deg,var(--bd2),transparent)}
.pgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:13px}
.pc{background:var(--card);border:1.5px solid var(--bd);border-radius:var(--rad);overflow:hidden;cursor:pointer;transition:all .2s}
.pc:hover{transform:translateY(-4px);box-shadow:var(--sh2);border-color:var(--g)}
.pi{width:100%;height:148px;background:linear-gradient(135deg,#f0f7f3,#e6f5ec);display:flex;align-items:center;justify-content:center;font-size:50px;position:relative}
.be{position:absolute;top:9px;left:9px;font-size:10px;font-weight:700;padding:2px 9px;border-radius:20px;text-transform:uppercase}
.bn{background:var(--g);color:#fff}.boc{background:var(--y);color:var(--dk)}
.pcat-b{position:absolute;bottom:7px;right:7px;font-size:10px;background:rgba(0,0,0,.45);color:#fff;padding:2px 8px;border-radius:20px}
.pb{padding:11px 13px}
.pt{font-weight:600;font-size:13px;margin-bottom:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pp{font-family:'Fraunces',serif;font-size:17px;font-weight:900;color:var(--g);margin-bottom:4px}
.pm{font-size:11px;color:var(--t3);display:flex;align-items:center;gap:3px}
.empty{text-align:center;padding:3.5rem 1rem;color:var(--t3);grid-column:1/-1}
.empty i{font-size:44px;display:block;margin-bottom:1rem;opacity:.2}

/* ── OVERLAY / MODAL ── */
.ov{display:none;position:fixed;inset:0;background:rgba(10,26,15,.7);z-index:200;align-items:center;justify-content:center;padding:1rem;backdrop-filter:blur(4px)}
.ov.open{display:flex}
.modal{background:var(--card);border-radius:var(--rad);width:100%;max-width:520px;max-height:90vh;overflow-y:auto;position:relative;border:1.5px solid var(--bd)}
.mi{width:100%;height:190px;background:linear-gradient(135deg,var(--dk2),var(--dk));display:flex;align-items:center;justify-content:center;font-size:76px;position:relative;border-radius:var(--rad) var(--rad) 0 0}
.mi::after{content:'';position:absolute;bottom:0;left:0;right:0;height:3px;background:linear-gradient(90deg,var(--g) 33%,var(--y) 33%,var(--y) 66%,var(--r) 66%)}
.mb{padding:1.2rem}
.mt{font-family:'Fraunces',serif;font-size:20px;font-weight:900;margin:7px 0 3px}
.mp{font-family:'Fraunces',serif;font-size:24px;color:var(--g);font-weight:900;margin-bottom:9px}
.md{font-size:13px;color:var(--t2);line-height:1.75;margin-bottom:1rem;border-left:3px solid var(--y);padding-left:10px}
.tags{display:flex;gap:5px;flex-wrap:wrap;margin-bottom:1rem}
.tag{font-size:11px;background:var(--gl);color:var(--g);padding:3px 10px;border-radius:20px;display:flex;align-items:center;gap:3px;font-weight:500}
.tag.yt{background:var(--yl);color:#7a5c00}.tag.rt{background:var(--rl);color:var(--r)}
.sbox{background:var(--bg);border-radius:var(--rs);padding:13px;margin-bottom:1rem;border:1.5px solid var(--bd)}
.sbox h4{font-size:10px;color:var(--t3);margin-bottom:9px;text-transform:uppercase;letter-spacing:.08em;font-weight:600}
.av{width:40px;height:40px;border-radius:50%;background:linear-gradient(135deg,var(--g),var(--g2));display:flex;align-items:center;justify-content:center;font-weight:700;font-size:12px;color:#fff;flex-shrink:0;border:2px solid var(--y)}
.cr{display:flex;align-items:center;gap:7px;font-size:12px;color:var(--t2);margin-bottom:5px}
.cr i{font-size:14px;color:var(--g)}
.mc{position:absolute;top:11px;right:11px;background:rgba(255,255,255,.15);border:1.5px solid rgba(255,255,255,.3);border-radius:50%;width:32px;height:32px;display:flex;align-items:center;justify-content:center;cursor:pointer;color:#fff}

/* ── FORM ── */
.fc{background:var(--card);border:1.5px solid var(--bd);border-radius:var(--rad);padding:1.4rem;margin-bottom:1rem;box-shadow:0 2px 8px rgba(0,107,63,.05)}
.fct{font-family:'Fraunces',serif;font-size:16px;font-weight:700;margin-bottom:1rem;display:flex;align-items:center;gap:7px}
.fct i{color:var(--g);font-size:16px;background:var(--gl);padding:6px;border-radius:8px}
.fg{margin-bottom:.85rem}
.fg label{display:block;font-size:11px;color:var(--t2);margin-bottom:4px;font-weight:600;text-transform:uppercase;letter-spacing:.04em}
.fg input,.fg textarea,.fg select{width:100%;padding:9px 13px;border:1.5px solid var(--bd);border-radius:var(--rs);background:var(--bg);color:var(--tx);font-size:13px;font-family:'Space Grotesk',sans-serif;transition:all .17s}
.fg input:focus,.fg textarea:focus,.fg select:focus{outline:none;border-color:var(--g);background:#fff;box-shadow:0 0 0 3px rgba(0,107,63,.08)}
.fg textarea{resize:vertical;min-height:80px;line-height:1.6}
.fr{display:grid;grid-template-columns:1fr 1fr;gap:11px}
.ua{border:2px dashed var(--bd2);border-radius:var(--rs);padding:1.75rem;text-align:center;cursor:pointer;color:var(--t3);background:var(--gl);transition:all .17s}
.ua:hover{border-color:var(--g);color:var(--g)}
.ua i{font-size:28px;display:block;margin-bottom:6px}
.okbar{background:var(--gl);border:1.5px solid var(--g);border-radius:var(--rs);padding:11px 14px;color:var(--g);font-size:13px;display:none;align-items:center;gap:7px;margin-bottom:1rem;font-weight:600}
.errbar{background:var(--rl);border:1.5px solid var(--r);border-radius:var(--rs);padding:10px 13px;color:var(--r);font-size:13px;margin-bottom:.75rem;display:none;font-weight:500}

/* ── AUTH ── */
.abox{background:var(--card);border-radius:var(--rad);width:100%;max-width:420px;padding:2rem;position:relative;border:1.5px solid var(--bd);box-shadow:var(--sh2)}
.ahead{background:var(--dk);margin:-2rem -2rem 1.5rem;padding:1.4rem 2rem;border-radius:var(--rad) var(--rad) 0 0;position:relative;overflow:hidden}
.ahead::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,var(--g) 33%,var(--y) 33%,var(--y) 66%,var(--r) 66%)}
.ahead h2{font-family:'Fraunces',serif;font-size:20px;font-weight:900;color:#fff}
.ahead p{font-size:12px;color:rgba(255,255,255,.45);margin-top:3px}
.atabs{display:flex;gap:4px;background:var(--bg);padding:4px;border-radius:var(--rs);margin-bottom:1.2rem;border:1.5px solid var(--bd)}
.atab{flex:1;padding:7px;text-align:center;font-size:13px;cursor:pointer;border-radius:7px;border:none;background:transparent;color:var(--t2);font-family:'Space Grotesk',sans-serif;font-weight:500}
.atab.active{background:var(--g);color:#fff;font-weight:700}

/* ── USER BADGE ── */
.ubadge{display:flex;align-items:center;gap:7px;padding:5px 11px;border-radius:var(--rs);border:1.5px solid rgba(255,206,0,.4);cursor:pointer;font-size:13px;font-weight:600;background:rgba(255,206,0,.1);color:var(--y)}
.uav{width:25px;height:25px;border-radius:50%;background:var(--y);color:var(--dk);display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:800}
.ddm{display:none;position:absolute;right:0;top:calc(100% + 7px);background:var(--dk);border:1.5px solid rgba(255,255,255,.1);border-radius:var(--rs);min-width:185px;box-shadow:0 12px 40px rgba(0,0,0,.4);z-index:100;overflow:hidden}
.ddm.open{display:block}
.ddi{display:flex;align-items:center;gap:8px;padding:9px 13px;font-size:13px;cursor:pointer;color:rgba(255,255,255,.8)}
.ddi:hover{background:rgba(255,255,255,.07);color:#fff}
.ddi.danger{color:#ff7070}.ddi.danger:hover{background:rgba(214,40,40,.15)}
.ddsep{border:none;border-top:1px solid rgba(255,255,255,.07);margin:3px 0}

/* ── NOTIF ── */
.nbadge{position:absolute;top:-4px;right:-4px;background:var(--r);color:#fff;font-size:9px;font-weight:800;width:16px;height:16px;border-radius:50%;display:none;align-items:center;justify-content:center;border:2px solid var(--dk)}
.nbadge.show{display:flex}
.npanel{display:none;position:absolute;right:0;top:calc(100% + 7px);background:var(--dk);border:1.5px solid rgba(255,255,255,.1);border-radius:var(--rad);width:290px;box-shadow:0 12px 40px rgba(0,0,0,.4);z-index:200;overflow:hidden}
.npanel.open{display:block}
.np-h{padding:11px 15px;font-weight:600;font-size:13px;border-bottom:1px solid rgba(255,255,255,.08);display:flex;justify-content:space-between;align-items:center;color:#fff}
.np-it{padding:11px 15px;border-bottom:1px solid rgba(255,255,255,.06);cursor:pointer}
.np-it:hover{background:rgba(255,255,255,.06)}
.np-it.unread{background:rgba(0,107,63,.2)}
.np-it .nt{font-size:13px;font-weight:600;color:#fff}
.np-it .ns{font-size:11px;color:rgba(255,255,255,.4);margin-top:2px}
.np-empty{padding:1.5rem;text-align:center;color:rgba(255,255,255,.3);font-size:13px}

/* ── DASHBOARD ── */
.dsh{max-width:920px;margin:0 auto}
.dhead{background:var(--dk);border-radius:var(--rad);padding:1.4rem;margin-bottom:1rem;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;position:relative;overflow:hidden}
.dhead::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,var(--g) 33%,var(--y) 33%,var(--y) 66%,var(--r) 66%)}
.plan-badge{padding:4px 12px;border-radius:20px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.05em}
.plan-free{background:rgba(255,255,255,.1);color:rgba(255,255,255,.6)}
.plan-standard{background:var(--yl);color:#7a5c00}
.plan-premium{background:linear-gradient(135deg,var(--y),#f59e0b);color:var(--dk)}
.dstats{display:grid;grid-template-columns:repeat(4,1fr);gap:9px;margin-bottom:1rem}
.dst{background:var(--card);border:1.5px solid var(--bd);border-radius:var(--rs);padding:13px;text-align:center;position:relative;overflow:hidden;transition:transform .15s}
.dst:hover{transform:translateY(-2px)}
.dst::after{content:'';position:absolute;bottom:0;left:0;right:0;height:3px}
.dst:nth-child(1)::after{background:var(--g)}.dst:nth-child(2)::after{background:var(--y)}.dst:nth-child(3)::after{background:var(--r)}.dst:nth-child(4)::after{background:var(--g)}
.dst .n{font-family:'Fraunces',serif;font-size:22px;font-weight:900;color:var(--g)}
.dst .l{font-size:10px;color:var(--t3);text-transform:uppercase;letter-spacing:.05em;margin-top:2px}
.alist{background:var(--card);border:1.5px solid var(--bd);border-radius:var(--rad);padding:1.25rem}
.ar{display:flex;align-items:center;gap:11px;padding:11px 0;border-bottom:1.5px solid var(--bd)}
.ar:last-child{border-bottom:none}
.aemoji{width:46px;height:46px;background:linear-gradient(135deg,#f0f7f3,#e6f5ec);border-radius:var(--rs);display:flex;align-items:center;justify-content:center;font-size:22px;flex-shrink:0;border:1.5px solid var(--bd)}
.ainfo{flex:1;min-width:0}
.atitle{font-weight:600;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.aprice{font-size:13px;color:var(--g);font-weight:700;font-family:'Fraunces',serif}
.ameta{font-size:11px;color:var(--t3)}
.aacts{display:flex;gap:5px;flex-shrink:0}
.bi{width:30px;height:30px;border-radius:var(--rs);border:1.5px solid var(--bd);background:transparent;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:14px;color:var(--t2);transition:all .15s}
.bi:hover{background:var(--bg)}
.bi.del:hover{background:var(--rl);border-color:var(--r);color:var(--r)}
.bi.edit:hover{background:var(--gl);border-color:var(--g);color:var(--g)}

/* ── PLANS ── */
.plans-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:1rem}
.plan-card{background:var(--card);border:1.5px solid var(--bd);border-radius:var(--rad);padding:1.25rem;text-align:center;position:relative;transition:all .2s}
.plan-card:hover{transform:translateY(-3px);box-shadow:var(--sh)}
.plan-card.featured{border:2px solid var(--y);box-shadow:0 0 0 4px rgba(255,206,0,.1)}
.plan-card .badge-top{position:absolute;top:-12px;left:50%;transform:translateX(-50%);background:var(--y);color:var(--dk);font-size:11px;font-weight:700;padding:3px 12px;border-radius:20px;white-space:nowrap}
.plan-name{font-family:'Fraunces',serif;font-size:18px;font-weight:900;margin-bottom:4px}
.plan-price{font-family:'Fraunces',serif;font-size:28px;font-weight:900;color:var(--g);margin-bottom:3px}
.plan-period{font-size:11px;color:var(--t3);margin-bottom:1rem}
.plan-feature{font-size:12px;color:var(--t2);margin-bottom:5px;display:flex;align-items:center;gap:5px}
.plan-feature i{color:var(--g);font-size:13px}

/* ── PAYMENT ── */
.pay-methods{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:1rem}
.pay-method{background:var(--bg);border:2px solid var(--bd);border-radius:var(--rs);padding:14px;text-align:center;cursor:pointer;transition:all .17s}
.pay-method:hover{border-color:var(--g)}
.pay-method.selected{border-color:var(--g);background:var(--gl)}
.pay-method .pm-logo{font-size:28px;margin-bottom:5px}
.pay-method .pm-name{font-size:12px;font-weight:700;color:var(--tx)}
.pay-method .pm-sub{font-size:10px;color:var(--t3)}
.pay-steps{display:none}
.pay-steps.show{display:block}

/* ── CHAT ── */
.chat-layout{display:grid;grid-template-columns:265px 1fr;gap:11px;min-height:520px}
.csidebar{background:var(--card);border:1.5px solid var(--bd);border-radius:var(--rad);overflow:hidden}
.csidebar-h{padding:11px 13px;border-bottom:1.5px solid var(--bd);font-weight:700;font-size:13px;background:var(--dk);color:#fff;display:flex;align-items:center;gap:6px}
.conv-it{display:flex;align-items:center;gap:9px;padding:11px 13px;cursor:pointer;transition:background .12s;border-bottom:1px solid var(--bd)}
.conv-it:hover{background:var(--gl)}
.conv-it.active{background:var(--gl);border-left:3px solid var(--g)}
.cav{width:38px;height:38px;border-radius:50%;background:linear-gradient(135deg,var(--g),var(--g2));display:flex;align-items:center;justify-content:center;font-weight:700;font-size:12px;color:#fff;flex-shrink:0;position:relative;border:2px solid var(--y)}
.conl{position:absolute;bottom:0;right:0;width:10px;height:10px;border-radius:50%;background:#22c55e;border:2px solid var(--card)}
.cname{font-weight:600;font-size:13px}
.clast{font-size:11px;color:var(--t3);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ctime{font-size:10px;color:var(--t3);flex-shrink:0}

.chat-win{display:flex;flex-direction:column;height:520px;background:var(--card);border:1.5px solid var(--bd);border-radius:var(--rad);overflow:hidden}
.chat-hd{display:flex;align-items:center;gap:9px;padding:11px 13px;border-bottom:1.5px solid var(--bd);background:var(--dk)}
.chat-hd-name{font-weight:700;font-size:13px;color:#fff}
.chat-hd-status{font-size:11px;color:var(--y)}
.chat-hd-acts{display:flex;gap:5px;margin-left:auto}
.cbtn{width:32px;height:32px;border-radius:50%;border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:14px;transition:all .15s}
.cbtn-g{background:rgba(0,107,63,.3);color:var(--y)}.cbtn-g:hover{background:var(--g);color:#fff;transform:scale(1.1)}
.cbtn-y{background:rgba(255,206,0,.15);color:var(--y)}.cbtn-y:hover{background:var(--y);color:var(--dk);transform:scale(1.1)}
.chat-msgs{flex:1;overflow-y:auto;padding:.9rem;display:flex;flex-direction:column;gap:7px;background:linear-gradient(180deg,#f0f7f3,#f8faf9)}
.mb2{max-width:72%;padding:8px 12px;border-radius:13px;font-size:13px;line-height:1.55;position:relative}
.mb2.me{background:linear-gradient(135deg,var(--g),var(--g2));color:#fff;align-self:flex-end;border-bottom-right-radius:4px;box-shadow:0 2px 8px rgba(0,107,63,.25)}
.mb2.them{background:var(--card);border:1.5px solid var(--bd);align-self:flex-start;border-bottom-left-radius:4px;color:var(--tx)}
.mtime{font-size:10px;opacity:.6;margin-top:3px;text-align:right}
.mloc{display:flex;align-items:center;gap:7px;background:rgba(255,255,255,.2);border-radius:9px;padding:7px 11px;cursor:pointer;font-size:12px}
.mvoice{display:flex;align-items:center;gap:7px;min-width:140px}
.vplay{width:28px;height:28px;border-radius:50%;background:rgba(255,255,255,.25);border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:12px;color:#fff;flex-shrink:0}
.them .vplay{background:var(--gl);color:var(--g)}
.vbar{flex:1;height:4px;background:rgba(255,255,255,.3);border-radius:2px}
.them .vbar{background:var(--bd2)}
.vfill{height:100%;background:rgba(255,255,255,.8);border-radius:2px;width:30%}
.them .vfill{background:var(--g)}
.vdur{font-size:10px;opacity:.65}

.chat-inp-area{border-top:1.5px solid var(--bd);background:var(--card)}
.chat-atts{display:none;padding:7px 9px;gap:5px;flex-wrap:wrap;border-bottom:1.5px solid var(--bd);background:var(--gl)}
.chat-atts.open{display:flex}
.att-b{display:flex;flex-direction:column;align-items:center;gap:3px;padding:7px 12px;border-radius:var(--rs);border:1.5px solid var(--bd2);background:#fff;cursor:pointer;font-size:11px;color:var(--t2);font-weight:600;transition:all .15s}
.att-b i{font-size:18px}
.att-b:hover{border-color:var(--g);color:var(--g);background:var(--gl)}
.chat-row{display:flex;align-items:center;gap:7px;padding:7px 9px}
.chat-in{flex:1;border:1.5px solid var(--bd);border-radius:20px;padding:8px 14px;font-size:13px;font-family:'Space Grotesk',sans-serif;outline:none;background:var(--bg);resize:none;max-height:75px;line-height:1.5;transition:border-color .17s}
.chat-in:focus{border-color:var(--g);background:#fff;box-shadow:0 0 0 3px rgba(0,107,63,.08)}
.send-b{width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,var(--g),var(--g2));border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;color:#fff;font-size:15px;flex-shrink:0;box-shadow:0 3px 10px rgba(0,107,63,.3);transition:all .15s}
.send-b:hover{transform:scale(1.08)}
.att-tog{width:34px;height:34px;border-radius:50%;border:1.5px solid var(--bd2);background:transparent;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:15px;color:var(--t2);transition:all .15s}
.att-tog:hover{background:var(--gl);color:var(--g)}
.recd{display:none;align-items:center;gap:5px;padding:3px 9px;background:var(--rl);border-radius:20px;font-size:11px;color:var(--r);font-weight:600}
.recd.show{display:flex}
.recdot{width:7px;height:7px;border-radius:50%;background:var(--r);animation:blink 1s infinite}
@keyframes blink{0%,100%{opacity:1}50%{opacity:.2}}

/* ── CALL OVERLAY ── */
.call-ov{display:none;position:fixed;inset:0;background:var(--dk);z-index:500;flex-direction:column;align-items:center;justify-content:center;color:#fff}
.call-ov.open{display:flex}
.call-ov::before{content:'';position:absolute;inset:0;background:radial-gradient(circle at 50% 30%,rgba(0,107,63,.3),transparent 60%)}
.call-av{width:88px;height:88px;border-radius:50%;background:linear-gradient(135deg,var(--g),var(--g2));display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:900;margin-bottom:1rem;border:3px solid var(--y);box-shadow:0 0 0 8px rgba(255,206,0,.1),0 0 0 16px rgba(255,206,0,.05)}
.call-name{font-family:'Fraunces',serif;font-size:24px;font-weight:900;margin-bottom:3px}
.call-status{font-size:13px;color:var(--y);margin-bottom:.5rem}
.call-timer{font-size:24px;font-weight:700;font-family:'Fraunces',serif;margin-bottom:2.5rem;color:var(--y)}
.call-acts{display:flex;gap:18px}
.ca{width:56px;height:56px;border-radius:50%;border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:21px;transition:all .18s}
.ca-end{background:var(--r)}.ca-end:hover{opacity:.85;transform:scale(1.08)}
.ca-mic,.ca-spk{background:rgba(255,255,255,.12)}.ca-mic:hover,.ca-spk:hover{background:rgba(255,255,255,.22)}
.ca i{color:#fff}

/* ── ADMIN PANEL ── */
.admin-wrap{max-width:1000px;margin:0 auto}
.admin-head{background:var(--dk);border-radius:var(--rad);padding:1.25rem 1.5rem;margin-bottom:1rem;display:flex;align-items:center;justify-content:space-between;position:relative;overflow:hidden}
.admin-head::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,var(--g) 33%,var(--y) 33%,var(--y) 66%,var(--r) 66%)}
.admin-head h2{font-family:'Fraunces',serif;font-size:20px;font-weight:900;color:#fff;display:flex;align-items:center;gap:8px}
.admin-tabs{display:flex;gap:6px;background:rgba(255,255,255,.07);padding:4px;border-radius:var(--rs);margin-bottom:1rem;border:1px solid rgba(255,255,255,.1)}
.admin-tab{padding:7px 14px;border-radius:7px;border:none;background:transparent;color:rgba(255,255,255,.6);font-family:'Space Grotesk',sans-serif;font-size:13px;cursor:pointer;transition:all .15s}
.admin-tab.active{background:var(--y);color:var(--dk);font-weight:700}
.admin-body{background:var(--card);border:1.5px solid var(--bd);border-radius:var(--rad);padding:1.25rem}
.atab-content{display:none}.atab-content.active{display:block}
.table{width:100%;border-collapse:collapse;font-size:13px}
.table th{padding:9px 12px;text-align:left;font-size:11px;color:var(--t3);text-transform:uppercase;letter-spacing:.05em;border-bottom:2px solid var(--bd);font-weight:600}
.table td{padding:10px 12px;border-bottom:1px solid var(--bd);vertical-align:middle}
.table tr:hover td{background:var(--bg)}
.pill{display:inline-block;padding:2px 9px;border-radius:20px;font-size:11px;font-weight:600}
.pill-g{background:var(--gl);color:var(--g)}.pill-y{background:var(--yl);color:#7a5c00}.pill-r{background:var(--rl);color:var(--r)}.pill-b{background:#e0f2fe;color:#0369a1}
.stat-cards-admin{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:1rem}
.sca{background:var(--card);border:1.5px solid var(--bd);border-radius:var(--rs);padding:14px;text-align:center;position:relative;overflow:hidden}
.sca::after{content:'';position:absolute;bottom:0;left:0;right:0;height:3px}
.sca:nth-child(1)::after{background:var(--g)}.sca:nth-child(2)::after{background:var(--y)}.sca:nth-child(3)::after{background:var(--r)}.sca:nth-child(4)::after{background:#7c3aed}
.sca .n{font-family:'Fraunces',serif;font-size:22px;font-weight:900;color:var(--g)}
.sca .l{font-size:10px;color:var(--t3);text-transform:uppercase;letter-spacing:.05em}
.dispute-box{background:var(--rl);border:1.5px solid var(--r);border-radius:var(--rs);padding:12px 14px;margin-bottom:.75rem}
.dispute-title{font-weight:700;font-size:13px;color:var(--r);display:flex;align-items:center;gap:6px;margin-bottom:6px}
.dispute-body{font-size:12px;color:var(--tx);line-height:1.6}

/* ── GOZEM ── */
.gozem-box{background:linear-gradient(135deg,#1a1a2e,#16213e);border-radius:var(--rad);padding:1.25rem;border:1.5px solid rgba(255,165,0,.3);margin-bottom:1rem}
.gozem-head{display:flex;align-items:center;gap:10px;margin-bottom:1rem}
.gozem-logo{width:44px;height:44px;background:linear-gradient(135deg,#ff8c00,#ff6200);border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:22px}
.gozem-title{font-family:'Fraunces',serif;font-size:17px;font-weight:900;color:#fff}
.gozem-sub{font-size:11px;color:rgba(255,255,255,.5);margin-top:2px}
.gozem-options{display:grid;grid-template-columns:repeat(3,1fr);gap:9px}
.gozem-opt{background:rgba(255,255,255,.07);border:1.5px solid rgba(255,255,255,.1);border-radius:var(--rs);padding:12px;text-align:center;cursor:pointer;transition:all .17s}
.gozem-opt:hover,.gozem-opt.selected{border-color:#ff8c00;background:rgba(255,140,0,.15)}
.gozem-opt i{font-size:24px;color:#ff8c00;display:block;margin-bottom:5px}
.gozem-opt .go-name{font-size:12px;font-weight:600;color:#fff}
.gozem-opt .go-sub{font-size:10px;color:rgba(255,255,255,.45);margin-top:2px}
.gozem-price{font-family:'Fraunces',serif;font-size:14px;font-weight:700;color:#ff8c00;margin-top:4px}

/* ── TOAST & BOTTOM NAV ── */
.toast{position:fixed;bottom:82px;left:50%;transform:translateX(-50%);background:var(--dk);color:#fff;padding:10px 18px;border-radius:25px;font-size:13px;z-index:1000;display:none;align-items:center;gap:7px;box-shadow:var(--sh2);border:1.5px solid rgba(255,206,0,.3);font-weight:500}
.toast.show{display:flex}
.bnav{display:none;position:fixed;bottom:0;left:0;right:0;background:var(--dk);border-top:3px solid var(--y);padding:5px 0;z-index:50}
.bni{display:flex;justify-content:space-around}
.nv{display:flex;flex-direction:column;align-items:center;gap:1px;font-size:9px;color:rgba(255,255,255,.4);cursor:pointer;padding:4px 8px;border:none;background:none;font-family:'Space Grotesk',sans-serif;font-weight:500;position:relative}
.nv i{font-size:20px}
.nv.active{color:var(--y)}
.nv-badge{position:absolute;top:2px;right:3px;background:var(--r);color:#fff;font-size:8px;font-weight:800;width:13px;height:13px;border-radius:50%;display:none;align-items:center;justify-content:center}
.nv-badge.show{display:flex}

/* ── INVITE CODE ── */
.invite-box{background:linear-gradient(135deg,var(--dk2),var(--dk));border-radius:var(--rad);padding:1.25rem;border:1.5px solid rgba(255,206,0,.2);margin-bottom:1rem}
.invite-box h3{font-family:'Fraunces',serif;font-size:16px;font-weight:900;color:#fff;margin-bottom:6px}
.invite-box p{font-size:12px;color:rgba(255,255,255,.5);margin-bottom:1rem}
.invite-code{font-family:'Fraunces',serif;font-size:22px;font-weight:900;color:var(--y);letter-spacing:4px;background:rgba(255,206,0,.1);border:1.5px dashed rgba(255,206,0,.4);border-radius:var(--rs);padding:12px;text-align:center;cursor:pointer;transition:all .17s}
.invite-code:hover{background:rgba(255,206,0,.15)}

@media(max-width:700px){
  .dstats,.stat-cards-admin,.plans-grid,.gozem-options,.pay-methods{grid-template-columns:repeat(2,1fr)}
  .fr{grid-template-columns:1fr}
  main{padding-bottom:72px}
  .bnav{display:block}
  .hn .btn span{display:none}
  .chat-layout{grid-template-columns:1fr}
  .csidebar{display:none}
  .admin-tabs{flex-wrap:wrap}
}
</style>
</head>
<body>

<header>
<div class="hi">
  <div class="logo">
    <div class="flag"><div class="fs fs1"></div><div class="fs fs2"></div><div class="fs fs3"></div></div>
    BAS <em>PRIX</em>
  </div>
  <div class="hn" id="hn"></div>
</div>
</header>

<main>

<!-- ══ ACCUEIL ══ -->
<div id="page-accueil" class="page active">
  <div class="hero">
    <h1>Achetez & Vendez au <span>meilleur prix</span></h1>
    <p>La marketplace #1 du Togo — Articles neufs et d'occasion près de chez vous 🇹🇬</p>
    <div class="sbar">
      <i class="ti ti-search" style="color:rgba(255,255,255,.4);font-size:15px"></i>
      <input type="text" id="si" placeholder="Rechercher un article..." oninput="fp()">
      <select id="cf" onchange="fp()">
        <option value="">Toutes catégories</option>
        <option>Électronique</option><option>Vêtements</option><option>Mobilier</option>
        <option>Véhicules</option><option>Maison & Jardin</option><option>Sport & Loisirs</option><option>Autres</option>
      </select>
      <button onclick="fp()">Chercher</button>
    </div>
  </div>
  <div class="stats">
    <div class="sc"><div class="n" id="s1">0</div><div class="l">Articles</div></div>
    <div class="sc"><div class="n" id="s2">0</div><div class="l">Vendeurs</div></div>
    <div class="sc"><div class="n" id="s3">0</div><div class="l">Villes</div></div>
  </div>
  <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:.9rem">
    <div class="sth">Articles disponibles</div>
  </div>
  <div class="pgrid" id="pg"></div>
</div>

<!-- ══ DASHBOARD ══ -->
<div id="page-dashboard" class="page">
<div class="dsh">
  <div class="dhead">
    <div>
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:4px">
        <div style="font-family:'Fraunces',serif;font-size:20px;font-weight:900;color:#fff">Bonjour, <span id="dn" style="color:var(--y)">—</span> 👋</div>
        <span class="plan-badge plan-free" id="plan-badge">Gratuit</span>
      </div>
      <div style="font-size:12px;color:rgba(255,255,255,.4)">Gérez vos articles depuis votre espace</div>
    </div>
    <div style="display:flex;gap:7px;flex-wrap:wrap">
      <button class="btn by" onclick="showPlans()"><i class="ti ti-crown"></i>Passer Premium</button>
      <button class="btn bg" onclick="showPage('publier')"><i class="ti ti-plus"></i><span>Publier</span></button>
    </div>
  </div>

  <!-- INVITE CODE -->
  <div class="invite-box">
    <h3>🎁 Invitez un ami · Gagnez 1 mois Standard gratuit</h3>
    <p>Partagez votre code d'invitation. Quand quelqu'un s'inscrit avec votre code, vous obtenez 1 mois Standard offert. L'invité reçoit 3 mois Premium gratuits !</p>
    <div class="invite-code" id="my-invite-code" onclick="copyInvite()">— — — —</div>
    <div style="font-size:11px;color:rgba(255,255,255,.35);text-align:center;margin-top:8px">Cliquez pour copier</div>
  </div>

  <div class="dstats">
    <div class="dst"><div class="n" id="dc">0</div><div class="l">Articles</div></div>
    <div class="dst"><div class="n" id="dv">0</div><div class="l">Vues</div></div>
    <div class="dst"><div class="n" id="dct">0</div><div class="l">Contacts</div></div>
    <div class="dst"><div class="n" id="dm">0</div><div class="l">Messages</div></div>
  </div>
  <div class="alist">
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:.9rem">
      <div class="sth" style="font-size:16px">Mes articles</div>
    </div>
    <div id="mal"></div>
  </div>
</div>
</div>

<!-- ══ PLANS / PAIEMENT ══ -->
<div id="page-plans" class="page">
<div style="max-width:780px;margin:0 auto">
  <div class="sth" style="margin-bottom:1.25rem">Choisir un abonnement</div>
  <div class="plans-grid">
    <div class="plan-card">
      <div class="plan-name">Gratuit</div>
      <div class="plan-price">0 <span style="font-size:14px">FCFA</span></div>
      <div class="plan-period">Pour toujours</div>
      <div class="plan-feature"><i class="ti ti-check"></i>3 articles max</div>
      <div class="plan-feature"><i class="ti ti-check"></i>Chat de base</div>
      <div class="plan-feature" style="color:var(--t3)"><i class="ti ti-x" style="color:var(--t3)"></i>Pas de boost</div>
      <button class="btn bl" style="width:100%;justify-content:center;margin-top:.9rem" disabled>Plan actuel</button>
    </div>
    <div class="plan-card">
      <div class="plan-name">Standard</div>
      <div class="plan-price">2 000 <span style="font-size:14px">FCFA</span></div>
      <div class="plan-period">par mois · 1 mois gratuit si invité</div>
      <div class="plan-feature"><i class="ti ti-check"></i>20 articles</div>
      <div class="plan-feature"><i class="ti ti-check"></i>Badge vérifié</div>
      <div class="plan-feature"><i class="ti ti-check"></i>Stats avancées</div>
      <div class="plan-feature" style="color:var(--t3)"><i class="ti ti-x" style="color:var(--t3)"></i>Pas de vedette</div>
      <button class="btn bg" style="width:100%;justify-content:center;margin-top:.9rem" onclick="startPayment('standard',2000)">Choisir</button>
    </div>
    <div class="plan-card featured">
      <div class="badge-top">⭐ POPULAIRE</div>
      <div class="plan-name">Premium</div>
      <div class="plan-price">5 000 <span style="font-size:14px">FCFA</span></div>
      <div class="plan-period">par mois · 3 mois gratuits à l'essai</div>
      <div class="plan-feature"><i class="ti ti-check"></i>Articles illimités</div>
      <div class="plan-feature"><i class="ti ti-check"></i>Article en vedette</div>
      <div class="plan-feature"><i class="ti ti-check"></i>Badge Premium ⭐</div>
      <div class="plan-feature"><i class="ti ti-check"></i>Priorité dans les résultats</div>
      <button class="btn by" style="width:100%;justify-content:center;margin-top:.9rem" onclick="startPayment('premium',5000)">Choisir Premium</button>
    </div>
  </div>

  <!-- PAIEMENT -->
  <div id="pay-section" class="pay-steps">
    <div class="fc">
      <div class="fct"><i class="ti ti-credit-card"></i> Mode de paiement</div>
      <div class="pay-methods">
        <div class="pay-method" onclick="selectPay('flooz')">
          <div class="pm-logo">💚</div>
          <div class="pm-name">Flooz</div>
          <div class="pm-sub">by Moov Togo</div>
        </div>
        <div class="pay-method" onclick="selectPay('tmoney')">
          <div class="pm-logo">💛</div>
          <div class="pm-name">T-Money</div>
          <div class="pm-sub">by Togocel</div>
        </div>
        <div class="pay-method" onclick="selectPay('wave')">
          <div class="pm-logo">🌊</div>
          <div class="pm-name">Wave</div>
          <div class="pm-sub">Wave Mobile</div>
        </div>
      </div>
      <div id="pay-form-area"></div>
    </div>
  </div>
</div>
</div>

<!-- ══ PUBLIER ══ -->
<div id="page-publier" class="page">
<div style="max-width:640px;margin:0 auto">
  <div id="pb-ok" class="okbar"><i class="ti ti-circle-check" style="font-size:18px"></i><span id="pb-msg">Article publié !</span></div>
  <div class="fc">
    <div class="fct"><i class="ti ti-camera"></i><span id="fmt">Publier un article</span></div>
    <div id="photo-sec">
      <div class="ua" onclick="alert('Ajoutez vos photos ici dans la version finale.')">
        <i class="ti ti-photo-plus"></i><span>Ajouter des photos (max 5)</span>
      </div>
    </div>
  </div>
  <div class="fc">
    <div class="fct"><i class="ti ti-package"></i>Informations sur l'article</div>
    <div class="fg"><label>Titre *</label><input type="text" id="p-t" placeholder="Ex: iPhone 13 Pro 256Go"></div>
    <div class="fr">
      <div class="fg"><label>Prix (FCFA) *</label><input type="number" id="p-p" placeholder="150000" min="0"></div>
      <div class="fg"><label>Catégorie *</label>
        <select id="p-c"><option value="">Choisir...</option><option>Électronique</option><option>Vêtements</option><option>Mobilier</option><option>Véhicules</option><option>Maison & Jardin</option><option>Sport & Loisirs</option><option>Autres</option></select>
      </div>
    </div>
    <div class="fr">
      <div class="fg"><label>État</label>
        <select id="p-e"><option>Neuf</option><option>Occasion – Très bon état</option><option>Occasion – Bon état</option><option>Occasion – État correct</option></select>
      </div>
      <div class="fg"><label>Ville *</label><input type="text" id="p-v" placeholder="Lomé, Tokoin"></div>
    </div>
    <div class="fg"><label>Description *</label><textarea id="p-d" placeholder="Décrivez l'article..."></textarea></div>
  </div>

  <!-- GOZEM LIVRAISON -->
  <div class="gozem-box">
    <div class="gozem-head">
      <div class="gozem-logo">🛵</div>
      <div>
        <div class="gozem-title">Livraison Gozem</div>
        <div class="gozem-sub">Faites livrer votre article par Gozem</div>
      </div>
    </div>
    <div class="gozem-options">
      <div class="gozem-opt" onclick="selectGozem(event,'moto')">
        <i class="ti ti-motorbike"></i>
        <div class="go-name">Moto</div>
        <div class="go-sub">Petits colis</div>
        <div class="gozem-price">500–1 500 FCFA</div>
      </div>
      <div class="gozem-opt" onclick="selectGozem(event,'car')">
        <i class="ti ti-car"></i>
        <div class="go-name">Voiture</div>
        <div class="go-sub">Colis moyens</div>
        <div class="gozem-price">2 000–5 000 FCFA</div>
      </div>
      <div class="gozem-opt" onclick="selectGozem(event,'none')">
        <i class="ti ti-x"></i>
        <div class="go-name">Sans livraison</div>
        <div class="go-sub">Remise en main</div>
        <div class="gozem-price">Gratuit</div>
      </div>
    </div>
    <div id="gozem-addr" style="display:none;margin-top:1rem">
      <div class="fg"><label>Adresse de récupération *</label><input type="text" id="gozem-from" placeholder="Votre adresse de départ"></div>
      <div class="fg"><label>Adresse de livraison</label><input type="text" id="gozem-to" placeholder="Saisie par l'acheteur lors de la commande"></div>
    </div>
  </div>

  <div class="fc" id="seller-card">
    <div class="fct"><i class="ti ti-user-circle"></i>Vos coordonnées</div>
    <div id="seller-content"></div>
  </div>
  <input type="hidden" id="edit-id" value="">
  <button class="btn bg" style="width:100%;justify-content:center;padding:13px;font-size:14px;border-radius:var(--rad);font-family:'Space Grotesk',sans-serif;font-weight:700" onclick="submitProduct()">
    <i class="ti ti-send"></i><span id="btn-pub-lbl">Publier gratuitement</span>
  </button>
</div>
</div>

<!-- ══ MESSAGES ══ -->
<div id="page-messages" class="page">
<div style="max-width:920px;margin:0 auto">
  <div class="sth" style="margin-bottom:1rem">Messages</div>
  <div class="chat-layout" id="chat-layout">
    <div class="csidebar">
      <div class="csidebar-h"><i class="ti ti-messages" style="color:var(--y)"></i>Conversations</div>
      <div id="conv-list" style="overflow-y:auto;max-height:470px"></div>
    </div>
    <div id="chat-area">
      <div style="background:var(--card);border:1.5px solid var(--bd);border-radius:var(--rad);height:100%;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:9px;min-height:400px;color:var(--t3)">
        <i class="ti ti-message-2" style="font-size:44px;opacity:.2"></i>
        <span style="font-size:13px">Sélectionnez une conversation</span>
      </div>
    </div>
  </div>
</div>
</div>

<!-- ══ ADMIN ══ -->
<div id="page-admin" class="page">
<div class="admin-wrap">
  <div class="admin-head" style="background:var(--dk)">
    <h2 style="color:#fff"><i class="ti ti-shield-lock" style="color:var(--y)"></i> Panneau Administrateur</h2>
    <span style="font-size:11px;background:var(--r);color:#fff;padding:3px 10px;border-radius:20px;font-weight:700">ACCÈS RESTREINT</span>
  </div>
  <div class="admin-tabs" style="background:var(--dk);padding:6px 10px">
    <button class="admin-tab active" onclick="adminTab('overview')">Vue d'ensemble</button>
    <button class="admin-tab" onclick="adminTab('users')">Utilisateurs</button>
    <button class="admin-tab" onclick="adminTab('products')">Articles</button>
    <button class="admin-tab" onclick="adminTab('transactions')">Transactions</button>
    <button class="admin-tab" onclick="adminTab('disputes')">Litiges</button>
  </div>
  <div class="admin-body">
    <!-- OVERVIEW -->
    <div class="atab-content active" id="at-overview">
      <div class="stat-cards-admin" id="admin-stats"></div>
      <div class="sth" style="font-size:15px;margin-bottom:.75rem">Activité récente</div>
      <div id="admin-activity"></div>
    </div>
    <!-- USERS -->
    <div class="atab-content" id="at-users">
      <div style="margin-bottom:.75rem;display:flex;align-items:center;justify-content:space-between">
        <div class="sth" style="font-size:15px">Tous les utilisateurs</div>
        <input type="text" id="admin-user-search" placeholder="Rechercher..." style="padding:7px 12px;border:1.5px solid var(--bd);border-radius:var(--rs);font-size:13px;font-family:'Space Grotesk',sans-serif;background:var(--bg);width:200px" oninput="renderAdminUsers()">
      </div>
      <div style="overflow-x:auto"><table class="table" id="users-table"></table></div>
    </div>
    <!-- PRODUCTS -->
    <div class="atab-content" id="at-products">
      <div class="sth" style="font-size:15px;margin-bottom:.75rem">Tous les articles</div>
      <div style="overflow-x:auto"><table class="table" id="products-table"></table></div>
    </div>
    <!-- TRANSACTIONS -->
    <div class="atab-content" id="at-transactions">
      <div class="sth" style="font-size:15px;margin-bottom:.75rem">Toutes les transactions</div>
      <div style="overflow-x:auto"><table class="table" id="tx-table"></table></div>
    </div>
    <!-- DISPUTES -->
    <div class="atab-content" id="at-disputes">
      <div class="sth" style="font-size:15px;margin-bottom:.75rem">Litiges & Médiations</div>
      <div id="disputes-list"></div>
    </div>
  </div>
</div>
</div>

</main>

<!-- BOTTOM NAV -->
<nav class="bnav">
<div class="bni">
  <button class="nv active" id="nv-accueil" onclick="showPage('accueil')"><i class="ti ti-home"></i>Accueil</button>
  <button class="nv" id="nv-publier" onclick="reqAuth('publier')"><i class="ti ti-plus-circle"></i>Publier</button>
  <button class="nv" id="nv-dashboard" onclick="reqAuth('dashboard')"><i class="ti ti-layout-dashboard"></i>Espace</button>
  <button class="nv" id="nv-messages" onclick="showPage('messages')">
    <i class="ti ti-message"></i>Messages
    <span class="nv-badge" id="nv-mb">0</span>
  </button>
</div>
</nav>

<!-- PRODUCT DETAIL -->
<div class="ov" id="pov" onclick="if(event.target===this)closePov()">
<div class="modal">
  <button class="mc" onclick="closePov()"><i class="ti ti-x"></i></button>
  <div id="pov-content"></div>
</div>
</div>

<!-- AUTH -->
<div class="ov" id="aov">
<div class="abox">
  <div class="ahead">
    <button onclick="closeAuth()" style="position:absolute;top:11px;right:11px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);border-radius:50%;width:28px;height:28px;display:flex;align-items:center;justify-content:center;cursor:pointer;color:#fff"><i class="ti ti-x" style="font-size:13px"></i></button>
    <div style="display:flex;align-items:center;gap:6px;margin-bottom:3px">
      <div class="flag" style="gap:2px"><div class="fs fs1" style="height:13px;width:4px"></div><div class="fs fs2" style="height:13px;width:4px"></div><div class="fs fs3" style="height:13px;width:4px"></div></div>
      <span style="font-size:11px;color:rgba(255,255,255,.35);font-weight:500">BAS PRIX</span>
    </div>
    <h2 id="auth-title">Connexion</h2>
    <p id="auth-sub">Accédez à votre compte vendeur</p>
  </div>
  <div class="atabs">
    <button class="atab active" id="at-login" onclick="swAuth('login')">Connexion</button>
    <button class="atab" id="at-reg" onclick="swAuth('register')">Inscription</button>
  </div>
  <div id="auth-err" class="errbar"></div>
  <div id="auth-ok" class="okbar"></div>
  <div id="auth-form"></div>
</div>
</div>

<!-- CALL OVERLAY -->
<div class="call-ov" id="call-ov">
  <div class="call-av" id="call-av-txt">KM</div>
  <div class="call-name" id="call-name">—</div>
  <div class="call-status" id="call-status">Appel en cours...</div>
  <div class="call-timer" id="call-timer">00:00</div>
  <div class="call-acts">
    <button class="ca ca-mic" onclick="toggleMic()"><i class="ti ti-microphone" id="mic-icon"></i></button>
    <button class="ca ca-end" onclick="endCall()"><i class="ti ti-phone-off"></i></button>
    <button class="ca ca-spk" onclick="toggleSpk()"><i class="ti ti-volume" id="spk-icon"></i></button>
  </div>
</div>

<!-- TOAST -->
<div class="toast" id="toast"><i class="ti ti-info-circle" style="color:var(--y)"></i><span id="toast-msg"></span></div>

<script>
// ═══════════════════════════════════
// CONSTANTES & ÉTAT
// ═══════════════════════════════════
// ═══════════════════════════════════
// URL DU BACKEND
// ═══════════════════════════════════
const API_URL = 'https://marketbasprix.netlify.app';

const ADMIN_EMAIL='admin@basprix.tg';
const EM={'Électronique':'📱','Vêtements':'👕','Mobilier':'🛋️','Véhicules':'🚗','Maison & Jardin':'🏡','Sport & Loisirs':'⚽','Autres':'📦'};

// ═══════════════════════════════════
// HELPER API — appels vers le backend
// ═══════════════════════════════════
async function api(method, endpoint, body=null, auth=true){
  const headers = { 'Content-Type': 'application/json' };
  if(auth){
    const token = localStorage.getItem('bp_token');
    if(token) headers['Authorization'] = 'Bearer ' + token;
  }
  const url = endpoint.startsWith('http') ? endpoint : API_URL + endpoint;
  try {
    const res = await fetch(url, {
      method,
      headers,
      body: body ? JSON.stringify(body) : null
    });
    const data = await res.json();
    if(!res.ok) throw new Error(data.error || 'Erreur serveur');
    return data;
  } catch(e) {
    throw e;
  }
}

let CU=JSON.parse(localStorage.getItem('bp_u')||'null');
let users=JSON.parse(localStorage.getItem('bp_us')||'[]');
let prods=JSON.parse(localStorage.getItem('bp_pr')||'null');
let convs=JSON.parse(localStorage.getItem('bp_cv')||'[]');
let notifs=JSON.parse(localStorage.getItem('bp_nf')||'[]');
let txs=JSON.parse(localStorage.getItem('bp_tx')||'[]');
let disputes=JSON.parse(localStorage.getItem('bp_dp')||'[]');
let authTarget=null,editingId=null,activeConvId=null;
let callTimer=null,callSec=0,micOn=true,spkOn=true;
let mediaRecorder=null,audioChunks=[],isRecording=false;
let selPayMethod=null,selPayPlan=null,selPayAmt=0,selGozem='none';

if(!prods){
  prods=[
    {id:1,titre:"Samsung Galaxy S22",prix:280000,cat:"Électronique",etat:"Occasion",ville:"Lomé, Adidogomé",desc:"Très bon état, batterie 87%, chargeur original inclus.",nom:"Adjoa Koffi",tel:"+228 91 23 45 67",whatsapp:"+228 91 23 45 67",adresse:"Rue des Cocotiers",userId:null,views:12,gozem:'none'},
    {id:2,titre:"Table basse en bois massif",prix:45000,cat:"Mobilier",etat:"Occasion",ville:"Lomé, Bè",desc:"Table 120x60cm bois acajou, légères rayures cosmétiques.",nom:"Kwame Adzoa",tel:"+228 98 76 54 32",whatsapp:"",adresse:"Bè Klikamé",userId:null,views:5,gozem:'moto'},
    {id:3,titre:"Robe kente traditionnelle",prix:25000,cat:"Vêtements",etat:"Neuf",ville:"Lomé, Tokoin",desc:"Robe kente neuve taille M, tissu qualité supérieure.",nom:"Ama Sodzi",tel:"+228 70 11 22 33",whatsapp:"+228 70 11 22 33",adresse:"Marché Tokoin",userId:null,views:8,gozem:'none'},
    {id:4,titre:"Vélo VTT 26 pouces",prix:95000,cat:"Sport & Loisirs",etat:"Occasion",ville:"Lomé, Agoè",desc:"VTT 21 vitesses Shimano, freins à disque, mécanique parfaite.",nom:"Kossi Dogo",tel:"+228 99 44 55 66",whatsapp:"",adresse:"Agoè Nyivé",userId:null,views:7,gozem:'car'}
  ];sp();
}

// Démo transactions
if(!txs.length){
  txs=[
    {id:'TX001',userId:'demo',plan:'premium',montant:5000,methode:'Flooz',statut:'success',date:'2024-03-15',description:'Abonnement Premium 3 mois offerts'},
    {id:'TX002',userId:'demo',plan:'standard',montant:2000,methode:'T-Money',statut:'success',date:'2024-02-10',description:'Abonnement Standard'},
    {id:'TX003',userId:'demo2',plan:'premium',montant:5000,methode:'Wave',statut:'pending',date:'2024-03-18',description:'Abonnement Premium'}
  ];stx();
}
if(!disputes.length){
  disputes=[
    {id:'DP001',acheteur:'Kofi Mensah',vendeur:'Adjoa Koffi',article:'Samsung Galaxy S22',montant:280000,description:"L'acheteur dit que l'article ne correspond pas à la description. La batterie serait à 60% et non 87%.",statut:'ouvert',date:'2024-03-20',messages:[{from:'Kofi',txt:"L'article ne correspond pas ! Batterie à 60% et non 87% comme annoncé."},{from:'Adjoa',txt:"C'était bien 87% à la vente. Il a peut-être fait des appels intensifs."}]},
    {id:'DP002',acheteur:'Kwame Adzoa',vendeur:'Ama Sodzi',article:'Robe kente',montant:25000,description:"La robe n'est pas taille M mais S.",statut:'résolu',date:'2024-03-10',messages:[{from:'Kwame',txt:'La taille n\'est pas correcte.'},{from:'Ama',txt:'Désolé pour la confusion, je rembourse.'}]}
  ];sdp();
}

let nid=prods.reduce((m,p)=>Math.max(m,p.id),0)+1;

function sp(){localStorage.setItem('bp_pr',JSON.stringify(prods))}
function su(){localStorage.setItem('bp_us',JSON.stringify(users))}
function sc(){localStorage.setItem('bp_cv',JSON.stringify(convs))}
function sn(){localStorage.setItem('bp_nf',JSON.stringify(notifs))}
function stx(){localStorage.setItem('bp_tx',JSON.stringify(txs))}
function sdp(){localStorage.setItem('bp_dp',JSON.stringify(disputes))}
function susr(){localStorage.setItem('bp_u',JSON.stringify(CU))}
function ini(n){return(n||'?').split(' ').map(x=>x[0]).join('').slice(0,2).toUpperCase()}
function isAdmin(){return CU&&CU.email===ADMIN_EMAIL}

function showToast(msg,dur=2500){
  const t=document.getElementById('toast');
  document.getElementById('toast-msg').textContent=msg;
  t.classList.add('show');setTimeout(()=>t.classList.remove('show'),dur);
}

// ═══════════════════════════════════
// HEADER
// ═══════════════════════════════════
function rh(){
  const nav=document.getElementById('hn');
  const unread=notifs.filter(n=>!n.read&&(!CU||n.forUser===CU.id||n.forUser==='all')).length;
  if(CU){
    nav.innerHTML=`
      <div style="position:relative" id="notif-wrap">
        <button class="btn" onclick="toggleNotif()" style="padding:6px 9px;position:relative">
          <i class="ti ti-bell" style="font-size:15px"></i>
          <span class="nbadge ${unread?'show':''}" id="nbadge">${unread}</span>
        </button>
        <div class="npanel" id="npanel"><div class="np-h">Notifications <span style="font-size:11px;color:var(--y);cursor:pointer" onclick="markAllRead()">Tout lire</span></div><div id="nlist"></div></div>
      </div>
      <button class="btn by" onclick="reqAuth('publier')"><i class="ti ti-plus"></i><span>Publier</span></button>
      ${isAdmin()?`<button class="btn br" onclick="showPage('admin')"><i class="ti ti-shield"></i><span>Admin</span></button>`:''}
      <div style="position:relative" id="user-dd">
        <div class="ubadge" onclick="toggleDD()">
          <div class="uav">${ini(CU.name)}</div>
          <span>${CU.name.split(' ')[0]}</span>
          <i class="ti ti-chevron-down" style="font-size:11px"></i>
        </div>
        <div class="ddm" id="ddm">
          <div class="ddi" onclick="showPage('dashboard');closeDD()"><i class="ti ti-layout-dashboard"></i>Mon espace</div>
          <div class="ddi" onclick="showPage('plans');closeDD()"><i class="ti ti-crown"></i>Abonnements</div>
          <div class="ddi" onclick="showPage('messages');closeDD()"><i class="ti ti-message-circle"></i>Messages</div>
          ${isAdmin()?`<div class="ddi" onclick="showPage('admin');closeDD()"><i class="ti ti-shield"></i>Administration</div>`:''}
          <hr class="ddsep">
          <div class="ddi danger" onclick="logout()"><i class="ti ti-logout"></i>Déconnexion</div>
        </div>
      </div>`;
    renderNotifList();
  } else {
    nav.innerHTML=`
      <button class="btn bo" onclick="openAuth('login')"><i class="ti ti-login"></i><span>Connexion</span></button>
      <button class="btn by" onclick="openAuth('register')"><i class="ti ti-user-plus"></i><span>Inscription</span></button>`;
  }
}

function toggleDD(){document.getElementById('ddm')?.classList.toggle('open')}
function closeDD(){document.getElementById('ddm')?.classList.remove('open')}
document.addEventListener('click',e=>{
  if(!document.getElementById('user-dd')?.contains(e.target))closeDD();
  if(!document.getElementById('notif-wrap')?.contains(e.target))document.getElementById('npanel')?.classList.remove('open');
});

function toggleNotif(){document.getElementById('npanel')?.classList.toggle('open');renderNotifList()}
function renderNotifList(){
  const el=document.getElementById('nlist');if(!el)return;
  const mine=notifs.filter(n=>!CU||n.forUser===CU.id||n.forUser==='all');
  if(!mine.length){el.innerHTML='<div class="np-empty">Aucune notification</div>';return}
  el.innerHTML=[...mine].reverse().slice(0,10).map(n=>`
    <div class="np-it ${n.read?'':'unread'}" onclick="markRead('${n.id}')">
      <div class="nt">${n.title}</div><div class="ns">${n.sub}</div>
    </div>`).join('');
}
function addNotif(title,sub,forUser='all'){
  notifs.push({id:'n'+Date.now(),title,sub,forUser,read:false});sn();rh();
}
function markRead(id){const n=notifs.find(x=>x.id===id);if(n){n.read=true;sn();rh()}}
function markAllRead(){notifs.forEach(n=>n.read=true);sn();rh();document.getElementById('npanel')?.classList.remove('open')}

// ═══════════════════════════════════
// AUTH
// ═══════════════════════════════════
function openAuth(mode,target=null){authTarget=target;swAuth(mode);document.getElementById('aov').classList.add('open')}
function closeAuth(){document.getElementById('aov').classList.remove('open')}
function reqAuth(page){if(CU)showPage(page);else openAuth('login',page)}

function swAuth(mode){
  document.getElementById('at-login').classList.toggle('active',mode==='login');
  document.getElementById('at-reg').classList.toggle('active',mode==='register');
  document.getElementById('auth-err').style.display='none';
  document.getElementById('auth-ok').style.display='none';
  if(mode==='login'){
    document.getElementById('auth-title').textContent='Connexion';
    document.getElementById('auth-sub').textContent='Accédez à votre compte';
    document.getElementById('auth-form').innerHTML=`
      <div class="fg"><label>Email *</label><input type="email" id="a-em" placeholder="vous@email.com"></div>
      <div class="fg"><label>Mot de passe *</label><input type="password" id="a-pw" placeholder="••••••••"></div>
      <button class="btn bg" style="width:100%;justify-content:center;padding:11px;font-size:13px;margin-top:4px;font-family:'Space Grotesk',sans-serif;font-weight:700" onclick="doLogin()"><i class="ti ti-login"></i>Se connecter</button>
      <p style="text-align:center;font-size:12px;color:var(--t3);margin-top:10px">Pas de compte ? <a href="#" onclick="swAuth('register')" style="color:var(--g);font-weight:600">S'inscrire</a></p>`;
  } else {
    document.getElementById('auth-title').textContent='Créer un compte';
    document.getElementById('auth-sub').textContent='Rejoignez BAS PRIX gratuitement';
    document.getElementById('auth-form').innerHTML=`
      <div class="fr">
        <div class="fg"><label>Prénom *</label><input type="text" id="a-fn" placeholder="Kofi"></div>
        <div class="fg"><label>Nom *</label><input type="text" id="a-ln" placeholder="Mensah"></div>
      </div>
      <div class="fg"><label>Email *</label><input type="email" id="a-em" placeholder="vous@email.com"></div>
      <div class="fg"><label>Téléphone *</label><input type="tel" id="a-tel" placeholder="+228 90 00 00 00"></div>
      <div class="fg"><label>Ville *</label><input type="text" id="a-vl" placeholder="Lomé"></div>
      <div class="fg"><label>Mot de passe *</label><input type="password" id="a-pw" placeholder="Min. 6 caractères"></div>
      <div class="fg"><label>Code d'invitation (optionnel)</label><input type="text" id="a-inv" placeholder="Ex: BP-A1B2C3" style="text-transform:uppercase"></div>
      <button class="btn bg" style="width:100%;justify-content:center;padding:11px;font-size:13px;margin-top:4px;font-family:'Space Grotesk',sans-serif;font-weight:700" onclick="doRegister()"><i class="ti ti-user-plus"></i>Créer mon compte</button>`;
  }
}
function aerr(m){const e=document.getElementById('auth-err');e.textContent=m;e.style.display='block'}
function aok(m){const e=document.getElementById('auth-ok');e.innerHTML='<i class="ti ti-circle-check"></i> '+m;e.style.display='flex'}

async function doLogin(){
  const em=document.getElementById('a-em').value.trim();
  const pw=document.getElementById('a-pw').value;
  if(!em||!pw){aerr('Remplissez tous les champs');return}
  const btn=document.querySelector('#auth-form button');
  if(btn){btn.disabled=true;btn.textContent='Connexion...';}
  try{
    const data=await api('POST','/api/auth/login',{email:em,password:pw},false);
    localStorage.setItem('bp_token',data.token);
    CU=data.user; susr(); closeAuth(); rh();
    showToast('✅ Bienvenue '+CU.name.split(' ')[0]+' !');
    await loadProducts();
    if(authTarget)showPage(authTarget);
    else showPage(CU.isAdmin?'admin':'dashboard');
  }catch(e){
    aerr(e.message||'Email ou mot de passe incorrect');
    if(btn){btn.disabled=false;btn.innerHTML='<i class="ti ti-login"></i>Se connecter';}
  }
}

async function doRegister(){
  const fn=document.getElementById('a-fn').value.trim();
  const ln=document.getElementById('a-ln').value.trim();
  const em=document.getElementById('a-em').value.trim();
  const tel=document.getElementById('a-tel').value.trim();
  const vl=document.getElementById('a-vl').value.trim();
  const pw=document.getElementById('a-pw').value;
  const inv=document.getElementById('a-inv')?.value.trim().toUpperCase()||'';
  if(!fn||!ln||!em||!tel||!vl||!pw){aerr('Remplissez tous les champs');return}
  if(pw.length<6){aerr('Mot de passe min. 6 caractères');return}
  const btn=document.querySelector('#auth-form button');
  if(btn){btn.disabled=true;btn.textContent='Création...';}
  try{
    const data=await api('POST','/api/auth/register',{firstName:fn,lastName:ln,email:em,password:pw,tel,ville:vl,inviteCode:inv||undefined},false);
    localStorage.setItem('bp_token',data.token);
    CU=data.user; susr(); closeAuth(); rh();
    const msg=data.trialInfo?'🎉 '+data.trialInfo+' Bienvenue !':'🇹🇬 Compte créé ! Bienvenue sur BAS PRIX';
    aok(msg);
    await loadProducts();
    setTimeout(()=>{closeAuth();rh();showPage('dashboard')},1800);
  }catch(e){
    aerr(e.message||'Erreur lors de la création du compte');
    if(btn){btn.disabled=false;btn.innerHTML='<i class="ti ti-user-plus"></i>Créer mon compte';}
  }
}

function logout(){
  CU=null;
  localStorage.removeItem('bp_u');
  localStorage.removeItem('bp_token');
  notifs=[];convs=[];
  rh();showPage('accueil');
  showToast('Déconnecté avec succès');
}

// ═══════════════════════════════════
// PLANS & PAIEMENT
// ═══════════════════════════════════
function showPlans(){showPage('plans')}

function selectPay(method){
  selPayMethod=method;
  document.querySelectorAll('.pay-method').forEach(el=>el.classList.remove('selected'));
  document.querySelectorAll('.pay-method').forEach(el=>{
    if(el.querySelector('.pm-name').textContent.toLowerCase().includes(method.replace('tmoney','t-money')))el.classList.add('selected');
  });
  renderPayForm();
}

function startPayment(plan,amt){
  selPayPlan=plan;selPayAmt=amt;
  document.getElementById('pay-section').classList.add('show');
  document.getElementById('pay-section').scrollIntoView({behavior:'smooth'});
}

function renderPayForm(){
  const area=document.getElementById('pay-form-area');
  if(!selPayMethod){area.innerHTML='';return}
  const labels={flooz:'Flooz (Moov Togo)',tmoney:'T-Money (Togocel)',wave:'Wave'};
  const placeholders={flooz:'Numéro Moov (+228 9X XX XX XX)',tmoney:'Numéro Togocel (+228 7X XX XX XX)',wave:'Numéro Wave (+228 XX XX XX XX)'};
  area.innerHTML=`
    <div style="margin-top:1rem">
      <div class="fg"><label>Numéro ${labels[selPayMethod]} *</label>
        <input type="tel" id="pay-num" placeholder="${placeholders[selPayMethod]}">
      </div>
      <div style="background:var(--bg);border-radius:var(--rs);padding:12px;border:1.5px solid var(--bd);margin-bottom:.9rem">
        <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:5px">
          <span style="color:var(--t2)">Plan sélectionné</span>
          <span style="font-weight:700;text-transform:capitalize">${selPayPlan}</span>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:5px">
          <span style="color:var(--t2)">Montant</span>
          <span style="font-weight:700;color:var(--g)">${selPayAmt.toLocaleString('fr-FR')} FCFA</span>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:13px">
          <span style="color:var(--t2)">Méthode</span>
          <span style="font-weight:700">${labels[selPayMethod]}</span>
        </div>
      </div>
      <button class="btn bg" style="width:100%;justify-content:center;padding:12px;font-size:14px;font-family:'Space Grotesk',sans-serif;font-weight:700" onclick="confirmPayment(event)">
        <i class="ti ti-lock"></i> Payer ${selPayAmt.toLocaleString('fr-FR')} FCFA
      </button>
      <div style="text-align:center;font-size:11px;color:var(--t3);margin-top:8px">🔒 Paiement sécurisé · Vous recevrez un SMS de confirmation</div>
    </div>`;
}

async function confirmPayment(event){
  if(!CU){openAuth('login');return}
  const num=document.getElementById('pay-num')?.value.trim();
  if(!num){showToast('Entrez votre numéro de téléphone');return}
  if(!selPayMethod){showToast('Choisissez un mode de paiement');return}
  const btn = event?.target || document.activeElement;
  if(btn){
    btn.disabled=true;
    btn.innerHTML='<i class="ti ti-loader-2"></i> Traitement en cours...';
  }
  try{
    const data=await api('POST','/api/payment/initiate',{plan:selPayPlan,method:selPayMethod,phone:num});
    // Afficher les instructions + bouton de redirection vers l'opérateur
    const payArea=document.getElementById('pay-form-area');
    if(payArea){
      payArea.innerHTML=`
        <div style="background:var(--gl);border:2px solid var(--g);border-radius:var(--rs);padding:16px;margin-top:1rem">
          <div style="font-size:14px;font-weight:700;color:var(--g);margin-bottom:10px">✅ Paiement initié ! Référence : <code style="background:#fff;padding:2px 8px;border-radius:5px">${data.txId}</code></div>
          <div style="font-size:13px;color:var(--t2);white-space:pre-line;margin-bottom:14px">${data.instructions}</div>
          ${data.ussd?`<div style="background:var(--dk);color:var(--y);font-family:monospace;font-size:15px;font-weight:700;padding:12px;border-radius:var(--rs);text-align:center;margin-bottom:12px;letter-spacing:1px">${data.ussd}</div>`:''}
          <a href="${data.redirectUrl}" target="_blank" style="display:flex;align-items:center;justify-content:center;gap:8px;background:var(--g);color:#fff;padding:13px;border-radius:var(--rs);text-decoration:none;font-weight:700;font-size:14px;margin-bottom:8px">
            <i class="ti ti-external-link"></i> Confirmer le paiement sur ${selPayMethod.toUpperCase()}
          </a>
          <button class="btn bl" style="width:100%;justify-content:center;padding:10px;font-size:13px" onclick="checkPayment('${data.txId}')">
            <i class="ti ti-refresh"></i> J'ai payé — Vérifier mon paiement
          </button>
          <div style="text-align:center;font-size:11px;color:var(--t3);margin-top:8px">🔒 Transaction sécurisée · Expire dans 30 minutes</div>
        </div>`;
    }
    addNotif('💳 Paiement initié',`Transaction ${data.txId} · ${data.montant.toLocaleString()} FCFA via ${selPayMethod.toUpperCase()}`,CU.id);
  }catch(e){
    showToast('❌ '+( e.message||'Erreur paiement'));
    btn.disabled=false;
    btn.innerHTML=`<i class="ti ti-lock"></i> Payer ${selPayAmt.toLocaleString('fr-FR')} FCFA`;
  }
}

async function checkPayment(txId){
  showToast('🔄 Vérification en cours...',2000);
  try{
    const data=await api('POST','/api/payment/verify',{txId});
    if(data.statut==='success'){
      // Recharger le profil utilisateur
      const me=await api('GET','/api/auth/me');
      CU=me; susr(); rh();
      showToast('✅ Paiement confirmé ! Plan '+data.plan+' activé.');
      document.getElementById('pay-section').classList.remove('show');
      selPayMethod=null;
      setTimeout(()=>showPage('dashboard'),1500);
    } else if(data.statut==='pending'){
      showToast('⏳ Paiement en attente — Confirmez sur '+selPayMethod.toUpperCase(),3000);
    } else {
      showToast('❌ Paiement échoué. Réessayez.',3000);
    }
  }catch(e){
    showToast('Erreur vérification : '+e.message);
  }
}

// ═══════════════════════════════════
// GOZEM
// ═══════════════════════════════════
function selectGozem(event,type){
  selGozem=type;
  document.querySelectorAll('.gozem-opt').forEach(el=>el.classList.remove('selected'));
  event.currentTarget.classList.add('selected');
  const addr=document.getElementById('gozem-addr');
  if(type!=='none'){addr.style.display='block';}
  else{addr.style.display='none';}
  showToast(type==='none'?'Pas de livraison sélectionnée':type==='moto'?'🛵 Livraison Gozem Moto sélectionnée':'🚗 Livraison Gozem Voiture sélectionnée');
}

// ═══════════════════════════════════
// PRODUCTS
// ═══════════════════════════════════
function rp(list){
  const g=document.getElementById('pg');
  if(!list.length){g.innerHTML='<div class="empty"><i class="ti ti-inbox"></i><p>Aucun article trouvé</p></div>';return}
  g.innerHTML=list.map(p=>{
    const ek=p.etat.startsWith('Neuf')?'bn':'boc';
    const el=p.etat.startsWith('Neuf')?'Neuf':'Occasion';
    const gz=p.gozem&&p.gozem!=='none'?`<div style="position:absolute;bottom:7px;left:9px;font-size:9px;background:rgba(255,140,0,.85);color:#fff;padding:2px 7px;border-radius:20px;font-weight:700">🛵 Livraison</div>`:'';
    return `<div class="pc" onclick="openProd(${p.id})">
      <div class="pi">${EM[p.cat]||'📦'}<span class="be ${ek}">${el}</span><span class="pcat-b">${p.cat}</span>${gz}</div>
      <div class="pb">
        <div class="pt">${p.titre}</div>
        <div class="pp">${Number(p.prix).toLocaleString('fr-FR')} FCFA</div>
        <div class="pm"><i class="ti ti-map-pin" style="font-size:11px"></i>${p.ville}</div>
      </div></div>`;
  }).join('');
  document.getElementById('s1').textContent=prods.length;
  document.getElementById('s2').textContent=[...new Set(prods.map(p=>p.userId||p.nom))].length;
  document.getElementById('s3').textContent=[...new Set(prods.map(p=>p.ville.split(',')[0]))].length;
}
function fp(){
  const q=document.getElementById('si').value.toLowerCase();
  const c=document.getElementById('cf').value;
  rp(prods.filter(p=>(!q||p.titre.toLowerCase().includes(q)||p.ville.toLowerCase().includes(q))&&(!c||p.cat===c)));
}

function openProd(id){
  const p=prods.find(x=>x.id===id);if(!p)return;
  p.views=(p.views||0)+1;sp();
  const nom=p.nom||(users.find(u=>u.id===p.userId)||{name:'—'}).name;
  const tel=p.tel||(users.find(u=>u.id===p.userId)||{tel:'—'}).tel;
  const adr=p.adresse||(users.find(u=>u.id===p.userId)||{ville:'—'}).ville;
  const ek=p.etat.startsWith('Neuf')?'bn':'boc';
  const wa=p.whatsapp?`<a href="https://wa.me/${p.whatsapp.replace(/\D/g,'')}" style="display:flex;align-items:center;gap:6px;color:#25D366;font-size:12px;font-weight:700;text-decoration:none;margin-top:5px"><i class="ti ti-brand-whatsapp" style="font-size:15px"></i>WhatsApp</a>`:'';
  const gz=p.gozem&&p.gozem!=='none'?`
    <div style="background:linear-gradient(135deg,#1a1a2e,#16213e);border-radius:var(--rs);padding:12px;margin-bottom:1rem;border:1.5px solid rgba(255,140,0,.3)">
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px">
        <span style="font-size:20px">🛵</span>
        <div style="font-weight:700;font-size:13px;color:#fff">Livraison Gozem disponible</div>
      </div>
      <div style="font-size:12px;color:rgba(255,255,255,.6);margin-bottom:8px">Ce vendeur propose la livraison par Gozem ${p.gozem==='moto'?'Moto':'Voiture'}</div>
      <button class="btn" style="background:#ff8c00;border-color:#ff8c00;color:#fff;font-weight:700;font-size:12px;padding:8px 16px" onclick="requestGozem(${p.id})">
        <i class="ti ti-motorbike"></i> Demander livraison Gozem
      </button>
    </div>`:'';
  document.getElementById('pov-content').innerHTML=`
    <div class="mi">${EM[p.cat]||'📦'}</div>
    <div class="mb">
      <div class="tags">
        <span class="be ${ek}" style="position:static;font-size:11px;padding:3px 10px;border-radius:20px">${p.etat}</span>
        <span class="tag yt"><i class="ti ti-tag" style="font-size:10px"></i>${p.cat}</span>
        <span class="tag"><i class="ti ti-map-pin" style="font-size:10px"></i>${p.ville}</span>
        <span class="tag rt"><i class="ti ti-eye" style="font-size:10px"></i>${p.views} vue(s)</span>
      </div>
      <div class="mt">${p.titre}</div>
      <div class="mp">${Number(p.prix).toLocaleString('fr-FR')} FCFA</div>
      <p class="md">${p.desc}</p>
      ${gz}
      <div class="sbox">
        <h4>Informations du vendeur</h4>
        <div style="display:flex;align-items:center;gap:9px;margin-bottom:10px">
          <div class="av">${ini(nom)}</div>
          <div><div style="font-weight:600;font-size:14px">${nom}</div><div style="font-size:11px;color:var(--t3)">Vendeur</div></div>
        </div>
        <div class="cr"><i class="ti ti-phone"></i><strong>${tel}</strong></div>
        <div class="cr"><i class="ti ti-map-pin"></i>${adr}</div>
        ${wa}
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
        <button class="btn bg" style="justify-content:center;padding:10px;font-family:'Space Grotesk',sans-serif;font-weight:600" onclick="startChat(${p.id});closePov()">
          <i class="ti ti-message-circle"></i>Chatter
        </button>
        <button class="btn bl" style="justify-content:center;padding:10px;font-family:'Space Grotesk',sans-serif;font-weight:600" onclick="startCall('${nom}','${ini(nom)}');closePov()">
          <i class="ti ti-phone" style="color:var(--g)"></i>Appeler
        </button>
      </div>
    </div>`;
  document.getElementById('pov').classList.add('open');
}
function closePov(){document.getElementById('pov').classList.remove('open')}

function requestGozem(prodId){
  const p=prods.find(x=>x.id===prodId);
  showToast('🛵 Demande Gozem envoyée au vendeur !');
  startChat(prodId);closePov();
}

// ═══════════════════════════════════
// PUBLIER / MODIFIER
// ═══════════════════════════════════
function renderSellerCard(){
  const c=document.getElementById('seller-content');
  if(CU&&!isAdmin()){
    c.innerHTML=`<div style="display:flex;align-items:center;gap:10px;background:var(--gl);border-radius:var(--rs);padding:11px;border:1.5px solid var(--bd2)">
      <div class="av" style="width:38px;height:38px;font-size:12px">${ini(CU.name)}</div>
      <div><div style="font-weight:600;font-size:13px">${CU.name}</div>
      <div style="font-size:11px;color:var(--t2)">${CU.tel} · ${CU.ville}</div>
      <div style="font-size:11px;color:var(--g);font-weight:500;margin-top:2px">✓ Infos visibles par les acheteurs</div></div></div>`;
  } else {
    c.innerHTML=`
      <div class="fr">
        <div class="fg"><label>Nom *</label><input type="text" id="p-nm" placeholder="Kofi Mensah"></div>
        <div class="fg"><label>Téléphone *</label><input type="tel" id="p-tl" placeholder="+228 90 00 00 00"></div>
      </div>
      <div class="fg"><label>Adresse</label><input type="text" id="p-ad" placeholder="Rue de la Gare, Lomé"></div>
      <div class="fg"><label>WhatsApp (optionnel)</label><input type="tel" id="p-wa" placeholder="+228 90 00 00 00"></div>`;
  }
}

function loadEditForm(id){
  const p=prods.find(x=>x.id===id);if(!p)return;
  editingId=id;
  document.getElementById('fmt').textContent="Modifier l'article";
  document.getElementById('btn-pub-lbl').textContent='Enregistrer';
  document.getElementById('photo-sec').style.display='none';
  document.getElementById('p-t').value=p.titre;
  document.getElementById('p-p').value=p.prix;
  document.getElementById('p-c').value=p.cat;
  document.getElementById('p-e').value=p.etat;
  document.getElementById('p-v').value=p.ville;
  document.getElementById('p-d').value=p.desc;
  showPage('publier');
}
function resetForm(){
  editingId=null;selGozem='none';
  document.getElementById('fmt').textContent='Publier un article';
  document.getElementById('btn-pub-lbl').textContent='Publier gratuitement';
  document.getElementById('photo-sec').style.display='block';
  document.getElementById('gozem-addr').style.display='none';
  ['p-t','p-p','p-v','p-d'].forEach(id=>{const el=document.getElementById(id);if(el)el.value=''});
  const pc=document.getElementById('p-c');if(pc)pc.value='';
  document.querySelectorAll('.gozem-opt').forEach(el=>el.classList.remove('selected'));
}
async function submitProduct(){
  const t=document.getElementById('p-t').value.trim();
  const p=document.getElementById('p-p').value;
  const c=document.getElementById('p-c').value;
  const v=document.getElementById('p-v').value.trim();
  const d=document.getElementById('p-d').value.trim();
  const e=document.getElementById('p-e').value;
  if(!t||!p||!c||!v||!d){alert('Remplissez tous les champs obligatoires (*)');return}
  const btn=document.querySelector('#page-publier .btn.bg');
  if(btn){btn.disabled=true;btn.textContent='Publication...';}
  try{
    if(editingId){
      await api('PUT','/api/products/'+editingId,{titre:t,prix:Number(p),cat:c,etat:e,ville:v,desc:d,gozem:selGozem});
      showToast('✓ Article modifié !');
      addNotif('Article modifié','"'+t+'" a été mis à jour.',CU?.id||'all');
      resetForm(); await loadProducts(); showPage('dashboard');
    } else {
      // Vérifier plan et limite articles
      const myCount=prods.filter(x=>x.userId===CU?.id).length;
      const planLimits={free:3,standard:20,premium:9999,admin:9999};
      const limit=planLimits[CU?.plan||'free']||3;
      if(myCount>=limit){
        showToast('❌ Limite atteinte ('+limit+' articles). Passez au plan supérieur !',4000);
        if(btn){btn.disabled=false;btn.innerHTML='<i class="ti ti-send"></i> Publier gratuitement';}
        return;
      }
      const body={titre:t,prix:Number(p),cat:c,etat:e,ville:v,desc:d,gozem:selGozem};
      if(!CU){
        body.nom=document.getElementById('p-nm')?.value.trim()||'';
        body.tel=document.getElementById('p-tl')?.value.trim()||'';
        body.adresse=document.getElementById('p-ad')?.value.trim()||v;
        body.whatsapp=document.getElementById('p-wa')?.value.trim()||'';
        if(!body.nom||!body.tel){alert('Entrez nom et téléphone');if(btn){btn.disabled=false;}return}
      }
      const prod=await api('POST','/api/products',body);
      prods.unshift(prod); sp();
      const bar=document.getElementById('pb-ok');
      document.getElementById('pb-msg').textContent='Article publié 🇹🇬 !';
      bar.style.display='flex';
      addNotif('Article publié !','"'+t+'" est maintenant en ligne.',CU?.id||'all');
      setTimeout(()=>{bar.style.display='none';showPage(CU?'dashboard':'accueil')},2000);
    }
  }catch(e){
    showToast('❌ '+(e.message||'Erreur publication'));
  } finally {
    if(btn){btn.disabled=false;btn.innerHTML='<i class="ti ti-send"></i> <span id="btn-pub-lbl">Publier gratuitement</span>';}
  }
}

// ═══════════════════════════════════
// DASHBOARD
// ═══════════════════════════════════
function getPlanLabel(plan){
  if(!plan||plan==='free')return{label:'Gratuit',cls:'plan-free'};
  if(plan==='standard')return{label:'Standard ✓',cls:'plan-standard'};
  if(plan==='premium')return{label:'Premium ⭐',cls:'plan-premium'};
  if(plan==='admin')return{label:'Admin 🛡️',cls:'plan-free'};
  return{label:'Gratuit',cls:'plan-free'};
}
function rdash(){
  if(!CU||isAdmin())return;
  document.getElementById('dn').textContent=CU.name.split(' ')[0];
  const pl=getPlanLabel(CU.plan);
  document.getElementById('plan-badge').textContent=pl.label;
  document.getElementById('plan-badge').className='plan-badge '+pl.cls;
  const myCode=CU.inviteCode||'BP-????';
  document.getElementById('my-invite-code').textContent=myCode;
  const my=prods.filter(p=>p.userId===CU.id);
  const myC=convs.filter(c=>c.participants.includes(CU.id));
  document.getElementById('dc').textContent=my.length;
  document.getElementById('dv').textContent=my.reduce((s,p)=>s+(p.views||0),0);
  document.getElementById('dct').textContent=myC.length;
  document.getElementById('dm').textContent=myC.reduce((s,c)=>s+c.messages.length,0);
  const list=document.getElementById('mal');
  if(!my.length){list.innerHTML='<div style="text-align:center;padding:2rem;color:var(--t3)"><i class="ti ti-package-off" style="font-size:34px;display:block;margin-bottom:7px;opacity:.25"></i>Aucun article publié<br><a href="#" onclick="showPage(\'publier\')" style="color:var(--g);font-size:13px;font-weight:600">Publier maintenant</a></div>';return}
  list.innerHTML=my.map(p=>`
    <div class="ar">
      <div class="aemoji">${EM[p.cat]||'📦'}</div>
      <div class="ainfo">
        <div class="atitle">${p.titre}</div>
        <div class="aprice">${Number(p.prix).toLocaleString('fr-FR')} FCFA</div>
        <div class="ameta">${p.ville} · ${p.views||0} vue(s) ${p.gozem&&p.gozem!=='none'?'· 🛵 Gozem':''}</div>
      </div>
      <div class="aacts">
        <button class="bi edit" onclick="loadEditForm(${p.id})" title="Modifier"><i class="ti ti-edit"></i></button>
        <button class="bi del" onclick="delProd(${p.id})" title="Supprimer"><i class="ti ti-trash"></i></button>
      </div>
    </div>`).join('');
}
function delProd(id){
  if(!confirm('Supprimer cet article ?'))return;
  prods=prods.filter(p=>p.id!==id);sp();rdash();showToast('Article supprimé');
}
function copyInvite(){
  const code=CU?.inviteCode||'';
  navigator.clipboard?.writeText(code).then(()=>showToast('Code copié : '+code)).catch(()=>showToast('Code : '+code));
}

// ═══════════════════════════════════
// CHAT
// ═══════════════════════════════════
function startChat(prodId){
  if(!CU){openAuth('login','messages');return}
  const p=prods.find(x=>x.id===prodId);if(!p)return;
  const otherUid=p.userId||'guest_'+prodId;
  let cv=convs.find(c=>c.participants.includes(CU.id)&&c.prodId===prodId);
  if(!cv){
    cv={id:'cv'+Date.now(),participants:[CU.id,otherUid],prodId,prodTitle:p.titre,sellerName:p.nom,sellerTel:p.tel,messages:[],createdAt:Date.now()};
    convs.push(cv);sc();
  }
  showPage('messages');setTimeout(()=>openConv(cv.id),100);
}
function renderConvList(){
  const el=document.getElementById('conv-list');
  const myC=CU?convs.filter(c=>c.participants.includes(CU.id)):[];
  if(!myC.length){el.innerHTML='<div style="padding:1rem;text-align:center;color:var(--t3);font-size:12px">Aucune conversation</div>';return}
  el.innerHTML=myC.map(c=>{
    const last=c.messages[c.messages.length-1];
    const lt=last?(last.type==='text'?last.content:last.type==='voice'?'🎙 Vocal':last.type==='image'?'📷 Photo':'📍 Position'):'Nouvelle conv.';
    const sn=c.sellerName||'Vendeur';
    return `<div class="conv-it ${activeConvId===c.id?'active':''}" onclick="openConv('${c.id}')">
      <div class="cav">${ini(sn)}<span class="conl"></span></div>
      <div style="flex:1;min-width:0">
        <div class="cname">${sn}</div>
        <div class="clast">${c.prodTitle} · ${lt}</div>
      </div>
      <div class="ctime">${last?rt(last.ts):''}</div>
    </div>`;
  }).join('');
}
function rt(ts){
  const d=Date.now()-ts;
  if(d<60000)return 'maintenant';
  if(d<3600000)return Math.floor(d/60000)+'min';
  if(d<86400000)return Math.floor(d/3600000)+'h';
  return new Date(ts).toLocaleDateString('fr-FR',{day:'2-digit',month:'2-digit'});
}
function openConv(id){
  activeConvId=id;
  const cv=convs.find(x=>x.id===id);if(!cv)return;
  renderConvList();
  const sn=cv.sellerName||'Vendeur';
  const area=document.getElementById('chat-area');
  area.innerHTML=`<div class="chat-win">
    <div class="chat-hd">
      <div class="av" style="width:36px;height:36px;font-size:12px">${ini(sn)}</div>
      <div style="flex:1">
        <div class="chat-hd-name">${sn}</div>
        <div class="chat-hd-status">● En ligne · ${cv.prodTitle}</div>
      </div>
      <div class="chat-hd-acts">
        <button class="cbtn cbtn-g" onclick="startCall('${sn}','${ini(sn)}')" title="Appel audio"><i class="ti ti-phone" style="color:var(--y)"></i></button>
        <button class="cbtn cbtn-y" onclick="startCall('${sn}','${ini(sn)}')" title="Appel vidéo"><i class="ti ti-video" style="color:var(--y)"></i></button>
      </div>
    </div>
    <div class="chat-msgs" id="msgs-${id}"></div>
    <div class="chat-inp-area">
      <div class="chat-atts" id="att-panel">
        <div class="att-b" onclick="sendImage('${id}')"><i class="ti ti-photo"></i>Photo</div>
        <div class="att-b" onclick="sendLocation('${id}')"><i class="ti ti-map-pin"></i>Position</div>
        <div class="att-b" id="rec-btn-${id}" onclick="toggleRecord('${id}')">
          <i class="ti ti-microphone" id="rec-icon-${id}"></i><span id="rec-lbl-${id}">Vocal</span>
        </div>
        <div class="recd" id="recd-${id}"><span class="recdot"></span>Enreg...</div>
      </div>
      <div class="chat-row">
        <button class="att-tog" onclick="document.getElementById('att-panel').classList.toggle('open')"><i class="ti ti-paperclip"></i></button>
        <textarea class="chat-in" id="ci-${id}" placeholder="Message..." rows="1" onkeydown="if(event.key==='Enter'&&!event.shiftKey){event.preventDefault();sendMsg('${id}')}"></textarea>
        <button class="send-b" onclick="sendMsg('${id}')"><i class="ti ti-send"></i></button>
      </div>
    </div>
  </div>`;
  renderMsgs(id);
}
function renderMsgs(cvId){
  const cv=convs.find(x=>x.id===cvId);if(!cv)return;
  const el=document.getElementById('msgs-'+cvId);if(!el)return;
  if(!cv.messages.length){el.innerHTML='<div style="text-align:center;color:var(--t3);font-size:12px;padding:1rem">Commencez la conversation 👋</div>';return}
  el.innerHTML=cv.messages.map(m=>{
    const isMe=m.sender===CU?.id;const cls=isMe?'me':'them';
    let inner='';
    if(m.type==='text')inner=`<div>${m.content}</div>`;
    else if(m.type==='image')inner=`<div style="font-size:10px;opacity:.75;margin-bottom:3px;display:flex;align-items:center;gap:3px"><i class="ti ti-photo" style="font-size:11px"></i>Photo</div><div style="max-width:200px;border-radius:10px;overflow:hidden;border:2px solid rgba(255,255,255,.3)"><img src="${m.content}" alt="photo" style="width:100%;display:block"></div>`;
    else if(m.type==='location')inner=`<div class="mloc" onclick="window.open('https://maps.google.com/?q=${m.lat},${m.lng}','_blank')"><i class="ti ti-map-pin"></i><div><div style="font-weight:600">Position partagée</div><div style="font-size:10px;opacity:.7">${m.lat.toFixed(4)}, ${m.lng.toFixed(4)}</div></div></div>`;
    else if(m.type==='voice')inner=`<div class="mvoice">
      <button class="vplay" onclick="playVoice(this,'${m.content}')"><i class="ti ti-player-play"></i></button>
      <div class="vbar"><div class="vfill"></div></div>
      <span class="vdur">${m.dur||'0:05'}</span>
    </div>`;
    return `<div class="mb2 ${cls}">${inner}<div class="mtime">${new Date(m.ts).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})}</div></div>`;
  }).join('');
  el.scrollTop=el.scrollHeight;
}
function sendMsg(cvId){
  const input=document.getElementById('ci-'+cvId);
  const txt=input?.value.trim();if(!txt||!CU)return;
  const cv=convs.find(x=>x.id===cvId);if(!cv)return;
  cv.messages.push({id:'m'+Date.now(),sender:CU.id,type:'text',content:txt,ts:Date.now()});
  input.value='';sc();renderMsgs(cvId);renderConvList();
  const reps=['Bonjour ! L\'article est toujours disponible.','Le prix est négociable.','Je peux vous le montrer ce week-end.','Contactez-moi au numéro indiqué.','Merci pour votre intérêt ! 🙏'];
  setTimeout(()=>{
    cv.messages.push({id:'m'+Date.now(),sender:'other',type:'text',content:reps[Math.floor(Math.random()*reps.length)],ts:Date.now()});
    sc();renderMsgs(cvId);renderConvList();
    addNotif('Nouveau message',cv.sellerName+' vous a répondu',CU.id);
  },1500+Math.random()*1500);
}
function sendImage(cvId){
  if(!CU)return;
  const input=document.createElement('input');input.type='file';input.accept='image/*';
  input.onchange=e=>{
    const file=e.target.files[0];if(!file)return;
    const reader=new FileReader();
    reader.onload=ev=>{
      const cv=convs.find(x=>x.id===cvId);if(!cv)return;
      cv.messages.push({id:'m'+Date.now(),sender:CU.id,type:'image',content:ev.target.result,ts:Date.now()});
      sc();renderMsgs(cvId);renderConvList();
      document.getElementById('att-panel')?.classList.remove('open');
    };reader.readAsDataURL(file);
  };input.click();
}
function sendLocation(cvId){
  if(!CU)return;
  showToast('📍 Récupération...',1200);
  const send=(lat,lng)=>{
    const cv=convs.find(x=>x.id===cvId);if(!cv)return;
    cv.messages.push({id:'m'+Date.now(),sender:CU.id,type:'location',lat,lng,ts:Date.now()});
    sc();renderMsgs(cvId);renderConvList();
    document.getElementById('att-panel')?.classList.remove('open');
    showToast('Position envoyée 📍');
  };
  if(navigator.geolocation)navigator.geolocation.getCurrentPosition(p=>send(p.coords.latitude,p.coords.longitude),()=>send(6.1375,1.2123));
  else send(6.1375,1.2123);
}
function toggleRecord(cvId){isRecording?stopRecord(cvId):startRecord(cvId)}
function startRecord(cvId){
  if(!navigator.mediaDevices){showToast('Micro non disponible');return}
  navigator.mediaDevices.getUserMedia({audio:true}).then(stream=>{
    audioChunks=[];mediaRecorder=new MediaRecorder(stream);
    mediaRecorder.ondataavailable=e=>audioChunks.push(e.data);
    mediaRecorder.onstop=()=>{
      const blob=new Blob(audioChunks,{type:'audio/webm'});
      const url=URL.createObjectURL(blob);
      const cv=convs.find(x=>x.id===cvId);if(!cv)return;
      cv.messages.push({id:'m'+Date.now(),sender:CU.id,type:'voice',content:url,dur:'0:0'+Math.floor(3+Math.random()*7),ts:Date.now()});
      sc();renderMsgs(cvId);renderConvList();
      stream.getTracks().forEach(t=>t.stop());
    };
    mediaRecorder.start();isRecording=true;
    document.getElementById('recd-'+cvId)?.classList.add('show');
    const lbl=document.getElementById('rec-lbl-'+cvId);if(lbl)lbl.textContent='Arrêter';
    const icon=document.getElementById('rec-icon-'+cvId);if(icon)icon.className='ti ti-player-stop';
  }).catch(()=>showToast('Accès micro refusé'));
}
function stopRecord(cvId){
  if(mediaRecorder&&isRecording){mediaRecorder.stop();isRecording=false}
  document.getElementById('recd-'+cvId)?.classList.remove('show');
  const lbl=document.getElementById('rec-lbl-'+cvId);if(lbl)lbl.textContent='Vocal';
  const icon=document.getElementById('rec-icon-'+cvId);if(icon)icon.className='ti ti-microphone';
  document.getElementById('att-panel')?.classList.remove('open');
}
function playVoice(btn,url){
  const a=new Audio(url);a.play();
  const i=btn.querySelector('i');if(i)i.className='ti ti-player-pause';
  a.onended=()=>{if(i)i.className='ti ti-player-play'};
}

// ═══════════════════════════════════
// APPELS
// ═══════════════════════════════════
function startCall(name,avTxt){
  document.getElementById('call-av-txt').textContent=avTxt||ini(name);
  document.getElementById('call-name').textContent=name;
  document.getElementById('call-status').textContent='Appel en cours...';
  document.getElementById('call-timer').textContent='00:00';
  document.getElementById('call-ov').classList.add('open');
  callSec=0;micOn=true;spkOn=true;
  document.getElementById('mic-icon').className='ti ti-microphone';
  document.getElementById('spk-icon').className='ti ti-volume';
  callTimer=setInterval(()=>{
    callSec++;
    const m=String(Math.floor(callSec/60)).padStart(2,'0');
    const s=String(callSec%60).padStart(2,'0');
    document.getElementById('call-timer').textContent=m+':'+s;
    if(callSec===3)document.getElementById('call-status').textContent='Connecté ●';
  },1000);
}
function endCall(){
  clearInterval(callTimer);
  document.getElementById('call-ov').classList.remove('open');
  showToast('Appel terminé · '+document.getElementById('call-timer').textContent);
}
function toggleMic(){micOn=!micOn;document.getElementById('mic-icon').className=micOn?'ti ti-microphone':'ti ti-microphone-off';showToast(micOn?'Micro activé':'Micro coupé')}
function toggleSpk(){spkOn=!spkOn;document.getElementById('spk-icon').className=spkOn?'ti ti-volume':'ti ti-volume-off';showToast(spkOn?'Son activé':'Son coupé')}

// ═══════════════════════════════════
// ADMIN PANEL
// ═══════════════════════════════════
function adminTab(tab){
  document.querySelectorAll('.admin-tab').forEach(t=>t.classList.remove('active'));
  document.querySelectorAll('.atab-content').forEach(t=>t.classList.remove('active'));
  event.target.classList.add('active');
  document.getElementById('at-'+tab)?.classList.add('active');
  if(tab==='users')renderAdminUsers();
  if(tab==='products')renderAdminProducts();
  if(tab==='transactions')renderAdminTx();
  if(tab==='disputes')renderAdminDisputes();
  if(tab==='overview')renderAdminOverview();
}

function renderAdminOverview(){
  const sc=document.getElementById('admin-stats');
  if(sc)sc.innerHTML=`
    <div class="sca"><div class="n">${users.length}</div><div class="l">Utilisateurs</div></div>
    <div class="sca"><div class="n">${prods.length}</div><div class="l">Articles</div></div>
    <div class="sca"><div class="n">${txs.length}</div><div class="l">Transactions</div></div>
    <div class="sca"><div class="n">${disputes.filter(d=>d.statut==='ouvert').length}</div><div class="l">Litiges ouverts</div></div>`;
  const act=document.getElementById('admin-activity');
  if(act){
    const allEvents=[
      ...users.map(u=>({date:u.joinDate||'2024-01-01',desc:`Nouvel utilisateur : ${u.name} (${u.email})`,type:'user'})),
      ...txs.map(t=>({date:t.date,desc:`Transaction ${t.id} · ${t.plan} · ${t.montant.toLocaleString()} FCFA · ${t.methode}`,type:'tx'})),
      ...disputes.map(d=>({date:d.date,desc:`Litige ${d.id} · ${d.acheteur} vs ${d.vendeur}`,type:'dispute'}))
    ].slice(0,10);
    act.innerHTML=allEvents.map(e=>`
      <div style="display:flex;align-items:center;gap:10px;padding:9px 0;border-bottom:1px solid var(--bd)">
        <div class="pill ${e.type==='user'?'pill-g':e.type==='tx'?'pill-b':'pill-r'}">${e.type==='user'?'USER':e.type==='tx'?'TX':'LITIGE'}</div>
        <div style="flex:1;font-size:13px">${e.desc}</div>
        <div style="font-size:11px;color:var(--t3)">${e.date}</div>
      </div>`).join('');
  }
}

function renderAdminUsers(){
  const q=(document.getElementById('admin-user-search')?.value||'').toLowerCase();
  const filtered=users.filter(u=>!q||u.name.toLowerCase().includes(q)||u.email.toLowerCase().includes(q));
  const table=document.getElementById('users-table');
  if(!table)return;
  table.innerHTML=`
    <thead><tr>
      <th>Nom</th><th>Email</th><th>Téléphone</th><th>Ville</th><th>Plan</th><th>Code Invite</th><th>Actions</th>
    </tr></thead>
    <tbody>${filtered.map(u=>{
      const pl=getPlanLabel(u.plan);
      return `<tr>
        <td><div style="display:flex;align-items:center;gap:7px"><div class="av" style="width:28px;height:28px;font-size:10px">${ini(u.name)}</div>${u.name}</div></td>
        <td style="color:var(--t2)">${u.email}</td>
        <td>${u.tel}</td>
        <td>${u.ville}</td>
        <td><span class="pill ${pl.cls==='plan-premium'?'pill-y':pl.cls==='plan-standard'?'pill-g':'pill-r'}">${pl.label}</span></td>
        <td><code style="background:var(--bg);padding:2px 7px;border-radius:5px;font-size:12px">${u.inviteCode||'—'}</code></td>
        <td><button class="bi del" onclick="adminDeleteUser('${u.id}')" title="Supprimer"><i class="ti ti-trash"></i></button></td>
      </tr>`;
    }).join('')}</tbody>`;
}
function adminDeleteUser(uid){
  if(!confirm('Supprimer cet utilisateur ?'))return;
  users=users.filter(u=>u.id!==uid);su();renderAdminUsers();renderAdminOverview();showToast('Utilisateur supprimé');
}

function renderAdminProducts(){
  const table=document.getElementById('products-table');
  if(!table)return;
  table.innerHTML=`
    <thead><tr><th>Article</th><th>Prix</th><th>Catégorie</th><th>Ville</th><th>Vendeur</th><th>Vues</th><th>Livraison</th><th>Actions</th></tr></thead>
    <tbody>${prods.map(p=>{
      const nom=p.nom||(users.find(u=>u.id===p.userId)||{name:'—'}).name;
      return `<tr>
        <td><div style="display:flex;align-items:center;gap:7px">${EM[p.cat]||'📦'} ${p.titre}</div></td>
        <td style="font-weight:700;color:var(--g)">${Number(p.prix).toLocaleString()} FCFA</td>
        <td><span class="pill pill-g">${p.cat}</span></td>
        <td>${p.ville}</td>
        <td>${nom}</td>
        <td>${p.views||0}</td>
        <td>${p.gozem&&p.gozem!=='none'?'🛵 '+p.gozem:'—'}</td>
        <td><button class="bi del" onclick="adminDeleteProd(${p.id})" title="Supprimer"><i class="ti ti-trash"></i></button></td>
      </tr>`;
    }).join('')}</tbody>`;
}
function adminDeleteProd(id){
  if(!confirm('Supprimer cet article ?'))return;
  prods=prods.filter(p=>p.id!==id);sp();renderAdminProducts();showToast('Article supprimé');
}

function renderAdminTx(){
  const table=document.getElementById('tx-table');
  if(!table)return;
  const total=txs.filter(t=>t.statut==='success').reduce((s,t)=>s+t.montant,0);
  table.innerHTML=`
    <thead><tr><th>ID</th><th>Utilisateur</th><th>Plan</th><th>Montant</th><th>Méthode</th><th>Statut</th><th>Date</th></tr></thead>
    <tbody>
      ${txs.map(t=>{
        const u=users.find(x=>x.id===t.userId);
        return `<tr>
          <td><code style="font-size:12px">${t.id}</code></td>
          <td>${u?u.name:t.userId}</td>
          <td><span class="pill pill-b">${t.plan}</span></td>
          <td style="font-weight:700;color:var(--g)">${Number(t.montant).toLocaleString()} FCFA</td>
          <td>${t.methode}</td>
          <td><span class="pill ${t.statut==='success'?'pill-g':'pill-y'}">${t.statut}</span></td>
          <td>${t.date}</td>
        </tr>`;
      }).join('')}
      <tr style="background:var(--gl)">
        <td colspan="3" style="font-weight:700;text-align:right">TOTAL ENCAISSÉ</td>
        <td style="font-weight:900;color:var(--g);font-family:'Fraunces',serif;font-size:16px">${total.toLocaleString()} FCFA</td>
        <td colspan="3"></td>
      </tr>
    </tbody>`;
}

function renderAdminDisputes(){
  const el=document.getElementById('disputes-list');if(!el)return;
  if(!disputes.length){el.innerHTML='<div style="text-align:center;padding:2rem;color:var(--t3)">Aucun litige</div>';return}
  el.innerHTML=disputes.map(d=>`
    <div class="dispute-box" style="${d.statut==='résolu'?'background:var(--gl);border-color:var(--g)':''}">
      <div class="dispute-title">
        <i class="ti ti-alert-triangle"></i>
        ${d.id} · <span class="pill ${d.statut==='résolu'?'pill-g':'pill-r'}">${d.statut}</span>
        <span style="margin-left:auto;font-size:11px;color:var(--t3);font-weight:400">${d.date}</span>
      </div>
      <div class="dispute-body">
        <div style="margin-bottom:6px"><strong>Article :</strong> ${d.article} · <strong>Montant :</strong> ${Number(d.montant).toLocaleString()} FCFA</div>
        <div style="margin-bottom:6px"><strong>Acheteur :</strong> ${d.acheteur} · <strong>Vendeur :</strong> ${d.vendeur}</div>
        <div style="background:#fff;border-radius:var(--rs);padding:10px;margin-bottom:8px;font-size:12px;border:1px solid var(--bd)">${d.description}</div>
        <div style="font-size:12px;font-weight:600;margin-bottom:5px">Messages échangés :</div>
        ${d.messages.map(m=>`<div style="background:${m.from===d.acheteur?'#eff6ff':'#f0fdf4'};border-radius:var(--rs);padding:8px 10px;margin-bottom:4px;font-size:12px">
          <strong>${m.from} :</strong> ${m.txt}
        </div>`).join('')}
        ${d.statut==='ouvert'?`
        <div style="display:flex;gap:7px;margin-top:10px">
          <button class="btn bg" style="font-size:12px;padding:7px 12px" onclick="resolveDispute('${d.id}','acheteur')"><i class="ti ti-user"></i>Donner raison à l'acheteur</button>
          <button class="btn br" style="font-size:12px;padding:7px 12px" onclick="resolveDispute('${d.id}','vendeur')"><i class="ti ti-user"></i>Donner raison au vendeur</button>
        </div>`:'<div style="font-size:12px;color:var(--g);font-weight:600;margin-top:6px">✓ Litige résolu</div>'}
      </div>
    </div>`).join('');
}
function resolveDispute(id,winner){
  const d=disputes.find(x=>x.id===id);
  if(d){
    d.statut='résolu';
    d.messages.push({from:'Admin',txt:`Litige résolu en faveur du ${winner}. Décision finale de l'administrateur BAS PRIX.`});
    sdp();renderAdminDisputes();
    showToast(`Litige ${id} résolu en faveur du ${winner}`);
  }
}

// ═══════════════════════════════════
// NAVIGATION
// ═══════════════════════════════════
function showPage(name){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.nv').forEach(n=>n.classList.remove('active'));
  document.getElementById('page-'+name)?.classList.add('active');
  document.getElementById('nv-'+name)?.classList.add('active');
  window.scrollTo(0,0);
  if(name==='accueil')fp();
  if(name==='dashboard')rdash();
  if(name==='messages'){renderConvList();if(activeConvId)openConv(activeConvId)}
  if(name==='publier')renderSellerCard();
  if(name==='admin'){renderAdminOverview();}
  if(name!=='publier')resetForm();
}

// INIT
// ═══════════════════════════════════
// CHARGEMENT INITIAL DEPUIS L'API
// ═══════════════════════════════════
async function loadProducts(){
  try{
    const data = await api('GET','/api/products?limit=50',null,false);
    if(data.products){
      prods = data.products;
      sp();
    }
  }catch(e){
    console.log('Backend hors ligne, mode local activé');
  }
  fp();
}

async function loadNotifications(){
  if(!CU) return;
  try{
    const data = await api('GET','/api/notifications');
    if(data && Array.isArray(data)){
      notifs = data;
      sn(); rh();
    }
  }catch(e){}
}

async function restoreSession(){
  const token = localStorage.getItem('bp_token');
  if(token){
    try{
      const me = await api('GET','/api/auth/me');
      CU = me; susr(); rh();
      await loadNotifications();
    }catch(e){
      localStorage.removeItem('bp_token');
      CU = null; rh();
    }
  } else { rh(); }
}

// Spinner CSS
const spinStyle = document.createElement('style');
spinStyle.textContent = '@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}';
document.head.appendChild(spinStyle);

// Init
restoreSession().then(()=>loadProducts());

</script>
</body>
</html>
