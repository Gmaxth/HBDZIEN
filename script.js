// บังคับให้หน้าเว็บเริ่มที่ด้านบนสุดเสมอเมื่อโหลดหรือรีเฟรช
if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}
window.scrollTo(0, 0);

// ================= 1. ปุ่ม Copy ชื่อ Discord =================
function copyDiscord() {
    const discordText = document.getElementById('discord-id').textContent;
    navigator.clipboard.writeText(discordText);
    const btn = document.getElementById('copy-btn');
    btn.textContent = "COPIED!";
    setTimeout(() => { btn.textContent = "COPY"; }, 1500);
}

// ================= 2. ระบบเขียนและส่ง Wishlist (เชื่อม Google Sheets) =================
const WISHLIST_API_URL = "https://script.google.com/macros/s/AKfycbwlCpUIc2azUDijtddp4cCy2bnPA7zORUP7jbS40WqJY_IdgyQJDHlsEYcJjrqf5J51MQ/exec";

let wishList = [];

async function loadWishlist() {
    const grid = document.getElementById('wishlist-grid');
    grid.innerHTML = '<div style="color: var(--text-muted); font-size: 0.9rem;">กำลังโหลดรายการ...</div>';

    try {
        const res = await fetch(WISHLIST_API_URL);
        wishList = await res.json();
        renderWishlist();
    } catch (err) {
        grid.innerHTML = '<div style="color: var(--text-muted); font-size: 0.95rem;">รีบๆหน่อย</div>';
    }
}

function renderWishlist() {
    const grid = document.getElementById('wishlist-grid');
    grid.innerHTML = '';

    if (wishList.length === 0) {
        grid.innerHTML = '<div style="color: var(--text-muted); font-size: 0.95rem;">รีบๆหน่อย</div>';
        return;
    }

    wishList.forEach((text, index) => {
        const item = document.createElement('div');
        item.className = 'wish-item';
        item.innerHTML = `
            <span class="wish-item-text">${text}</span>
            <button class="del-wish-btn" onclick="deleteWishItem(${index})" title="ลบรายการ">✕</button>
        `;
        grid.appendChild(item);
    });
}

async function addWishItem(event) {
    event.preventDefault();
    const input = document.getElementById('wish-input');
    const submitBtn = event.target.querySelector('button');
    const newWish = input.value.trim();

    if (newWish !== "") {
        wishList.push(newWish);
        input.value = '';
        renderWishlist();

        submitBtn.textContent = "กำลังบันทึก...";
        submitBtn.disabled = true;

        try {
            await fetch(WISHLIST_API_URL, {
                method: "POST",
                mode: "no-cors",
                headers: {
                    "Content-Type": "text/plain;charset=utf-8"
                },
                body: JSON.stringify({ action: "add", wish: newWish })
            });
        } catch (err) {
            console.error("ส่งข้อมูลไม่สำเร็จ:", err);
        } finally {
            submitBtn.textContent = "ส่งรายการ";
            submitBtn.disabled = false;
        }
    }
}

async function deleteWishItem(index) {
    wishList.splice(index, 1);
    renderWishlist();

    try {
        await fetch(WISHLIST_API_URL, {
            method: "POST",
            mode: "no-cors",
            headers: {
                "Content-Type": "text/plain;charset=utf-8"
            },
            body: JSON.stringify({ action: "delete", index: index })
        });
    } catch (err) {
        console.error("ลบข้อมูลไม่สำเร็จ:", err);
    }
}

loadWishlist();

// ================= 3. เครื่องเล่นเพลง YouTube วนลูป + หน้าการ์ดเค้กวันเกิด =================
const playlist = [
    { title: "01. 結婚行進曲", url: "https://www.youtube.com/watch?v=emkNtKEbcGY" },
    { title: "02. Deep Cover", url: "https://www.youtube.com/watch?v=uIjIiKz5SIs" },
    { title: "03. Breath", url: "https://www.youtube.com/watch?v=xFuGoskBYyU" },
    { title: "04. グーフ・ホープ", url: "https://www.youtube.com/watch?v=aao1ezZqiWs" },
    { title: "05. Watson", url: "https://www.youtube.com/watch?v=4_45W6bf7x8" }
];

function extractVideoID(url) {
    const regExp = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
    const match = url.match(regExp);
    return match ? match[1] : "";
}

