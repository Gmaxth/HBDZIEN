// ================= 1. ปุ่ม Copy ชื่อ Discord =================
function copyDiscord() {
    const discordText = document.getElementById('discord-id').textContent;
    navigator.clipboard.writeText(discordText);
    const btn = document.getElementById('copy-btn');
    btn.textContent = "COPIED!";
    setTimeout(() => { btn.textContent = "COPY"; }, 1500);
}

// ================= 2. ระบบเขียนและส่ง Wishlist (เชื่อม Google Sheets) =================
const WISHLIST_API_URL = "https://script.google.com/macros/s/AKfycbzAW6_1DG8cNkUMJFL2Ph3cpG4DSaHt4n6XGCeEUBLKwd4k_AohFXOJVdORJpHZ7jPA/exec";

let wishList = [];

// ดึงรายการที่ซีนเขียนไว้จาก Google Sheets มาแสดง
async function loadWishlist() {
    const grid = document.getElementById('wishlist-grid');
    grid.innerHTML = '<div style="color: var(--text-muted); font-size: 0.9rem;">กำลังโหลดรายการ...</div>';

    try {
        const res = await fetch(WISHLIST_API_URL);
        wishList = await res.json();
        renderWishlist();
    } catch (err) {
        grid.innerHTML = '<div style="color: var(--text-muted); font-size: 0.95rem;">ยังไม่มีรายการ... พิมพ์สิ่งที่อยากได้ด้านบนได้เลย!</div>';
    }
}

function renderWishlist() {
    const grid = document.getElementById('wishlist-grid');
    grid.innerHTML = '';

    if (wishList.length === 0) {
        grid.innerHTML = '<div style="color: var(--text-muted); font-size: 0.95rem;">ยังไม่มีรายการ... พิมพ์สิ่งที่อยากได้ด้านบนได้เลย!</div>';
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
            body: JSON.stringify({ action: "delete", index: index })
        });
    } catch (err) {
        console.error("ลบข้อมูลไม่สำเร็จ:", err);
    }
}

// โหลดข้อมูลเมื่อเปิดเว็บ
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

// ลูกเล่นเป่าเทียนบนหน้าการ์ด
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

// กดปุ่มเปิดการ์ดเข้าสู่หน้าเว็บหลัก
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
