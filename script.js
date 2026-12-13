
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@500;600;700;800&display=swap');

*{box-sizing:border-box}
body{margin:0;background:#0b0d15;color:#f5f4fc;font-family:'DM Sans',sans-serif}
button,textarea{font:inherit}
button{cursor:pointer}
.app{display:flex;min-height:100vh}
.sidebar{width:250px;background:#10131e;border-right:1px solid #25293a;padding:25px 17px;display:flex;flex-direction:column;flex-shrink:0}
.brand{font:800 25px Manrope;margin:0 0 35px;letter-spacing:-1px}
.brand span{background:linear-gradient(135deg,#c1aaff,#7655ef);padding:6px 10px;border-radius:10px;margin-right:8px}
.new-chat{padding:13px;border:1px solid #514276;border-radius:10px;background:#211b35;color:white;text-align:left;margin-bottom:30px}
.section-label{font-size:10px;letter-spacing:2px;color:#858ba0;margin:0 0 12px}
#tools{display:grid;gap:7px}
.tool{padding:12px;border:0;border-radius:9px;background:transparent;color:#a9aec0;text-align:left}
.tool:hover,.tool.active{background:#28213e;color:#fff}
.sidebar-bottom{margin-top:auto;border-top:1px solid #292d3e;padding-top:20px;display:flex;align-items:center;gap:10px;font-size:12px}
.avatar{background:#483a72;border-radius:50%;width:34px;height:34px;display:grid;place-items:center}
.sidebar-bottom small{display:block;color:#8b91a5;margin-top:4px}
.main{flex:1;min-width:0}
.topbar{height:70px;border-bottom:1px solid #25293a;display:flex;justify-content:space-between;align-items:center;padding:0 35px;font-size:12px;color:#9299ac}
.topbar strong{color:white}
.free{color:#8fe0b2;background:#14271f;padding:8px 12px;border-radius:20px;font-size:10px}
.workspace{width:min(850px,calc(100% - 45px));margin:auto;min-height:calc(100vh - 70px);display:flex;flex-direction:column;padding-top:65px}
.eyebrow{font-size:10px;letter-spacing:2px;color:#ad97ff;font-weight:bold}
h1{font:800 clamp(38px,5vw,55px)/1.15 Manrope;letter-spacing:-2px;margin:22px 0 12px}
h1 span{background:linear-gradient(90deg,#c7b4ff,#8b70f1);background-clip:text;color:transparent}
.welcome>p{color:#9ba1b3;font-size:14px;margin-bottom:35px}
.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.card{position:relative;text-align:left;padding:17px;border:1px solid #292e40;background:#151927;border-radius:12px;color:white;min-height:125px;display:flex;flex-direction:column;gap:9px}
.card:hover{border-color:#9b80ff;transform:translateY(-2px)}
.card b{color:#b6a0ff;font-size:21px}
.card strong{font-size:12px}
.card small{font-size:10px;color:#999fb1}
.composer{margin-top:auto;background:#171b29;border:1px solid #45405f;border-radius:13px;padding:14px}
.composer textarea{width:100%;background:transparent;color:white;border:0;outline:0;resize:vertical;font-size:13px;min-height:48px}
.composer textarea::placeholder{color:#777f94}
.composer-bottom{display:flex;align-items:center;justify-content:space-between;gap:10px}
.composer-bottom small{font-size:9px;color:#858ca0}
.composer-bottom button{background:linear-gradient(120deg,#a58bff,#7051df);color:white;border:0;border-radius:8px;padding:9px 14px}
.footnote{text-align:center;color:#687087;font-size:10px;padding:12px 0 20px}
.messages{display:none;flex:1;padding:20px 0;overflow-y:auto}
.message{padding:16px;margin-bottom:12px;border-radius:10px;background:#171b29;line-height:1.7;font-size:13px;white-space:pre-wrap;overflow-wrap:anywhere}
.message.user{background:#29213e}
.message strong{display:block;color:#b9a5ff;margin-bottom:7px;font-size:11px}
.notice{color:#ffb6c1}
@media(max-width:700px){
.sidebar{width:75px;padding:20px 8px}
.brand{font-size:0;text-align:center}
.brand span{font-size:20px;margin:0}
.new-chat{font-size:0;text-align:center}
.section-label,.sidebar-bottom>div:not(.avatar){display:none}
.tool{font-size:0;text-align:center;padding:13px 3px}
.tool::first-letter{font-size:17px}
.sidebar-bottom{justify-content:center}
.cards{grid-template-columns:repeat(2,1fr)}
.workspace{padding-top:45px}
.topbar{padding:0 15px}
}