let currentTrackIndex = 0;
let ytPlayer = null;
let isPlayerReady = false;

const fpTitleDisplay = document.getElementById('fp-track-title');
const playPauseBtn = document.getElementById('play-pause-btn');
const trackItems = document.querySelectorAll('.track-item');

const tag = document.createElement('script');
tag.src = "https://www.youtube.com/iframe_api";
document.head.appendChild(tag);

function onYouTubeIframeAPIReady() {
    ytPlayer = new YT.Player('yt-player', {
        height: '200',
        width: '200',
        videoId: extractVideoID(playlist[0].url),
        playerVars: {
            'autoplay': 1,
            'playsinline': 1,
            'rel': 0,
            'origin': window.location.origin
        },
        events: {
            'onReady': () => {
                isPlayerReady = true;
                ytPlayer.setVolume(50);
            },
            'onStateChange': (event) => {
                if (event.data === YT.PlayerState.PLAYING) {
                    playPauseBtn.textContent = "PAUSE";
                } else if (event.data === YT.PlayerState.PAUSED) {
                    playPauseBtn.textContent = "PLAY";
                } else if (event.data === YT.PlayerState.ENDED) {
                    nextTrack();
                }
            },
            'onError': (event) => {
                console.warn("เพลงนี้ติดลิขสิทธิ์ห้ามฝังเว็บ ข้ามไปเพลงถัดไป... Error:", event.data);
                nextTrack();
            }
        }
    });
}

let candleBlown = false;
function blowCandle() {
    const flame = document.getElementById('candle-flame');
    const hint = document.getElementById('card-hint');
    
    if (!candleBlown) {
        flame.classList.add('out');
        hint.textContent = "เย้! เป่าเทียนแล้ว กำลังเปิดการ์ด...";
        hint.style.color = "#e60026";
        candleBlown = true;

        if (isPlayerReady && ytPlayer) {
            ytPlayer.playVideo();
        }

        setTimeout(() => {
            enterSite();
        }, 800);
    }
}

function enterSite() {
    const overlay = document.getElementById('welcome-screen');
    overlay.classList.add('opened');
    setTimeout(() => {
        overlay.style.display = 'none';
    }, 500);

    if (isPlayerReady && ytPlayer) {
        ytPlayer.playVideo();
    }
}

function playTrack(index) {
    currentTrackIndex = index;
    const track = playlist[index];
    fpTitleDisplay.textContent = track.title;

    trackItems.forEach((item, i) => {
        const statusSpan = item.querySelector('.play-status');
        if (i === index) {
            item.classList.add('playing');
            statusSpan.textContent = "● PLAYING";
        } else {
            item.classList.remove('playing');
            statusSpan.textContent = "CLICK TO PLAY";
        }
    });

    const videoId = extractVideoID(track.url);
    if (isPlayerReady && ytPlayer && videoId) {
        ytPlayer.loadVideoById({
            videoId: videoId,
            startSeconds: 0
        });
        ytPlayer.playVideo();
    }
}

function togglePlayPause() {
    if (!isPlayerReady || !ytPlayer) return;
    const state = ytPlayer.getPlayerState();
    if (state === YT.PlayerState.PLAYING) {
        ytPlayer.pauseVideo();
    } else {
        ytPlayer.playVideo();
    }
}

function nextTrack() {
    let nextIndex = (currentTrackIndex + 1) % playlist.length;
    playTrack(nextIndex);
}

function prevTrack() {
    let prevIndex = (currentTrackIndex - 1 + playlist.length) % playlist.length;
    playTrack(prevIndex);
}

function changeVolume(val) {
    document.getElementById('vol-value').textContent = val + "%";
    if (isPlayerReady && ytPlayer) {
        ytPlayer.setVolume(val);
    }
}

// ================= 4. ลูกเล่นกล่องเนื้อหาค่อยๆ เลื่อนขึ้นมาตอน Scroll =================
(function initScrollReveal() {
    const boxes = document.querySelectorAll("main > .box");

    boxes.forEach((box, index) => {
        if (index > 0) {
            box.classList.add("reveal-box");
        }
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
            } else {
                entry.target.classList.remove("active");
            }
        });
    }, {
        threshold: 0.05
    });

    document.querySelectorAll(".reveal-box").forEach((box) => {
        observer.observe(box);
    });
})();

