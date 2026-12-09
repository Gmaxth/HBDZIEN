<!DOCTYPE html>
<html lang="th">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>FOR ZIEN // SPECIAL GIFT</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@400;600;700&family=Noto+Sans+JP:wght@500;700&family=Sriracha&display=swap" rel="stylesheet">
    <style>
        :root {
            --bg-light: #f8f9fa;
            --crimson: #e60026;
            --crimson-dark: #b3001e;
            --crimson-glow: rgba(230, 0, 38, 0.25);
            --text-main: #18181b;
            --text-muted: #52525b;
        }

        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
            user-select: none;
        }

        body {
            background-color: var(--bg-light);
            color: var(--text-main);
            font-family: 'Chakra Petch', 'Noto Sans JP', sans-serif;
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            overflow: hidden;
            cursor: pointer;
            background-image: 
                radial-gradient(circle at center, rgba(255, 255, 255, 0.85) 0%, rgba(255, 230, 234, 0.92) 90%),
                url('images/bg.jpg'),
                url('images/bg.png');
            background-size: cover;
            background-position: center;
            padding: 1.5rem;
        }

        /* แถบด้านบนเล็กๆ */
        .top-bar {
            position: fixed;
            top: 20px;
            left: 25px;
            right: 25px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            pointer-events: none;
        }

        .top-tag {
            font-size: 0.9rem;
            font-weight: 700;
            letter-spacing: 2px;
            color: var(--crimson);
            border-left: 4px solid var(--crimson);
            padding-left: 10px;
        }

        .step-counter {
            font-size: 0.85rem;
            font-weight: 700;
            color: var(--text-muted);
            background: rgba(255, 255, 255, 0.85);
            padding: 4px 12px;
            border: 1px solid rgba(230, 0, 38, 0.3);
        }

        /* ================= 1. โซนข้อความเล่าเรื่องทีละหน้า (สไตล์ลายมือ + พิมพ์ทีละตัว) ================= */
        .story-stage {
            max-width: 760px;
            width: 100%;
            text-align: center;
            padding: 2rem;
            transition: opacity 0.4s ease, transform 0.4s ease;
        }

        .story-stage.hidden {
            display: none;
        }

        .story-text {
            font-family: 'Sriracha', 'Chakra Petch', sans-serif;
            font-size: clamp(1.7rem, 4vw, 2.6rem);
            font-weight: 400;
            line-height: 1.65;
            color: var(--text-main);
            min-height: 130px;
            display: flex;
            align-items: center;
            justify-content: center;
            text-shadow: 0 2px 10px rgba(255, 255, 255, 0.8);
        }

        /* เคอร์เซอร์กะพริบต่อท้ายตอนกำลังเขียน */
        .story-text::after {
            content: "|";
            color: var(--crimson);
            margin-left: 4px;
            font-family: 'Chakra Petch', sans-serif;
            font-weight: 700;
            animation: blinkCursor 0.7s infinite;
        }

        @keyframes blinkCursor {
            0%, 49% { opacity: 1; }
            50%, 100% { opacity: 0; }
        }

        .click-hint {
            margin-top: 2.5rem;
            font-size: 0.9rem;
            font-weight: 700;
            color: var(--crimson);
            letter-spacing: 2px;
            animation: pulseHint 1.5s infinite ease-in-out;
        }

        @keyframes pulseHint {
            0%, 100% { opacity: 0.45; transform: translateY(0); }
            50% { opacity: 1; transform: translateY(-4px); }
        }

        /* ================= 2. โซนกล่องของขวัญเขย่าได้ ================= */
        .gift-stage {
            display: none;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            text-align: center;
            max-width: 520px;
            width: 100%;
            animation: textFadeIn 0.6s ease forwards;
        }

        @keyframes textFadeIn {
            from {
                opacity: 0;
                transform: translateY(18px);
                filter: blur(6px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
                filter: blur(0);
            }
        }

        .gift-stage.active {
            display: flex;
        }

        .gift-title {
            font-size: 1.4rem;
            font-weight: 700;
            color: var(--crimson);
            letter-spacing: 2px;
            margin-bottom: 2rem;
            text-transform: uppercase;
        }

        .gift-box-wrapper {
            position: relative;
            width: 160px;
            height: 160px;
            cursor: pointer;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: flex-end;
            margin-bottom: 1.5rem;
            transition: transform 0.2s;
        }

        .gift-box-wrapper:hover {
            transform: scale(1.05);
        }

        .gift-box-wrapper.shaking {
            animation: giftShake 0.55s cubic-bezier(.36,.07,.19,.97) both;
        }

        @keyframes giftShake {
            10%, 90% { transform: translate3d(-3px, 0, 0) rotate(-4deg); }
            20%, 80% { transform: translate3d(5px, 0, 0) rotate(6deg); }
            30%, 50%, 70% { transform: translate3d(-8px, 0, 0) rotate(-8deg); }
            40%, 60% { transform: translate3d(8px, 0, 0) rotate(8deg); }
        }

        .gift-bow {
            position: relative;
            width: 70px;
            height: 24px;
            margin-bottom: -4px;
            z-index: 3;
            transition: transform 0.5s ease, opacity 0.4s ease;
        }

        .gift-bow::before,
        .gift-bow::after {
            content: "";
            position: absolute;
            width: 34px;
            height: 24px;
            border: 5px solid var(--crimson);
            border-radius: 50% 50% 0 50%;
            background: #fff;
        }

        .gift-bow::before {
            left: 0;
            transform: rotate(-15deg);
        }

        .gift-bow::after {
            right: 0;
            border-radius: 50% 50% 50% 0;
            transform: rotate(15deg);
        }

        .gift-lid {
            width: 156px;
            height: 32px;
            background: #ffffff;
            border: 2.5px solid var(--crimson);
            position: relative;
            z-index: 2;
            box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08);
            transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.4s ease;
        }

        .gift-lid::after {
            content: "";
            position: absolute;
            top: 0;
            bottom: 0;
            left: 50%;
            transform: translateX(-50%);
            width: 24px;
            background: var(--crimson);
        }

        .gift-body {
            width: 140px;
            height: 105px;
            background: #fff0f3;
            border: 2.5px solid var(--crimson);
            border-top: none;
            position: relative;
            box-shadow: 0 12px 30px rgba(230, 0, 38, 0.18);
        }

        .gift-body::after {
            content: "";
            position: absolute;
            top: 0;
            bottom: 0;
            left: 50%;
            transform: translateX(-50%);
            width: 24px;
            background: var(--crimson);
        }

        .gift-box-wrapper.opened .gift-lid,
        .gift-box-wrapper.opened .gift-bow {
            transform: translateY(-45px) rotate(-12deg);
            opacity: 0;
        }

        .gift-subhint {
            font-size: 0.95rem;
            color: var(--text-muted);
            font-weight: 600;
        }

        .reward-card {
            display: none;
            background: rgba(255, 255, 255, 0.96);
            border: 2px solid var(--crimson);
            border-top: 6px solid var(--crimson);
            padding: 1.8rem 1.5rem;
            width: 100%;
            box-shadow: 0 15px 40px rgba(230, 0, 38, 0.18);
            animation: textFadeIn 0.5s ease forwards;
            cursor: default;
        }

        .reward-card.show {
            display: block;
        }

        .reward-label {
            font-size: 0.8rem;
            font-weight: 700;
            color: var(--crimson);
            letter-spacing: 2px;
            margin-bottom: 0.6rem;
        }

        .reward-text {
            font-size: 1.25rem;
            font-weight: 700;
            color: var(--text-main);
            background: #fff0f3;
            border: 1.5px dashed var(--crimson);
            padding: 1rem;
            margin-bottom: 1.2rem;
            word-break: break-all;
            user-select: text;
        }

        .reward-actions {
            display: flex;
            gap: 0.8rem;
            justify-content: center;
            flex-wrap: wrap;
        }

        .copy-reward-btn {
            background: var(--crimson);
            color: #fff;
            border: none;
            padding: 0.75rem 2rem;
            font-family: inherit;
            font-size: 1rem;
            font-weight: 700;
            cursor: pointer;
            transform: skewX(-10deg);
            transition: background 0.2s, box-shadow 0.2s;
        }

        .copy-reward-btn:hover {
            background: var(--crimson-dark);
            box-shadow: 0 5px 15px var(--crimson-glow);
        }

        .back-home-btn {
            background: #f4f4f5;
            color: var(--text-main);
            text-decoration: none;
            border: 1.5px solid #d4d4d8;
            padding: 0.75rem 1.5rem;
            font-family: inherit;
            font-size: 0.95rem;
            font-weight: 700;
            transform: skewX(-10deg);
            transition: border-color 0.2s, color 0.2s;
        }

        .back-home-btn:hover {
            border-color: var(--crimson);
            color: var(--crimson);
        }

        /* ================= 3. เครื่องเล่นเพลง YouTube มุมขวาล่าง ================= */
        .yt-hidden-wrap {
            position: fixed;
            width: 200px;
            height: 200px;
            left: -9999px;
            top: 0;
            pointer-events: none;
        }

        .floating-player {
            position: fixed;
            bottom: 20px;
            right: 20px;
            z-index: 999;
            background: rgba(255, 255, 255, 0.92);
            backdrop-filter: blur(10px);
            border: 1.5px solid var(--crimson);
            border-left: 5px solid var(--crimson);
            padding: 0.85rem 1.1rem;
            width: 280px;
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
            display: flex;
            flex-direction: column;
            gap: 0.65rem;
            cursor: default;
        }

        .fp-header {
            display: flex;
            align-items: center;
            gap: 8px;
            overflow: hidden;
        }

        .fp-dot {
            color: var(--crimson);
            font-size: 0.8rem;
        }

        .fp-title {
            font-size: 0.95rem;
            font-weight: 700;
            color: var(--text-main);
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        .fp-controls {
            display: flex;
            gap: 0.4rem;
        }

        .fp-btn {
            background: #f4f4f5;
            border: 1px solid #d4d4d8;
            color: var(--text-main);
            padding: 0.35rem 0.7rem;
            font-family: inherit;
            font-weight: 700;
            font-size: 0.8rem;
            cursor: pointer;
            transition: all 0.15s;
        }

        .fp-main-btn {
            flex: 1;
            background: var(--crimson);
            border-color: var(--crimson);
            color: #fff;
        }

        .fp-main-btn:hover {
            background: var(--crimson-dark);
            color: #fff;
        }

        .fp-volume {
            display: flex;
            align-items: center;
            gap: 8px;
        }

        .vol-label {
            font-size: 0.75rem;
            color: var(--crimson);
            font-weight: 700;
        }

        .vol-num {
            font-size: 0.75rem;
            color: var(--text-muted);
            width: 34px;
            text-align: right;
        }

        #volume-slider {
            flex: 1;
            accent-color: var(--crimson);
            cursor: pointer;
            height: 4px;
        }
    </style>
