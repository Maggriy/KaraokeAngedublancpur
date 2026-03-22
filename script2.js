const Song = document.getElementById("Player");
const Lyric = document.getElementById("Lyric");

const Lyrics = [
    [50,"Waiting..."],
    [55,"はじまり告げる鐘遠く\nhajimari tsugeru kane tōku"],
    [58,"神秘なる夢\nkanbinaru yume"],
    [61,"刹那に瞬く調べ\nsetsuna ni mabataku shirabe"],
    [63.25,"闇へ落ちゆく\nyami e ochiyuku"],
    [65.5,"月夜のワルツ\ntsukiyo no warutsu"],
    [67,"レーヴェ\nreve"],
    [71,"煌めく羽栖かして\nkirameku hane takushite"],
    [75.5,"罪深き迷う子羊\ntsumibukaki mayō kohitsuji"],
    [77.95,"十字を掲げ行こう\njūji o kakagekō"],
    [80.9,"光差し示す先に\nhikari sashishimesu saki ni"],
    [84.75,"新たな世界諸行の輪舞\narata na sekai shokō no rondo"],
    [86.5,"クール\ncoeur"],
    [89.75,"導く鐘響かせ\nmichibiku kane hibikase"],
    [93,"辿るべき未来に\ntadorubeki mirai ni"],
    [98.5,"この身焦がされようとも\nkono mi kogasareyō to mo"],
    [102,"純白の羽纏い\njunpaku no hane matoi"],
    [104,"光を携え\nhikari o tazusae"],
    [108.75,"迷うあなたの月明かりとなる\nmayō anata no tsukiakari to naru"],
    [112,"差し示すエデンは\nsashishimesu eden wa"],
    [114,"今も尚遠く\nRima mo nao tōku"],
    [122,"虹かかる空見を尽くし紫電繚乱て\nniji kakaru sora mi o tsukushi shiden tsunzaite"],
    [175,"Waiting..."],
    [178,"語るべき未来に\nkatarubeki mirai ni"],
    [183,"その身優雅れようとも\nsono mi ugatareyō to mo"],
    [186.75,"白き羽散らして\nshiroki hane chirashite"],
    [189,"舞い降りたセラフ\nmaiorita serafu"],
    [191,"導きの鐘\nmichibiki no kane"],
    [194,"十字を掲げて\njūji o kakagete"],
    [197,"差し示すエデンは\nsashishimesu eden wa"],
    [200,"今も近づいて\nima mo chikazuite"],
    [207,"虹かかる空見を尽くし紫電繚乱て\nniji kakaru sora mi o tsukushi shiden tsunzaite"],
    [210.75,"純白の羽纏い\njunpaku no hane matoi"],
    [213,"光を携え\nhikari o tazusae"],
    [218,"迷うあなたの月明かりとなる\nmayō anata no tsukiakari to naru"],
    [222.75,"響け永遠のプサルム\nhibīte towa no pusarumu"],
    [225.75,"駆け抜けた空\nkake nuketa sora"],
    [228,"虹かかる麓へ\nniji kakaru fumoto e"],
    [300,"あなたと共に\nanata to tomo ni"]
];

Song.volume = 0.075;

let currentLine = "";

Song.addEventListener("timeupdate",function () {
    const t = Song.currentTime;
    let currentIndex = -1;

    for (let i = 0; i  < Lyrics.length; i++) {
        if (t < Lyrics [i][0]) {
            currentIndex = i;
            break;
        }
    }

    if (currentIndex !== -1) {
        let currentText = Lyrics[currentIndex][1];
        let nextText = Lyrics[currentIndex + 1]
            ? Lyrics[currentIndex + 1][1]
            : "";
        
        let combined = currentText + "\n\n" + nextText;

        if (combined !== currentLine) {
           Lyric.classList.add("Fadeout")

           setTimeout(() => {
            Lyric.textContent = combined;
            Lyric.classList.remove("Fadeout");
           }, 200);
           currentLine = combined;
        }
    }

});