// ================= 5. ระบบแชทไลฟ์สตรีมฝั่งซ้าย เลื่อนขึ้นอัตโนมัติ =================
(function initLiveChat() {
    const chatContainer = document.getElementById("live-chat-widget");
    if (!chatContainer) return;

    const chatMessages = [
        { name: "Gafiw", avatar: "images/avatar_gafiw.png", role: "owner", icon: "👑", color: "#e60026", text: "ทำให้ขนาดนี้แล้วไหน นมหมีมังกร" },
        { name: "Furina", avatar: "images/avatar_furina.png", role: "member", icon: "💧", color: "#3b9eff", text: "อะแฮ่ม! จงฟังให้ดีนะ! วันนี้ไม่ใช่วันธรรมดา แต่เป็นวันครบรอบการถือกำเนิดของคนสำคัญเชียวล่ะ! ฉันอุตส่าห์สละเวลาอันมีค่ามาเตรียมคำอวยพรสุดพิเศษนี้ให้โดยเฉพาะเลยนะ... เอาเป็นว่า ปีนี้ก็ขอให้มีความสุขให้เต็มที่ อย่ามัวแต่แบกเรื่องเครียดๆ ไว้คนเดียวล่ะ ถ้ามีอะไรก็เรียกใช้ 'ดาราดัง' อย่างฉันได้เสมอ เข้าใจไหม! ...เอ้า รีบอธิษฐานแล้วเป่าเทียนได้แล้ว เดี๋ยวเค้กจะไม่อร่อยเอานะ ซีน!" },
        { name: "Kasane Teto", avatar: "images/avatar_teto.png", role: "owner3", icon: "🥖", color: "#e60026", text: "นี่! มัวทำหน้าเอ๋ออะไรอยู่ วันนี้วันเกิดไม่ใช่รึไง! ...อะ-อะไรเล่า! ฉันไม่ได้ตั้งใจจำสักหน่อย แค่มันเด้งเตือนขึ้นมาเฉยๆ ต่างหาก! เอ้านี่ บาแก็ตเจ้าอร่อยที่ฉันอุตส่าห์ตื่นไปซื้อตั้งแต่เช้า เอาไปกินซะ! กินให้หมดด้วยล่ะ จะได้มีแรงลุยต่อไปในปีนี้... สุขสันต์วันเกิดนะ ซีน!" },
        { name: "บักซีอิ๊ว", avatar: "images/seeiw.png", role: "mod", icon: "🐈‍⬛", color: "#1b181a", text: "เมี๊ยว... (ขออาหารเปียกเพิ่มด้วย)" },
        { name: "DeNiiSEND", avatar: "images/avatar_denii.png", role: "owner2", icon: "👑", color: "#cc00ff", text: "ในวาระอันเป็นมงคลยิ่งแห่งการประสูติ ขอถวายพระพรชัยมงคลแด่พระอนุชา ขอให้ทรงมีพระพลานามัยสมบูรณ์แข็งแรง ทรงพระเกษมสำราญ ปราศจากโรคาพยาธิทั้งปวง ขอให้ทรงประสบแต่สิ่งอันเป็นมงคล มีแต่ความสุขความเจริญ ทรงพระเกียรติยศขจรขจาย และขอให้ทรงมั่งคั่งพรั่งพร้อมด้วยทรัพย์สินเงินทอง มีพระราชทรัพย์เพิ่มพูนไหลมาเทมา ตลอดกาลนานเทอญ” ทรงจุมพิต" },
        { name: "Lucy", avatar: "images/avatar_lucy.png", role: "owner6", icon: "🌙", color: "#9c36b5", text: "คืนนี้ไม่ต้องคิดเรื่องงานหรือเรื่องเครียดๆ แล้ว ขึ้นมาดูดาวด้วยกันเถอะ... ขอให้เป็นปีที่ดีและทำตามความฝันให้สำเร็จนะ สุขสันต์วันเกิด ซีน" },
        { name: "Makera", avatar: "images/avatar_makera.png", role: "owner", icon: "👑", color: "#ff9100", text: "เนื่องในวาระดิถีขึ้นปีใหม่แห่งอายุ ขออำนาจคุณพระศรีรัตนตรัยและสิ่งศักดิ์สิทธิ์ทั้งหลายในสากลโลก โปรดดลบันดาลประทานพรให้แก่ ซีน จงประสบแต่ความสุข ความเจริญ มีสุขภาพพลานามัยสมบูรณ์แข็งแรง ปราศจากโรคาพยาธิและภยันตรายทั้งปวง ขอให้หน้าที่การงานรุ่งเรือง เงินทองไหลมาเทมา มีโชคลาภวาสนา บารมีเพิ่มพูน คิดสิ่งใดขอให้สมปรารถนาทุกประการ ขอให้มีความสุขสวัสดิ์พิพัฒนมงคลตลอดกาลนานเทอญ" },
        { name: "Fenomeno", avatar: "images/avatar_fenomeno.png", role: "owner6", icon: "🎖️", color: "#2d005d", text: "อะแฮ่ม! ว๊าวาววววววววววว ในฐานะตัวแทนของตระกูล ฉันขอใช้โอกาสนี้กล่าวอวยพรวันเกิดอย่างเป็นทางการ... ตลอดปีที่ผ่านมาถือว่าทำได้ยอดเยี่ยมมาก ฉันเตรียมของขวัญที่คิดว่าจะช่วยสนับสนุนเส้นทางของเธอในอนาคตมาให้ด้วย ขอให้รักษาสุขภาพ ก้าวเดินอย่างมั่นคง และประสบความสำเร็จในทุกเป้าหมายที่ตั้งไว้... สุขสันต์วันเกิด ซีน" },
        { name: "Dream Journey", avatar: "images/avatar_dream.png", role: "owner5", icon: "🫖", color: "#535254", text: "ยินดีด้วยนะคะสำหรับวันสำคัญในวันนี้ ฉันเตรียมชาหอมๆ กับขนมที่คัดสรรมาอย่างดีไว้ให้แล้วค่ะ... ในช่วงเวลาพิเศษแบบนี้ ไม่ต้องกังวลเรื่องวุ่นวายรอบตัวเลยนะคะ เพราะฉัน 'จัดการ' เคลียร์ทางให้เรียบร้อยหมดแล้ว ขอให้เป็นปีที่สงบสุขและสมหวังในทุกสิ่งที่ปรารถนา... สุขสันต์วันเกิดนะคะ ซีน" },
        { name: "Nakayama Festa", avatar: "images/avatar_nakayama.png", role: "owner4", icon: "🎲", color: "#b45309", text: "เฮ้! วันนี้วันเกิดนี่นา มาลองเสี่ยงดวงฉลองกันหน่อยไหมล่ะ? ฉันเตรียมของขวัญสุดพิเศษไว้ให้ลุ้นแล้ว รับรองว่าคุ้มค่าแน่นอน! ชีวิตก็เหมือนการเดิมพันนั่นแหละ บางทีมันอาจจะท้าทายไปบ้าง แต่ขอให้กล้าลุยต่อไปอย่าถอยล่ะ ฉันจะคอยดูความสำเร็จของนาย/เธออยู่ตรงนี้เอง... สุขสันต์วันเกิดนะ ซีน" },
        { name: "Stay Gold", avatar: "images/avatar_staygold.png", role: "owner1", icon: "🧳", color: "#d97706", text: "เฮ้ วันนี้วันเกิดนี่นา... ออกมาฉลองกันหน่อยไหม?" },
        { name: "Gold Ship", avatar: "images/avatar_goldship.png", role: "owner1", icon: "🚢", color: "#dc2626", text: "วู้ววว! ฉันเตรียมเค้กสูตรพิเศษ มาให้แล้ว เตรียมตัวรับความมันส์ได้เลย" },
        { name: "Orfevre", avatar: "images/avatar_orfevre.png", role: "owner", icon: "👑", color: "#b91c1c", text: "หึ จงรับคำอวยพรจากข้าไปซะ ขอให้ปีนี้เจ้าก้าวไปสู่จุดสูงสุดอย่างไร้พ่าย... สุขสันต์วันเกิด ซีน" },
        { name: "Gafiw", avatar: "images/avatar_gafiw.png", role: "milestone", color: "#099268", title: "ซีน // AO10", subtitle: "Level 21 Unlocked! 🎂✨" }
    ];

    let msgIndex = 0;

    function pushChatMessage() {
        const data = chatMessages[msgIndex];
        const row = document.createElement("div");
        row.className = "chat-row";

        const firstLetter = data.name.charAt(0).toUpperCase();
        const avatarHTML = data.avatar
            ? `<img src="${data.avatar}" alt="${data.name}" onerror="this.parentElement.textContent='${firstLetter}'">`
            : firstLetter;

        if (data.role === "milestone") {
            row.innerHTML = `
                <div class="chat-avatar" style="background: ${data.color};">${avatarHTML}</div>
                <div class="chat-content">
                    <div class="chat-milestone">
                        <div class="chat-milestone-name">${data.title}</div>
                        <div>${data.subtitle}</div>
                    </div>
                </div>
            `;
        } else {
            row.innerHTML = `
                <div class="chat-avatar" style="background: ${data.color};">${avatarHTML}</div>
                <div class="chat-content">
                    <div class="chat-badge badge-${data.role}">
                        <span>${data.name}</span>
                        <span>${data.icon}</span>
                    </div>
                    <div class="chat-bubble">${data.text}</div>
                </div>
            `;
        }

        chatContainer.appendChild(row);

        while (chatContainer.children.length > 4) {
            chatContainer.removeChild(chatContainer.firstChild);
        }

        msgIndex = (msgIndex + 1) % chatMessages.length;
    }

    pushChatMessage();
    setInterval(pushChatMessage, 20000);
})();

