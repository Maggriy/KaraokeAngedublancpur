let Song = document.getElementById("Player");
let Lyric = document.getElementById("Lyric");

Song.volume = 0.075;

setInterval(function() {
    console.log(Song.currentTime)
if (Song.currentTime < 50) {
        Lyric.textContent = `Waiting...`;}

else if (Song.currentTime < 55) {
        Lyric.textContent = `はじまり告げる鐘遠く
hajimari tsugeru kane tōku`;}

else if (Song.currentTime < 58) {
        Lyric.textContent = `神秘なる夢
kanbinaru yume`;}

else if (Song.currentTime < 61) {
        Lyric.textContent = `刹那に瞬く調べ
setsuna ni mabataku shirabe`;}

else if (Song.currentTime < 63.25) {
        Lyric.textContent = `闇へ落ちゆく
yami e ochiyuku`;}

else if (Song.currentTime < 65.5) {
        Lyric.textContent = `月夜のワルツ
tsukiyo no warutsu`;}

else if (Song.currentTime < 67) {
        Lyric.textContent = `レーヴェ
reve`;}

else if (Song.currentTime < 71) {
        Lyric.textContent = `煌めく羽栖かして
kirameku hane takushite`;}

else if (Song.currentTime < 75.5) {
        Lyric.textContent = `罪深き迷う子羊
tsumibukaki mayō kohitsuji`;}

else if (Song.currentTime < 77.95) {
        Lyric.textContent = `十字を掲げ行こう
jūji o kakagekō`;}

else if (Song.currentTime < 80.9) {
        Lyric.textContent = `光差し示す先に
hikari sashishimesu saki ni`;}

else if (Song.currentTime < 84.75) {
        Lyric.textContent = `新たな世界諸行の輪舞
arata na sekai shokō no rondo`;}

else if (Song.currentTime < 86.5) {
        Lyric.textContent = `クール
coeur`;}

else if (Song.currentTime < 89.75) {
        Lyric.textContent = `導く鐘響かせ
michibiku kane hibikase`;}

else if (Song.currentTime < 93) {
        Lyric.textContent = `辿るべき未来に
tadorubeki mirai ni`;}

else if (Song.currentTime < 98.5) {
        Lyric.textContent = `この身焦がされようとも
kono mi kogasareyō to mo`;}

else if (Song.currentTime < 102) {
        Lyric.textContent = `純白の羽纏い
junpaku no hane matoi`;}

else if (Song.currentTime < 104) {
        Lyric.textContent = `光を携え
hikari o tazusae`;}

else if (Song.currentTime < 108.75) {
        Lyric.textContent = `迷うあなたの月明かりとなる
mayō anata no tsukiakari to naru`;}

else if (Song.currentTime < 112) {
        Lyric.textContent = `差し示すエデンは
sashishimesu eden wa`;}

else if (Song.currentTime < 114) {
        Lyric.textContent = `今も尚遠く
Rima mo nao tōku`;}
else if (Song.currentTime < 122) {
        Lyric.textContent = `虹かかる空見を尽くし紫電繚乱て
niji kakaru sora mi o tsukushi shiden tsunzaite`;}

else if (Song.currentTime < 175) {
        Lyric.textContent = `Waiting...`;}

else if (Song.currentTime < 178) {
        Lyric.textContent = `語るべき未来に
katarubeki mirai ni`;}

else if (Song.currentTime < 183) {
        Lyric.textContent = `その身優雅れようとも
sono mi ugatareyō to mo`;}

else if (Song.currentTime < 186.75) {
        Lyric.textContent = `白き羽散らして
shiroki hane chirashite`;}

else if (Song.currentTime < 189) {
        Lyric.textContent = `舞い降りたセラフ
maiorita serafu`;}

else if (Song.currentTime < 191) {
        Lyric.textContent = `導きの鐘
michibiki no kane`;}

else if (Song.currentTime < 194) {
        Lyric.textContent = `十字を掲げて
jūji o kakagete`;}

else if (Song.currentTime < 197) {
        Lyric.textContent = `差し示すエデンは
sashishimesu eden wa`;}

else if (Song.currentTime < 200) {
        Lyric.textContent = `今も近づいて
ima mo chikazuite`;}

else if (Song.currentTime < 207) {
        Lyric.textContent = `虹かかる空見を尽くし紫電繚乱て
niji kakaru sora mi o tsukushi shiden tsunzaite`;}

else if (Song.currentTime < 210.75) {
        Lyric.textContent = `純白の羽纏い
junpaku no hane matoi`;}

else if (Song.currentTime < 213) {
        Lyric.textContent = `光を携え
hikari o tazusae`;}

else if (Song.currentTime < 218) {
        Lyric.textContent = `迷うあなたの月明かりとなる
mayō anata no tsukiakari to naru`;}

else if (Song.currentTime < 222.75) {
        Lyric.textContent = `響け永遠のプサルム
hibīte towa no pusarumu`;}
else if (Song.currentTime < 225.75) {
        Lyric.textContent = `駆け抜けた空
kake nuketa sora`;}
else if (Song.currentTime < 228) {
        Lyric.textContent = `虹かかる麓へ
niji kakaru fumoto e`;}
else if (Song.currentTime < 5000) {
        Lyric.textContent = `あなたと共に
anata to tomo ni`;}

    
}, 200);