</head>
<body>

    <!-- แถบด้านบน -->
    <div class="top-bar">
        <div class="top-tag">ไม่มีอ่ะ</div>
        <div class="step-counter" id="step-counter">1 / 8</div>
    </div>

    <!-- ส่วนที่ 1: ข้อความเล่าเรื่อง (เขียนขึ้นทีละตัวอักษร + คลิกไปต่อ) -->
    <div class="story-stage" id="story-stage">
        <div class="story-text" id="story-text"></div>
        <div class="click-hint" id="click-hint">[ คลิกตรงไหนก็ได้เพื่อไปต่อ ➔ ]</div>
    </div>

    <!-- ส่วนที่ 2: กล่องของขวัญเขย่า & ข้อความที่ก๊อปได้ -->
    <div class="gift-stage" id="gift-stage">
        <div class="gift-title" id="gift-title">กดที่กล่อง</div>
        
        <div class="gift-box-wrapper" id="gift-box" onclick="handleGiftClick(event)">
            <div class="gift-bow"></div>
            <div class="gift-lid"></div>
            <div class="gift-body"></div>
        </div>

        <div class="gift-subhint" id="gift-subhint">(กดเดากล่อง)</div>

        <!-- การ์ดข้อความลับหลังเปิดกล่อง -->
        <div class="reward-card" id="reward-card" onclick="event.stopPropagation()">
            <div class="reward-label">หาวิธีใช้เอาเองนะไปเจอมา</div>
            <div class="reward-text" id="secret-gift-text">ใส่โค้ดหรือข้อความของขวัญตรงนี้ได้เลย!</div>
            <div class="reward-actions">
                <button type="button" class="copy-reward-btn" id="copy-reward-btn" onclick="copyGiftText()">COPY ข้อความ</button>
                <a href="index.html" class="back-home-btn">← กลับหน้าหลัก</a>
            </div>
        </div>
    </div>

    <!-- เครื่องเล่นเพลง YouTube 2 เพลง -->
    <div class="yt-hidden-wrap">
        <div id="yt-player"></div>
    </div>

    <div class="floating-player" onclick="event.stopPropagation()">
        <div class="fp-header">
            <span class="fp-dot">●</span>
            <span class="fp-title" id="fp-track-title">01. ไม่บอก</span>
        </div>
        <div class="fp-controls">
            <button type="button" class="fp-btn fp-main-btn" id="play-pause-btn" onclick="togglePlayPause()">PLAY</button>
        </div>
        <div class="fp-volume">
            <span class="vol-label">VOL</span>
            <input type="range" id="volume-slider" min="0" max="100" value="50" oninput="changeVolume(this.value)">
            <span class="vol-num" id="vol-value">50%</span>
        </div>
    </div>

    <script>
        // =========================================================================
        // [ตั้งค่าตรงนี้ 1] ใส่รายการข้อความที่อยากให้ค่อยๆ เขียนขึ้นทีละหน้า
        // =========================================================================
        const storyMessages = [
            "โยว มาแล้วหรอ",
            "ไม่มีอะไรทั้งนั้นแหละ เพราะเชื่อว่ารู้อยู่แล้วว่าการเดินทางของชีวิตเป็นไง",
            "ปีนี้ก็อายุ 21 แล้ว เชื่อป่ะพวกเราแม่งยังปัญหาอ่อนอยู่เลย",
            "แต่ก็จริงๆนะ หามองอนาคตเก็บไว้หลายๆอย่างและไม่ต้องรีบทำ",
            "เก็บเงินไว้สัก 5 บาทไปเรื่อยๆ มันอาจจะช่วยชีวิตได้",
            "ในฐานะหนึ่งในเพื่อน ก็..",
            "สู้ๆ มีหลายอย่างที่เรายังทำได้อยู่ก่อนตาย ถึงคนบอกจะยังทำไม่ได้😖",
            "อ่อ มีของมาให้"
        ];

        // =========================================================================
        // [ตั้งค่าตรงนี้ 2] ข้อความ/โค้ดลับในกล่องของขวัญ (ที่กดปุ่ม COPY ได้)
        // =========================================================================
        const SECRET_GIFT_CONTENT = "https://chatcraft.zaladin.net/";

        // =========================================================================
        // [ตั้งค่าตรงนี้ 3] รายการเพลง 2 เพลงสำหรับหน้านี้ (เล่นวนลูปสลับกัน)
        // =========================================================================
        const playlist = [
            { title: "01. ไม่บอก", url: "https://www.youtube.com/watch?v=DlIgf0PUDo4" },
            { title: "02. ไม่บอก", url: "" }
        ];

        // ----------------- ระบบเขียนข้อความทีละตัวอักษร + คลิกไปต่อ -----------------
        let currentMsgIndex = 0;
        let isStoryFinished = false;
        let isTyping = false;
        let typingTimer = null;

        const storyStage = document.getElementById("story-stage");
        const storyTextEl = document.getElementById("story-text");
        const clickHintEl = document.getElementById("click-hint");
        const stepCounterEl = document.getElementById("step-counter");
        const giftStage = document.getElementById("gift-stage");
        document.getElementById("secret-gift-text").textContent = SECRET_GIFT_CONTENT;

        function typeMessage(text) {
            clearInterval(typingTimer);
            isTyping = true;
            storyTextEl.textContent = "";
            clickHintEl.textContent = "[ กำลังเขียน... คลิกเพื่อเร่งข้อความ ]";

            // ใช้ Array.from เพื่อไม่ให้อิโมจิหรือสระภาษาไทยแตกตัว
            const chars = Array.from(text);
            let charIdx = 0;

            typingTimer = setInterval(() => {
                if (charIdx < chars.length) {
                    storyTextEl.textContent += chars[charIdx];
                    charIdx++;
                } else {
                    clearInterval(typingTimer);
                    isTyping = false;
                    clickHintEl.textContent = "[ คลิกตรงไหนก็ได้เพื่อไปต่อ ➔ ]";
                }
            }, 45); // ความเร็วในการเขียน (มิลลิวินาทีต่อตัวอักษร)
        }

        function renderCurrentMessage() {
            stepCounterEl.textContent = `${currentMsgIndex + 1} / ${storyMessages.length}`;
            typeMessage(storyMessages[currentMsgIndex]);
        }

        renderCurrentMessage();

        document.body.addEventListener("click", () => {
            if (isPlayerReady && ytPlayer && !hasStartedMusic) {
                ytPlayer.playVideo();
                hasStartedMusic = true;
            }

            if (isStoryFinished) return;

            // ถ้ายังพิมพ์ไม่จบประโยค -> คลิกทีเดียวให้แสดงเต็มประโยคทันที
            if (isTyping) {
                clearInterval(typingTimer);
                storyTextEl.textContent = storyMessages[currentMsgIndex];
                isTyping = false;
                clickHintEl.textContent = "[ คลิกตรงไหนก็ได้เพื่อไปต่อ ➔ ]";
                return;
            }

            // ถ้าพิมพ์จบแล้ว -> ไปประโยคถัดไป
            if (currentMsgIndex < storyMessages.length - 1) {
                currentMsgIndex++;
                renderCurrentMessage();
            } else {
                isStoryFinished = true;
                storyStage.classList.add("hidden");
                stepCounterEl.textContent = "GIFT 🎁";
                giftStage.classList.add("active");
            }
        });

        // ----------------- ระบบกล่องของขวัญเขย่าและเปิด -----------------
        let shakeCount = 0;
        let isGiftOpened = false;

        function handleGiftClick(event) {
            event.stopPropagation();
            if (isGiftOpened) return;

            const giftBox = document.getElementById("gift-box");
            const subhint = document.getElementById("gift-subhint");
            const giftTitle = document.getElementById("gift-title");

            giftBox.classList.remove("shaking");
            void giftBox.offsetWidth;
            giftBox.classList.add("shaking");

            shakeCount++;

            if (shakeCount === 1) {
                subhint.textContent = "เดาๆ";
            } else if (shakeCount === 2) {
                subhint.textContent = "เดา เดา เดา";
            } else {
                isGiftOpened = true;
                setTimeout(() => {
                    giftBox.classList.add("opened");
                    giftTitle.textContent = "สุขสันต์วันเกิดนะ ซีน! 🎉";
                    subhint.style.display = "none";
                    document.getElementById("reward-card").classList.add("show");
                }, 400);
            }
        }

        function copyGiftText() {
            const textToCopy = document.getElementById("secret-gift-text").textContent;
            navigator.clipboard.writeText(textToCopy);
            const btn = document.getElementById("copy-reward-btn");
            btn.textContent = "COPIED! ✓";
            setTimeout(() => {
                btn.textContent = "COPY ข้อความ";
            }, 1800);
        }

        // ----------------- เครื่องเล่นเพลง YouTube 2 เพลง (วนลูป) -----------------
        function extractVideoID(url) {
            const regExp = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
            const match = url.match(regExp);
            return match ? match[1] : "";
        }

        let currentTrackIndex = 0;
        let ytPlayer = null;
        let isPlayerReady = false;
        let hasStartedMusic = false;

        const fpTitleDisplay = document.getElementById("fp-track-title");
        const playPauseBtn = document.getElementById("play-pause-btn");

        const tag = document.createElement("script");
        tag.src = "https://www.youtube.com/iframe_api";
        document.head.appendChild(tag);

        function onYouTubeIframeAPIReady() {
            ytPlayer = new YT.Player("yt-player", {
                height: "200",
                width: "200",
                videoId: extractVideoID(playlist[0].url),
                playerVars: {
                    autoplay: 1,
                    playsinline: 1,
                    rel: 0,
                    origin: window.location.origin
                },
                events: {
                    onReady: () => {
                        isPlayerReady = true;
                        ytPlayer.setVolume(50);
                        ytPlayer.playVideo();
                    },
                    onStateChange: (event) => {
                        if (event.data === YT.PlayerState.PLAYING) {
                            playPauseBtn.textContent = "PAUSE";
                            hasStartedMusic = true;
                        } else if (event.data === YT.PlayerState.PAUSED) {
                            playPauseBtn.textContent = "PLAY";
                        } else if (event.data === YT.PlayerState.ENDED) {
                            nextTrack();
                        }
                    },
                    onError: () => {
                        nextTrack();
                    }
                }
            });
        }

        function playTrack(index) {
            currentTrackIndex = index;
            const track = playlist[index];
            fpTitleDisplay.textContent = track.title;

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

        function changeVolume(val) {
            document.getElementById("vol-value").textContent = val + "%";
            if (isPlayerReady && ytPlayer) {
                ytPlayer.setVolume(val);
            }
        }
    </script>
</body>
</html>