// ================= 6. รูปความทรงจำลอยไปลอยมา & จับลากเล่นได้ (Interactive Polaroid) =================
(function initFloatingMemories() {
    const container = document.getElementById("floating-memories");
    if (!container) return;

    const memoryPhotos = [
        { src: "images/mem1.png", caption: "OVERWATCH 2 // SQUAD", width: "340px", height: "195px" },
        { src: "images/mem2.png", caption: "VRCHAT NIGHT", width: "220px", height: "180px" },
        { src: "images/mem3.png", caption: "AO10 // ZIEN", width: "220px", height: "180px" },
        { src: "images/mem4.png", caption: "บุกบ้านใครสักคน", width: "220px", height: "180px" },
        { src: "images/mem5.png", caption: "ที่เรียกว่าความสุข", width: "220px", height: "180px" }
    ];

    const positions = [
        { top: "14%", right: "2.5%", rotStart: "6deg",  rotEnd: "-5deg", dur: "18s" },
        { top: "15%", left: "3%",    rotStart: "-7deg", rotEnd: "5deg",  dur: "16s" },
        { top: "48%", right: "3%",   rotStart: "-5deg", rotEnd: "7deg",  dur: "21s" },
        { top: "72%", right: "3.5%", rotStart: "5deg",  rotEnd: "-6deg", dur: "19s" },
        { top: "12%", left: "16%",   rotStart: "4deg",  rotEnd: "-7deg", dur: "22s" }
    ];

    let topZIndex = 30;

    memoryPhotos.forEach((photo, index) => {
        const pos = positions[index % positions.length];
        const card = document.createElement("div");
        card.className = "memory-polaroid";

        if (pos.top) card.style.top = pos.top;
        if (pos.left) card.style.left = pos.left;
        if (pos.right) card.style.right = pos.right;

        card.style.setProperty("--width", photo.width || "220px");
        card.style.setProperty("--height", photo.height || "180px");
        card.style.setProperty("--rot-start", pos.rotStart);
        card.style.setProperty("--rot-end", pos.rotEnd);
        card.style.setProperty("--duration", pos.dur);
        card.style.setProperty("--delay", `-${index * 3}s`);

        card.innerHTML = `
            <img src="${photo.src}" alt="${photo.caption}" onerror="this.parentElement.style.display='none'">
            <div class="memory-caption">${photo.caption}</div>
        `;

        let isDragging = false;
        let offsetX = 0;
        let offsetY = 0;

        card.addEventListener("pointerdown", (e) => {
            isDragging = true;
            topZIndex++;
            card.style.zIndex = topZIndex;

            const rect = card.getBoundingClientRect();
            card.style.right = "auto";
            card.style.left = rect.left + "px";
            card.style.top = rect.top + "px";

            offsetX = e.clientX - rect.left;
            offsetY = e.clientY - rect.top;

            card.classList.add("dragging");
            card.setPointerCapture(e.pointerId);
        });

        card.addEventListener("pointermove", (e) => {
            if (!isDragging) return;
            const newX = e.clientX - offsetX;
            const newY = e.clientY - offsetY;
            card.style.left = newX + "px";
            card.style.top = newY + "px";
        });

        const stopDrag = (e) => {
            if (!isDragging) return;
            isDragging = false;
            card.classList.remove("dragging");
            if (card.hasPointerCapture(e.pointerId)) {
                card.releasePointerCapture(e.pointerId);
            }
        };

        card.addEventListener("pointerup", stopDrag);
        card.addEventListener("pointercancel", stopDrag);

        container.appendChild(card);
    });
})();

// ================= 7. กล่องข้อความลอยซ้อนกันได้ (กดค้างหยุด/ลากได้ — ปล่อยแล้ววิ่งไปต่อ) =================
(function initDanmaku() {
    const zone = document.getElementById("danmaku-top");
    if (!zone) return;

    const shortMessages = [
        "🎂 HBD นะซีน!",
        "👑 LEVEL 21 UNLOCKED",
        "✨ ขอให้เป็นปีที่ดี",
        "🐈‍⬛ บักซีอิ๊วหิวข้าวแล้ว",
        "🎮 เล่นเกมตึงมือสัสๆ",
        "🥖 บาแก็ตจาก Teto!",
        "💧 Furina มาอวยพรแล้ว",
        "🌙 คืนนี้ไปดูดาวกัน",
        "🎲 ดวงดีทั้งปีนะเพื่อน",
        "☕ ชาอุ่นๆ จาก Dream Journey",
        "🚢 Gold Ship ถือเค้กมาแล้ว!",
        "👑 ไร้พ่ายไปเลยปีนี้",
        "💸 เงินไหลมาเทมา",
        "🍀 กาชาไม่หลุดเรท!",
        "💪 สุขภาพแข็งแรงไม่ปวดหลัง",
        "🥳 ฉลองให้เต็มที่!",
        "🥽 เจอกันใน VRChat",
        "🇪🇸 เชียร์เรื่อง NEPO อยู่นะ",
        "🔥 ปีนี้โคตรเดือดแน่นอน",
        "🎁 มีของขวัญรออยู่หน้าถัดไป",
        "🧋 เลี้ยงนมหมีมังกรด้วย",
        "⭐ สมหวังทุกเรื่องที่ตั้งใจ",
        "🎧 เพลงเพราะทุกแทร็ก",
        "🚀 พุ่งไปข้างหน้าเลย AO10",
        "😸 ไอ้ดำรายงานตัว",
        "🍰 เป่าเทียนหรือยัง?",
        "💎 เพชรเต็มไอดี",
        "🌈 ยิ้มเยอะๆ นะปีนี้",
        "🏆 แบกเพื่อนด้วยล่ะ",
        "❤️ อยู่ปั่นกันไปนานๆ",
        "🎉 โตขึ้นอีกปีแล้วนะ!",
        "🎖️ Fenomeno มารายงานตัว",
        "🧳 Stay Gold ชวนออกเดินทาง",
        "🐾 เมี๊ยว! (ขอขนมแมวเลีย)",
        "🎯 ยิงแม่นทุกนัดไม่พลาดเป้า",
        "💤 นอนพักผ่อนเยอะๆ นะ",
        "⚡ พลังงานบวกเต็มร้อย",
        "🍀 โชคดีวิ่งเข้าหาทุกวัน",
        "🎈 ปาร์ตี้เริ่มขึ้นแล้ว!",
        "🛸 ข้ามมิติไปฉลองกัน",
        "👑 ราชาแห่งเซิร์ฟเวอร์",
        "🌟 เปล่งประกายให้สุดไปเลย",
        "🍕 กินของอร่อยให้พุงกาง",
        "🎲 ทอยเต๋าออกแต้มสูงสุด!",
        "🛡️ แคล้วคลาดปลอดภัยตลอดปี",
        "🎸 เปิดเพลงดังๆ แล้วโยกตาม",
        "📸 เก็บความทรงจำดีๆ ไว้เพียบ",
        "💬 ทักแชทมาปั่นได้ตลอด",
        "🔮 อนาคตสดใสรออยู่",
        "🏅 ผ่านทุกอุปสรรคแบบชิลๆ",
        "🥤 ชนแก้วฉลองวันเกิด!",
        "👾 บอสตัวไหนก็เอาไม่อยู่",
        "🌸 พบเจอแต่คนใจดี",
        "🔥 ไฟแรงไม่มีตก",
        "🎹 ท่วงทำนองแห่งความสุข",
        "🐾 รอยเท้าไอ้ดำเต็มบ้าน",
        "💌 อ่านแชทฝั่งซ้ายด้วยนะ",
        "🎁 อย่าลืมกดปุ่มล่างสุด!",
        "✨ 21 ปีแห่งความปัง",
        "🎊 สุขสันต์วันเกิดอีกครั้ง!"
    ];

    let msgIdx = 0;
    let topZ = 65;

    function spawnBubble(text, isCrimson) {
        const bubble = document.createElement("div");
        bubble.className = "danmaku-box" + (isCrimson ? " crimson-style" : "");
        bubble.textContent = text;

        const randomTop = Math.floor(Math.random() * 245);
        bubble.style.top = randomTop + "px";

        const duration = (Math.random() * 6 + 9).toFixed(1);
        bubble.style.setProperty("--fly-duration", duration + "s");

        let isGrabbed = false;
        let offsetX = 0;
        let offsetY = 0;

        // กดค้าง = หยุดลอยและลากได้
        bubble.addEventListener("pointerdown", (e) => {
            e.stopPropagation();
            isGrabbed = true;
            topZ++;
            bubble.style.zIndex = topZ;

            const zoneRect = zone.getBoundingClientRect();
            const rect = bubble.getBoundingClientRect();

            const currentLeft = rect.left - zoneRect.left;
            const currentTop = rect.top - zoneRect.top;

            bubble.classList.remove("resumed");
            bubble.classList.add("grabbed");
            bubble.style.left = currentLeft + "px";
            bubble.style.top = currentTop + "px";

            offsetX = e.clientX - rect.left;
            offsetY = e.clientY - rect.top;

            bubble.setPointerCapture(e.pointerId);
        });

        bubble.addEventListener("pointermove", (e) => {
            if (!isGrabbed) return;
            const zoneRect = zone.getBoundingClientRect();
            const newLeft = e.clientX - zoneRect.left - offsetX;
            const newTop = e.clientY - zoneRect.top - offsetY;
            bubble.style.left = newLeft + "px";
            bubble.style.top = newTop + "px";
        });

        // ปล่อยเมาส์/นิ้ว = วิ่งไปต่อจากจุดที่ปล่อยจนพ้นจอด้านซ้าย
        const releaseGrab = (e) => {
            if (!isGrabbed) return;
            isGrabbed = false;
            bubble.classList.remove("grabbed");

            if (bubble.hasPointerCapture(e.pointerId)) {
                bubble.releasePointerCapture(e.pointerId);
            }

            const rect = bubble.getBoundingClientRect();
            // ระยะทางที่เหลือจากตำแหน่งปัจจุบันจนพ้นขอบซ้ายจอ
            const remainingDist = rect.right + 80;
            // คำนวณเวลาที่เหลือตามความเร็วสม่ำเสมอ (~130px ต่อวินาที)
            const resumeTime = Math.max(1.5, (remainingDist / 130)).toFixed(1);

            bubble.style.setProperty("--resume-distance", `-${remainingDist}px`);
            bubble.style.setProperty("--resume-duration", `${resumeTime}s`);

            void bubble.offsetWidth; // รีเซ็ต Animation
            bubble.classList.add("resumed");
        };

        bubble.addEventListener("pointerup", releaseGrab);
        bubble.addEventListener("pointercancel", releaseGrab);

        // ลบทิ้งอัตโนมัติเมื่อวิ่งพ้นจอด้านซ้าย
        bubble.addEventListener("animationend", () => {
            if (!isGrabbed) {
                bubble.remove();
            }
        });

        zone.appendChild(bubble);
    }

    for (let i = 0; i < 3; i++) {
        setTimeout(() => {
            spawnBubble(shortMessages[msgIdx % shortMessages.length], msgIdx % 2 === 1);
            msgIdx++;
        }, i * 500);
    }

    setInterval(() => {
        const text = shortMessages[msgIdx % shortMessages.length];
        spawnBubble(text, msgIdx % 2 === 1);
        msgIdx++;
    }, 1400);
})();
