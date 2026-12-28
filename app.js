(function () {
      'use strict';

      // ============================================================
      // 1. EMBEDDED 2D INDIAN STORYBOOK ARTWORK LIBRARY
      // ============================================================
      const ARTWORK_LIBRARY = [
        { id: 'door',      label: 'Apartment Door', src: "assets/scene_1_door.jpg" },
        { id: 'shop',      label: 'Village Shop',   src: "assets/scene_2_shop.jpg" },
        { id: 'courtyard', label: 'Evening Home',   src: "assets/scene_3_courtyard.jpg" },
        { id: 'truth',     label: 'Painful Truth',  src: "assets/scene_4_truth.jpg" },
        { id: 'train',     label: 'Night Train',    src: "assets/scene_5_train.jpg" },
        { id: 'sunset',    label: 'Proud Sunset',   src: "assets/scene_6_sunset.jpg" }
      ];

      const loadedImages = {};
      function preloadImage(id, src) {
        return new Promise((resolve) => {
          const img = new Image();
          img.onload = () => { loadedImages[id] = img; resolve(img); };
          img.onerror = () => resolve(null);
          img.src = src;
        });
      }

      const STORY_PRESETS = {
        father: {
          hookBanner: 'बाप को बोला "कारीगर"!',
          caption: 'एक बाप के तेल लगे हाथ कभी शर्म नहीं, बल्कि उसकी मेहनत की सबसे बड़ी शान होते हैं। ❤️\nIf your parents\' sacrifices inspire you, share this story today. 🙏\n\n#HindiKahani #EmotionalStory #MoralStoryHindi #IndianFamily #BaapKaPyar #FatherLove #HindiReels #HeartTouchingStory #SelfRespect #2DAnimationHindi #ViralReelsIndia #VillageStory',
          scenes: [
            { id: 's1', artId: 'door',      emotion: 'sad',     motion: 'tilt-up',   fx: 'dust',   duration: 6, text: 'क्या सच में एक बाप के फटे जूते बेटे की इज़्ज़त से छोटे हो जाते हैं?', audioUrl: null, audioName: null },
            { id: 's2', artId: 'shop',      emotion: 'soft',    motion: 'zoom-in',   fx: 'dust',   duration: 7, text: 'गांव के मोड़ पर बासठ साल के हरिशंकर की एक छोटी सी साइकिल मरम्मत की दुकान थी। सुबह से रात तक ग्रीस और काले तेल में उनके हाथ सने रहते थे।', audioUrl: null, audioName: null },
            { id: 's3', artId: 'courtyard', emotion: 'warm',    motion: 'pan-right', fx: 'dust',   duration: 7, text: 'उनकी पत्नी कमला कहतीं, "अब तो आराम कर लो, उम्र हो गई है।" हरिशंकर मुस्कुराकर बोलते, "बस कुछ दिन और, शहर में हमारे रोहन का खर्चा चलता रहना चाहिए।"', audioUrl: null, audioName: null },
            { id: 's4', artId: 'door',      emotion: 'hopeful', motion: 'zoom-in',   fx: 'dust',   duration: 6, text: 'एक दिन बिना बताए वे मिठाई का डिब्बा लेकर शहर में रोहन के घर पहुँच गए।', audioUrl: null, audioName: null },
            { id: 's5', artId: 'truth',     emotion: 'sad',     motion: 'dramatic',  fx: 'tears',  duration: 8, text: 'दरवाज़ा खुला तो अंदर रोहन के अमीर दोस्त पार्टी कर रहे थे। दोस्त ने पूछा, "ये कौन हैं?" रोहन धीरे से बोला, "गांव से एक कारीगर आए हैं।"', audioUrl: null, audioName: null },
            { id: 's6', artId: 'train',     emotion: 'sad',     motion: 'zoom-in',   fx: 'night',  duration: 7, text: 'उन्होंने एक शब्द नहीं कहा। मिठाई वहीं रखी और चुपचाप लौट आए। रात की ट्रेन में खिड़की के पास बैठे उनकी आँखों से आँसू बहते रहे।', audioUrl: null, audioName: null },
            { id: 's7', artId: 'sunset',    emotion: 'strong',  motion: 'zoom-out',  fx: 'golden', duration: 7, text: 'गांव लौटकर उन्होंने अपनी दुकान बड़ी की और ई-रिक्शा मरम्मत का काम सीखा। एक साल में उनकी मेहनत रंग लाई। आज उनके चेहरे पर स्वाभिमान की चमक है।', audioUrl: null, audioName: null },
            { id: 's8', artId: 'sunset',    emotion: 'strong',  motion: 'zoom-in',   fx: 'golden', duration: 7, text: 'याद रखना, मेहनत के गंदे हाथ कभी शर्म नहीं, बल्कि इंसान की असली शान होते हैं। कहानी दिल को छू गई हो तो शेयर और फॉलो करें।', audioUrl: null, audioName: null }
          ]
        },
        dubai: {
          hookBanner: '10 साल दुबई, खाली हाथ!',
          caption: 'जो इंसान सबके लिए कमाता है, अक्सर वही अपने लिए कुछ नहीं बचा पाता। 💔\nShare this with someone working far from home. 🙏\n\n#HindiKahani #DubaiLife #EmotionalStory #IndianFamily #Sacrifice #MoralStoryHindi #HindiReels #ViralReelsIndia #Pravasi',
          scenes: [
            { id: 'd1', artId: 'train',     emotion: 'sad',     motion: 'zoom-in',   fx: 'night',  duration: 6, text: 'क्या दस साल परदेस में पसीना बहाने के बाद भी इंसान अपने ही घर में पराया हो जाता है?', audioUrl: null, audioName: null },
            { id: 'd2', artId: 'shop',      emotion: 'soft',    motion: 'pan-right', fx: 'dust',   duration: 7, text: 'दस साल तक सुरेश ने दुबई की तपती धूप में काम किया और हर महीने अपनी पूरी सैलरी गांव भेज दी।', audioUrl: null, audioName: null },
            { id: 'd3', artId: 'door',      emotion: 'hopeful', motion: 'tilt-up',   fx: 'dust',   duration: 6, text: 'जब नौकरी छूटी, तो वह खाली हाथ लेकिन अपनों से मिलने की उम्मीद लेकर घर लौट आया।', audioUrl: null, audioName: null },
            { id: 'd4', artId: 'truth',     emotion: 'sad',     motion: 'dramatic',  fx: 'tears',  duration: 7, text: 'लेकिन कुछ ही दिनों में घर के ताने शुरू हो गए, क्योंकि अब उसके पास भेजने के लिए पैसे नहीं थे।', audioUrl: null, audioName: null },
            { id: 'd5', artId: 'sunset',    emotion: 'strong',  motion: 'zoom-out',  fx: 'golden', duration: 7, text: 'तब उसने खुद के लिए जीना सीखा और गांव में अपना छोटा काम शुरू किया। याद रखना, अपनों के साथ खुद की कद्र भी ज़रूरी है। शेयर और फॉलो करें।', audioUrl: null, audioName: null }
          ]
        },
        mother: {
          hookBanner: 'माँ की खामोश दुआएं ❤️',
          caption: 'माँ कभी अपना दर्द नहीं बताती, बस बच्चों की खुशी में मुस्कुरा देती है। ❤️\nTag or share with someone who loves their Maa. 🙏\n\n#Maa #HindiKahani #EmotionalStory #IndianFamily #MoralStoryHindi #HindiReels #HeartTouchingStory #ViralReelsIndia',
          scenes: [
            { id: 'm1', artId: 'courtyard', emotion: 'soft',    motion: 'zoom-in',   fx: 'dust',   duration: 6, text: 'क्या आपने कभी सोचा है कि माँ हमेशा सबसे आखिर में क्यों खाती है?', audioUrl: null, audioName: null },
            { id: 'm2', artId: 'courtyard', emotion: 'warm',    motion: 'pan-left',  fx: 'dust',   duration: 7, text: 'कमला हर शाम अपनी थकान छुपाकर सबके लिए गरम रोटियाँ बनाती थी, और खुद बची हुई सूखी रोटी खा लेती थी।', audioUrl: null, audioName: null },
            { id: 'm3', artId: 'train',     emotion: 'sad',     motion: 'zoom-in',   fx: 'night',  duration: 6, text: 'बेटे को यह बात तब समझ आई जब वह पहली बार शहर में अकेले भूखा सोया।', audioUrl: null, audioName: null },
            { id: 'm4', artId: 'sunset',    emotion: 'strong',  motion: 'zoom-out',  fx: 'golden', duration: 7, text: 'माँ का प्यार किसी दौलत से नहीं तौला जा सकता। आज ही अपनी माँ से प्यार से बात करें। कहानी पसंद आई हो तो शेयर और फॉलो करें।', audioUrl: null, audioName: null }
          ]
        }
      };

      // ============================================================
      // 2. APP STATE
      // ============================================================
      const state = {
        aspect: '9:16',
        scenes: [],
        activeIndex: 0,
        hookBanner: '',
        watermark: '@KathaVaniHindi',
        showSubtitles: true,
        showHookBanner: true,
        bgmEnabled: true,
        bgmVolume: 0.22,
        customBgmUrl: null,
        customBgmName: null,
        voiceVolume: 1.0,
        mainAudioUrl: null,
        mainAudioName: null,
        mainAudioDuration: 0,
        syncScenesToAudio: true,
        isPlaying: false,
        isExporting: false,
        exportAudioOnly: false,
        sceneElapsed: 0,
        sceneDurationEst: 6,
        totalTime: 0,
        prevArtId: null,
        fadeAlpha: 1,
        particles: []
      };

      // Audio & Recording
      let audioCtx = null;
      let masterGain = null;
      let voiceGain = null;
      let bgmGain = null;
      let mediaDest = null;
      let customBgmAudio = null;
      let mainVoiceAudio = null;
      let activeHtmlAudio = null;
      let playbackTimer = null;
      let mediaRecorder = null;
      let recordedChunks = [];
      let rafId = null;

      // DOM
      const canvas = document.getElementById('reelCanvas');
      const ctx = canvas.getContext('2d');
      const $ = (id) => document.getElementById(id);

      const el = {
        storyPresetSelect: $('storyPresetSelect'),
        ratio916Btn: $('ratio916Btn'),
        ratio169Btn: $('ratio169Btn'),
        playReelTopBtn: $('playReelTopBtn'),
        exportVideoBtn: $('exportVideoBtn'),
        statusDot: $('statusDot'),
        statusText: $('statusText'),
        sceneProgressLabel: $('sceneProgressLabel'),
        prevBtn: $('prevBtn'),
        playPauseBtn: $('playPauseBtn'),
        playPauseText: $('playPauseText'),
        stopBtn: $('stopBtn'),
        nextBtn: $('nextBtn'),
        toggleKaraokeBtn: $('toggleKaraokeBtn'),
        toggleBgmBtn: $('toggleBgmBtn'),
        toggleHookBannerBtn: $('toggleHookBannerBtn'),
        timelineStrip: $('timelineStrip'),
        addSceneQuickBtn: $('addSceneQuickBtn'),
        tabEditorBtn: $('tabEditorBtn'),
        tabAudioBtn: $('tabAudioBtn'),
        tabAiBtn: $('tabAiBtn'),
        panelEditor: $('panelEditor'),
        panelAudio: $('panelAudio'),
        panelAi: $('panelAi'),
        activeSceneHeading: $('activeSceneHeading'),
        testSceneAudioBtn: $('testSceneAudioBtn'),
        moveUpBtn: $('moveUpBtn'),
        moveDownBtn: $('moveDownBtn'),
        duplicateSceneBtn: $('duplicateSceneBtn'),
        deleteSceneBtn: $('deleteSceneBtn'),
        sceneTextInput: $('sceneTextInput'),
        wordCountBadge: $('wordCountBadge'),
        sceneEmotionSelect: $('sceneEmotionSelect'),
        sceneMotionSelect: $('sceneMotionSelect'),
        sceneFxSelect: $('sceneFxSelect'),
        sceneDurationInput: $('sceneDurationInput'),
        sceneImageUpload: $('sceneImageUpload'),
        artworkGallery: $('artworkGallery'),
        sceneAudioUpload: $('sceneAudioUpload'),
        sceneAudioBadge: $('sceneAudioBadge'),
        hookBannerInput: $('hookBannerInput'),
        watermarkInput: $('watermarkInput'),
        mainAudioUpload: $('mainAudioUpload'),
        mainAudioBadge: $('mainAudioBadge'),
        mainAudioDurBadge: $('mainAudioDurBadge'),
        voiceVolSlider: $('voiceVolSlider'),
        voiceVolLabel: $('voiceVolLabel'),
        syncScenesToAudioCheck: $('syncScenesToAudioCheck'),
        copyCleanScriptBtn: $('copyCleanScriptBtn'),
        bgmVolSlider: $('bgmVolSlider'),
        bgmVolLabel: $('bgmVolLabel'),
        bgmAudioUpload: $('bgmAudioUpload'),
        customBgmBadge: $('customBgmBadge'),
        exportAudioOnlyBtn: $('exportAudioOnlyBtn'),
        customTopicInput: $('customTopicInput'),
        buildCustomStoryBtn: $('buildCustomStoryBtn'),
        totalWordsLabel: $('totalWordsLabel'),
        fullCleanScriptBox: $('fullCleanScriptBox'),
        captionBox: $('captionBox'),
        copyCaptionBtn: $('copyCaptionBtn'),
        saveProjectBtn: $('saveProjectBtn'),
        loadProjectInput: $('loadProjectInput'),
        exportVideoBtnText: $('exportVideoBtnText'),
        cancelInlineExportBtn: $('cancelInlineExportBtn'),
        inlineRenderBar: $('inlineRenderBar'),
        inlineRenderText: $('inlineRenderText'),
        inlineRenderPct: $('inlineRenderPct'),
        inlineRenderFill: $('inlineRenderFill'),
        inlineDownloadReadyBar: $('inlineDownloadReadyBar'),
        inlineReadyMeta: $('inlineReadyMeta'),
        inlineSaveAgainLink: $('inlineSaveAgainLink'),
        toast: $('toast')
      };

      // ============================================================
      // 3. TOAST & WEB AUDIO EMOTIONAL BGM / SFX ENGINE
      // ============================================================
      let toastTimer = null;
      function showToast(msg) {
        el.toast.textContent = msg;
        el.toast.classList.remove('opacity-0', 'translate-y-2');
        el.toast.classList.add('opacity-100', 'translate-y-0');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
          el.toast.classList.add('opacity-0', 'translate-y-2');
          el.toast.classList.remove('opacity-100', 'translate-y-0');
        }, 2800);
      }

      function ensureAudio() {
        if (!audioCtx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          audioCtx = new AC();
          masterGain = audioCtx.createGain();
          masterGain.gain.value = 0.95;
          masterGain.connect(audioCtx.destination);
          mediaDest = audioCtx.createMediaStreamDestination();
          masterGain.connect(mediaDest);

          voiceGain = audioCtx.createGain();
          voiceGain.gain.value = state.voiceVolume;
          voiceGain.connect(masterGain);

          bgmGain = audioCtx.createGain();
          bgmGain.gain.value = state.bgmEnabled ? state.bgmVolume : 0;
          bgmGain.connect(masterGain);
        }
        if (audioCtx.state === 'suspended') audioCtx.resume();
      }

      function startBackgroundMusic() {
        stopBackgroundMusic();
        if (!state.bgmEnabled || !state.customBgmUrl) return;
        ensureAudio();
        bgmGain.gain.setTargetAtTime(state.bgmVolume, audioCtx.currentTime, 0.08);
        customBgmAudio = new Audio(state.customBgmUrl);
        customBgmAudio.loop = true;
        try {
          const src = audioCtx.createMediaElementSource(customBgmAudio);
          src.connect(bgmGain);
        } catch (e) {}
        customBgmAudio.play().catch(() => {});
      }

      function stopBackgroundMusic() {
        if (customBgmAudio) {
          try { customBgmAudio.pause(); customBgmAudio.currentTime = 0; } catch (e) {}
          customBgmAudio = null;
        }
      }

      function startMainVideoAudio(offsetSec) {
        stopMainVideoAudio();
        if (!state.mainAudioUrl) return;
        ensureAudio();
        voiceGain.gain.setTargetAtTime(state.voiceVolume, audioCtx.currentTime, 0.05);
        mainVoiceAudio = new Audio(state.mainAudioUrl);
        if (offsetSec && offsetSec > 0) {
          try { mainVoiceAudio.currentTime = offsetSec; } catch (e) {}
        }
        try {
          const src = audioCtx.createMediaElementSource(mainVoiceAudio);
          src.connect(voiceGain);
        } catch (e) {}
        mainVoiceAudio.play().catch(() => {});
      }

      function stopMainVideoAudio() {
        if (mainVoiceAudio) {
          try { mainVoiceAudio.pause(); mainVoiceAudio.currentTime = 0; } catch (e) {}
          mainVoiceAudio = null;
        }
      }

      function stopSceneAudio() {
        clearTimeout(playbackTimer);
        if (activeHtmlAudio) {
          try { activeHtmlAudio.pause(); activeHtmlAudio.currentTime = 0; } catch (e) {}
          activeHtmlAudio = null;
        }
      }

      function getSceneDurationSeconds(scene) {
        if (state.mainAudioUrl && state.mainAudioDuration > 0 && state.syncScenesToAudio && !scene.audioUrl) {
          return Math.max(1.5, state.mainAudioDuration / Math.max(1, state.scenes.length));
        }
        return Math.max(2, Number(scene.duration) || 5);
      }

      function playSingleSceneTiming(scene, onDone) {
        stopSceneAudio();
        const durSec = getSceneDurationSeconds(scene);
        state.sceneElapsed = 0;
        state.sceneDurationEst = durSec;

        // If user uploaded a specific per-scene voice clip, play it through voiceGain!
        if (scene.audioUrl) {
          ensureAudio();
          const audio = new Audio(scene.audioUrl);
          activeHtmlAudio = audio;
          try {
            const srcNode = audioCtx.createMediaElementSource(audio);
            srcNode.connect(voiceGain);
          } catch (e) {}
          audio.onloadedmetadata = () => {
            if (audio.duration && isFinite(audio.duration)) {
              state.sceneDurationEst = Math.max(1.5, audio.duration);
            }
          };
          audio.onended = () => { if (onDone) onDone(); };
          audio.onerror = () => { if (onDone) onDone(); };
          audio.play().catch(() => {
            playbackTimer = setTimeout(() => { if (onDone) onDone(); }, durSec * 1000);
          });
          return;
        }

        // Otherwise advance cleanly using scene duration (while Main Video Audio + BGM play seamlessly!)
        playbackTimer = setTimeout(() => { if (onDone) onDone(); }, durSec * 1000);
      }

      // ============================================================
      // 5. 60FPS CINEMATIC 2D STORYBOOK CANVAS RENDERER
      // ============================================================
      function initParticles() {
        state.particles = [];
        for (let i = 0; i < 36; i++) {
          state.particles.push({
            x: Math.random(),
            y: Math.random(),
            r: 1.5 + Math.random() * 3.5,
            speed: 0.03 + Math.random() * 0.08,
            alpha: 0.2 + Math.random() * 0.55,
            phase: Math.random() * Math.PI * 2
          });
        }
      }

      function drawImageCoverWithMotion(img, W, H, motion, progress, alpha) {
        if (!img) return;
        ctx.save();
        ctx.globalAlpha = alpha;

        const imgRatio = img.width / img.height;
        const canvasRatio = W / H;
        let baseW, baseH;
        if (imgRatio > canvasRatio) {
          baseH = H;
          baseW = H * imgRatio;
        } else {
          baseW = W;
          baseH = W / imgRatio;
        }

        let scale = 1.08;
        let offsetX = 0;
        let offsetY = 0;
        const p = Math.max(0, Math.min(1, progress));

        if (motion === 'zoom-in') {
          scale = 1.03 + p * 0.14;
        } else if (motion === 'zoom-out') {
          scale = 1.17 - p * 0.13;
        } else if (motion === 'pan-right') {
          scale = 1.14;
          offsetX = (0.5 - p) * W * 0.09;
        } else if (motion === 'pan-left') {
          scale = 1.14;
          offsetX = (p - 0.5) * W * 0.09;
        } else if (motion === 'tilt-up') {
          scale = 1.16;
          offsetY = (p - 0.5) * H * 0.09;
        } else if (motion === 'dramatic') {
          scale = 1.04 + p * 0.22;
          offsetY = -p * H * 0.03;
        }

        const drawW = baseW * scale;
        const drawH = baseH * scale;
        const dx = (W - drawW) / 2 + offsetX;
        const dy = (H - drawH) / 2 + offsetY;
        ctx.drawImage(img, dx, dy, drawW, drawH);
        ctx.restore();
      }

      function drawAtmosphereFx(W, H, fx, t) {
        if (!fx || fx === 'none') return;
        ctx.save();
        if (fx === 'dust') {
          state.particles.forEach(pt => {
            const px = ((pt.x + Math.sin(t * 0.4 + pt.phase) * 0.03 + 1) % 1) * W;
            const py = ((pt.y - t * pt.speed * 0.35 + 10) % 1) * H;
            ctx.fillStyle = `rgba(254, 240, 180, ${pt.alpha * 0.7})`;
            ctx.beginPath();
            ctx.arc(px, py, pt.r, 0, Math.PI * 2);
            ctx.fill();
          });
        } else if (fx === 'tears') {
          // Melancholy cool overlay + soft falling rain streaks
          ctx.fillStyle = 'rgba(15, 23, 42, 0.22)';
          ctx.fillRect(0, 0, W, H);
          ctx.strokeStyle = 'rgba(186, 230, 253, 0.35)';
          ctx.lineWidth = 2;
          state.particles.forEach(pt => {
            const px = pt.x * W;
            const py = ((pt.y + t * pt.speed * 4.2) % 1) * H;
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(px - 3, py + 18);
            ctx.stroke();
          });
        } else if (fx === 'night') {
          // Moonlight blue tint + gliding warm distant train window light
          ctx.fillStyle = 'rgba(15, 23, 60, 0.18)';
          ctx.fillRect(0, 0, W, H);
          const streakX = ((t * 0.55) % 1.4 - 0.2) * W;
          const grad = ctx.createLinearGradient(streakX - 90, 0, streakX + 90, 0);
          grad.addColorStop(0, 'rgba(253, 224, 71, 0)');
          grad.addColorStop(0.5, 'rgba(253, 224, 71, 0.11)');
          grad.addColorStop(1, 'rgba(253, 224, 71, 0)');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, W, H);
        } else if (fx === 'golden') {
          const glow = ctx.createRadialGradient(W * 0.5, H * 0.22, 40, W * 0.5, H * 0.22, W * 0.9);
          glow.addColorStop(0, 'rgba(251, 191, 36, 0.24)');
          glow.addColorStop(1, 'rgba(251, 191, 36, 0)');
          ctx.fillStyle = glow;
          ctx.fillRect(0, 0, W, H);
        }
        ctx.restore();
      }

      function drawHookBanner(W, H) {
        if (!state.showHookBanner || state.activeIndex !== 0) return;
        const title = (state.hookBanner || '').trim();
        if (!title) return;
        ctx.save();
        const isPortrait = state.aspect === '9:16';
        ctx.font = `900 ${isPortrait ? 38 : 34}px "Noto Sans Devanagari", Inter, sans-serif`;
        const tw = ctx.measureText(title).width;
        const padX = 28;
        const boxW = Math.min(W * 0.9, tw + padX * 2);
        const boxH = isPortrait ? 72 : 62;
        const bx = (W - boxW) / 2;
        const by = isPortrait ? 88 : 34;

        // Bold viral red/gold pill
        ctx.fillStyle = '#dc2626';
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.roundRect(bx, by, boxW, boxH, 16);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(title, W / 2, by + boxH / 2 + 2, boxW - 24);
        ctx.restore();
      }

      function drawKaraokeSubtitles(W, H, scene, progress) {
        if (!state.showSubtitles || !scene || !scene.text) return;
        const words = scene.text.trim().split(/\s+/).filter(Boolean);
        if (words.length === 0) return;

        // Break into 3-4 word viral Reels subtitle chunks
        const chunkSize = state.aspect === '9:16' ? 4 : 6;
        const activeWordIdx = Math.min(words.length - 1, Math.floor(progress * words.length));
        const chunkStart = Math.floor(activeWordIdx / chunkSize) * chunkSize;
        const chunkWords = words.slice(chunkStart, chunkStart + chunkSize);
        const localActive = activeWordIdx - chunkStart;

        ctx.save();
        const isPortrait = state.aspect === '9:16';
        const fontSize = isPortrait ? 44 : 40;
        ctx.font = `900 ${fontSize}px "Noto Sans Devanagari", Inter, sans-serif`;
        ctx.textBaseline = 'middle';
        ctx.lineJoin = 'round';

        // Measure total width of current chunk
        const spaceW = ctx.measureText(' ').width;
        const widths = chunkWords.map(w => ctx.measureText(w).width);
        const totalW = widths.reduce((a, b) => a + b, 0) + spaceW * (chunkWords.length - 1);

        // If too wide for 1 line, split into 2 lines cleanly
        const maxLineW = W * 0.88;
        const lines = [];
        if (totalW > maxLineW && chunkWords.length > 2) {
          const mid = Math.ceil(chunkWords.length / 2);
          lines.push({ words: chunkWords.slice(0, mid), startIdx: 0 });
          lines.push({ words: chunkWords.slice(mid), startIdx: mid });
        } else {
          lines.push({ words: chunkWords, startIdx: 0 });
        }

        const baseY = isPortrait ? H * 0.77 : H * 0.82;
        const lineH = fontSize * 1.35;

        // Soft bottom readability gradient
        const grad = ctx.createLinearGradient(0, H * 0.62, 0, H);
        grad.addColorStop(0, 'rgba(0,0,0,0)');
        grad.addColorStop(1, 'rgba(0,0,0,0.72)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, H * 0.62, W, H * 0.38);

        lines.forEach((ln, li) => {
          const lWidths = ln.words.map(w => ctx.measureText(w).width);
          const lTotalW = lWidths.reduce((a, b) => a + b, 0) + spaceW * (ln.words.length - 1);
          let curX = (W - lTotalW) / 2;
          const cy = baseY + li * lineH;

          ln.words.forEach((word, wi) => {
            const isHighlighted = (ln.startIdx + wi) === localActive;
            ctx.save();
            if (isHighlighted && state.isPlaying) {
              const cx = curX + lWidths[wi] / 2;
              ctx.translate(cx, cy);
              ctx.scale(1.08, 1.08);
              ctx.translate(-cx, -cy);
            }
            ctx.lineWidth = 11;
            ctx.strokeStyle = '#000000';
            ctx.strokeText(word, curX, cy);
            ctx.fillStyle = isHighlighted ? '#fde047' : '#ffffff';
            ctx.fillText(word, curX, cy);
            ctx.restore();
            curX += lWidths[wi] + spaceW;
          });
        });
        ctx.restore();
      }

      function drawWatermarkAndProgress(W, H) {
        const wm = (state.watermark || '').trim();
        if (wm) {
          ctx.save();
          ctx.font = '700 20px Inter, sans-serif';
          ctx.fillStyle = 'rgba(255,255,255,0.78)';
          ctx.strokeStyle = 'rgba(0,0,0,0.6)';
          ctx.lineWidth = 4;
          ctx.textAlign = 'center';
          ctx.strokeText(wm, W / 2, H - 44);
          ctx.fillText(wm, W / 2, H - 44);
          ctx.restore();
        }
        // Subtle top Reel progress bar
        const total = state.scenes.length || 1;
        const overall = (state.activeIndex + Math.min(1, state.sceneElapsed / Math.max(1, state.sceneDurationEst))) / total;
        ctx.fillStyle = 'rgba(255,255,255,0.22)';
        ctx.fillRect(20, 18, W - 40, 5);
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(20, 18, (W - 40) * Math.min(1, overall), 5);
      }

      function renderFrame(dt) {
        state.totalTime += dt;
        if (state.isPlaying) {
          state.sceneElapsed += dt;
        }
        state.fadeAlpha = Math.min(1, state.fadeAlpha + dt * 2.4);

        const W = canvas.width;
        const H = canvas.height;
        const scene = state.scenes[state.activeIndex] || state.scenes[0];
        const progress = state.isPlaying
          ? Math.min(1, state.sceneElapsed / Math.max(1, state.sceneDurationEst))
          : 0.25;

        ctx.fillStyle = '#090d16';
        ctx.fillRect(0, 0, W, H);

        if (scene) {
          if (state.prevArtId && state.fadeAlpha < 1 && loadedImages[state.prevArtId]) {
            drawImageCoverWithMotion(loadedImages[state.prevArtId], W, H, 'zoom-in', 1, 1);
          }
          const img = loadedImages[scene.artId] || loadedImages.door;
          drawImageCoverWithMotion(img, W, H, scene.motion, progress, state.fadeAlpha);
          drawAtmosphereFx(W, H, scene.fx, state.totalTime);
          drawHookBanner(W, H);
          drawKaraokeSubtitles(W, H, scene, progress);
        }
        drawWatermarkAndProgress(W, H);

        if (state.isPlaying) {
          const secs = Math.floor(state.sceneElapsed);
          el.sceneProgressLabel.textContent = `Scene ${state.activeIndex + 1} / ${state.scenes.length} • 0:${String(secs).padStart(2, '0')}`;
        }
      }

      let lastTs = performance.now();
      function loop(ts) {
        const dt = Math.min(0.05, (ts - lastTs) / 1000);
        lastTs = ts;
        renderFrame(dt);
        rafId = requestAnimationFrame(loop);
      }

      // ============================================================
      // 6. PLAYBACK & VIDEO/AUDIO EXPORT
      // ============================================================
      function setStatus(label, dotClass) {
        el.statusText.textContent = label;
        el.statusDot.className = `w-2 h-2 rounded-full ${dotClass}`;
      }

      function goToScene(idx) {
        const prev = state.scenes[state.activeIndex];
        state.prevArtId = prev ? prev.artId : null;
        state.activeIndex = Math.max(0, Math.min(state.scenes.length - 1, idx));
        state.fadeAlpha = 0.15;
        state.sceneElapsed = 0;
        renderUI();
      }

      function playReelFrom(idx, isContinuation) {
        if (state.scenes.length === 0) return;
        state.isPlaying = true;
        goToScene(idx);
        if (!isContinuation) {
          startBackgroundMusic();
          // Start full uploaded video audio at the right offset for this scene
          let offset = 0;
          for (let i = 0; i < idx; i++) offset += getSceneDurationSeconds(state.scenes[i]);
          startMainVideoAudio(offset);
        }
        el.playPauseText.textContent = 'Pause';
        setStatus(`Playing Scene ${idx + 1}/${state.scenes.length}`, 'bg-emerald-400 rec-dot');

        playSingleSceneTiming(state.scenes[idx], () => {
          if (!state.isPlaying) return;
          if (state.activeIndex + 1 < state.scenes.length) {
            playReelFrom(state.activeIndex + 1, true);
          } else {
            stopReel();
            showToast('Reel playback complete!');
          }
        });
      }

      function stopReel() {
        state.isPlaying = false;
        stopSceneAudio();
        stopMainVideoAudio();
        stopBackgroundMusic();
        el.playPauseText.textContent = 'Play';
        if (!state.isExporting) setStatus('Ready to Play', 'bg-emerald-400');
      }

      let lastExportBlobUrl = null;
      let exportCancelled = false;
      let exportProgressInterval = null;

      function pickSupportedMime(audioOnly) {
        const candidates = audioOnly
          ? ['audio/webm;codecs=opus', 'audio/webm', 'audio/ogg;codecs=opus', 'audio/mp4']
          : ['video/webm;codecs=vp8,opus', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8', 'video/webm', 'video/mp4'];
        if (typeof MediaRecorder.isTypeSupported !== 'function') return '';
        return candidates.find(m => MediaRecorder.isTypeSupported(m)) || '';
      }

      function setExportProgressUI(pct, label) {
        const clamped = Math.max(0, Math.min(100, Math.round(pct)));
        el.inlineRenderText.innerHTML = `<span class="w-2 h-2 rounded-full bg-rose-500 rec-dot"></span> ${label}`;
        el.inlineRenderPct.textContent = `${clamped}%`;
        el.inlineRenderFill.style.width = `${clamped}%`;
        el.exportVideoBtnText.textContent = `Rendering ${clamped}%`;
      }

      function startRecordingExport(audioOnly) {
        if (state.isExporting) return;
        if (!window.MediaRecorder) {
          showToast('Video recording is not supported in this browser.');
          return;
        }
        ensureAudio();
        stopReel();

        exportCancelled = false;
        state.isExporting = true;
        state.exportAudioOnly = audioOnly;
        recordedChunks = [];

        if (lastExportBlobUrl) {
          URL.revokeObjectURL(lastExportBlobUrl);
          lastExportBlobUrl = null;
        }

        el.inlineDownloadReadyBar.classList.add('hidden');
        el.inlineRenderBar.classList.remove('hidden');
        el.cancelInlineExportBtn.classList.remove('hidden');
        el.exportVideoBtn.disabled = true;
        el.exportVideoBtn.classList.add('opacity-75');
        setExportProgressUI(1, 'Starting render...');

        // Keep Web Audio stream active immediately for MediaRecorder
        const keepAliveOsc = audioCtx.createOscillator();
        const keepAliveGain = audioCtx.createGain();
        keepAliveGain.gain.value = 0.0001;
        keepAliveOsc.connect(keepAliveGain);
        keepAliveGain.connect(mediaDest);
        keepAliveOsc.start();

        const buildRecorder = (includeAudio) => {
          const tracks = [];
          if (!audioOnly) {
            const vStream = canvas.captureStream(30);
            tracks.push(...vStream.getVideoTracks());
          }
          if (includeAudio && mediaDest && mediaDest.stream) {
            tracks.push(...mediaDest.stream.getAudioTracks());
          }
          const stream = new MediaStream(tracks);
          const mime = pickSupportedMime(audioOnly);
          const opts = mime ? { mimeType: mime } : {};
          if (!audioOnly) opts.videoBitsPerSecond = 3500000;
          return new MediaRecorder(stream, opts);
        };

        try {
          mediaRecorder = buildRecorder(true);
        } catch (err1) {
          try {
            mediaRecorder = buildRecorder(false);
          } catch (err2) {
            try { keepAliveOsc.stop(); } catch (e) {}
            showToast('Could not start video recorder in this browser.');
            cancelExport();
            return;
          }
        }

        mediaRecorder.ondataavailable = (e) => {
          if (e.data && e.data.size > 0) recordedChunks.push(e.data);
        };

        mediaRecorder.onstop = () => {
          try { keepAliveOsc.stop(); } catch (e) {}
          clearInterval(exportProgressInterval);
          el.inlineRenderBar.classList.add('hidden');
          el.cancelInlineExportBtn.classList.add('hidden');
          el.exportVideoBtn.disabled = false;
          el.exportVideoBtn.classList.remove('opacity-75');
          el.exportVideoBtnText.textContent = 'Download Video';

          if (exportCancelled || recordedChunks.length === 0) {
            if (!exportCancelled) showToast('No video data captured. Try again.');
            return;
          }

          const mimeOut = mediaRecorder.mimeType || (audioOnly ? 'audio/webm' : 'video/webm');
          const ext = mimeOut.includes('mp4') ? 'mp4' : 'webm';
          const blob = new Blob(recordedChunks, { type: mimeOut });
          lastExportBlobUrl = URL.createObjectURL(blob);
          const filename = audioOnly
            ? `kathavani-hindi-audio-${Date.now()}.${ext}`
            : `kathavani-hindi-reel-${Date.now()}.${ext}`;

          const sizeMB = (blob.size / (1024 * 1024)).toFixed(2);
          el.inlineReadyMeta.innerHTML = `<i data-lucide="check-circle-2" class="w-4 h-4"></i> ${audioOnly ? 'Audio' : 'Video'} ready (${sizeMB} MB)`;
          el.inlineSaveAgainLink.href = lastExportBlobUrl;
          el.inlineSaveAgainLink.download = filename;
          el.inlineDownloadReadyBar.classList.remove('hidden');
          if (window.lucide && window.lucide.createIcons) window.lucide.createIcons();

          // Immediately trigger single-click download!
          try { el.inlineSaveAgainLink.click(); } catch (e) {}
          setStatus('Download Ready!', 'bg-emerald-400');
          showToast(`${audioOnly ? 'Audio' : 'Video'} download started (${sizeMB} MB)!`);
        };

        mediaRecorder.start(250);
        playExportScene(0);
      }

      function playExportScene(idx) {
        if (!state.isExporting) return;
        const scene = state.scenes[idx];
        const totalScenes = state.scenes.length;
        state.isPlaying = true;
        goToScene(idx);
        if (idx === 0) {
          startBackgroundMusic();
          startMainVideoAudio(0);
        }

        clearInterval(exportProgressInterval);
        const advanceNext = () => {
          if (!state.isExporting) return;
          clearInterval(exportProgressInterval);
          if (idx + 1 < totalScenes) {
            playExportScene(idx + 1);
          } else {
            finishExport();
          }
        };

        playSingleSceneTiming(scene, advanceNext);
        exportProgressInterval = setInterval(() => {
          const frac = Math.min(0.99, state.sceneElapsed / Math.max(0.5, state.sceneDurationEst));
          const pct = ((idx + frac) / totalScenes) * 100;
          setExportProgressUI(pct, `Rendering Scene ${idx + 1} / ${totalScenes}...`);
        }, 100);
      }

      function finishExport() {
        clearInterval(exportProgressInterval);
        setExportProgressUI(100, 'Saving file...');
        state.isExporting = false;
        stopReel();
        if (mediaRecorder && mediaRecorder.state !== 'inactive') {
          try { mediaRecorder.requestData(); } catch (e) {}
          mediaRecorder.stop();
        }
      }

      function cancelExport() {
        exportCancelled = true;
        clearInterval(exportProgressInterval);
        state.isExporting = false;
        recordedChunks = [];
        stopReel();
        if (mediaRecorder && mediaRecorder.state !== 'inactive') {
          try { mediaRecorder.stop(); } catch (e) {}
        }
        el.inlineRenderBar.classList.add('hidden');
        el.cancelInlineExportBtn.classList.add('hidden');
        el.exportVideoBtn.disabled = false;
        el.exportVideoBtn.classList.remove('opacity-75');
        el.exportVideoBtnText.textContent = 'Download Video';
        setStatus('Ready to Play', 'bg-emerald-400');
      }

      // ============================================================
      // 7. UI RENDERING & CONTROLS
      // ============================================================
      function loadStoryPreset(key) {
        stopReel();
        const preset = STORY_PRESETS[key] || STORY_PRESETS.father;
        state.hookBanner = preset.hookBanner;
        state.scenes = preset.scenes.map(s => ({ ...s }));
        state.activeIndex = 0;
        el.hookBannerInput.value = state.hookBanner;
        el.captionBox.value = preset.caption;
        renderUI();
      }

      function renderUI() {
        const scene = state.scenes[state.activeIndex] || state.scenes[0];
        el.sceneProgressLabel.textContent = `Scene ${state.activeIndex + 1} / ${state.scenes.length}`;
        el.activeSceneHeading.textContent = `Editing Scene #${state.activeIndex + 1}`;

        if (scene) {
          el.sceneTextInput.value = scene.text;
          const wCount = (scene.text || '').trim().split(/\s+/).filter(Boolean).length;
          el.wordCountBadge.textContent = `${wCount} Hindi words`;
          el.sceneEmotionSelect.value = scene.emotion;
          el.sceneMotionSelect.value = scene.motion;
          el.sceneFxSelect.value = scene.fx;
          el.sceneDurationInput.value = scene.duration;

          if (scene.audioUrl) {
            el.sceneAudioBadge.innerHTML = `<span class="text-emerald-400 font-semibold">${scene.audioName || 'Custom Voice'}</span> <button id="clearVoiceClipBtn" type="button" class="text-rose-400 underline ml-1 cursor-pointer">Clear</button>`;
            const clr = $('clearVoiceClipBtn');
            if (clr) clr.addEventListener('click', () => { scene.audioUrl = null; scene.audioName = null; renderUI(); });
          } else {
            el.sceneAudioBadge.textContent = state.mainAudioName ? 'Using Main Video Audio' : 'Optional per-scene voice';
          }
        }

        // Artwork gallery selector
        el.artworkGallery.innerHTML = '';
        ARTWORK_LIBRARY.forEach(art => {
          const active = scene && scene.artId === art.id;
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.title = art.label;
          btn.className = `relative aspect-[9/16] rounded-lg overflow-hidden border-2 transition cursor-pointer ${active ? 'border-amber-400 ring-2 ring-amber-400/30' : 'border-slate-800 hover:border-slate-600'}`;
          btn.innerHTML = `<img src="${art.src}" alt="${art.label}" class="w-full h-full object-cover" /><span class="absolute bottom-0 inset-x-0 bg-slate-950/75 text-[9px] text-white py-0.5 truncate px-1">${art.label}</span>`;
          btn.addEventListener('click', () => {
            if (scene) { scene.artId = art.id; state.fadeAlpha = 0.2; renderUI(); }
          });
          el.artworkGallery.appendChild(btn);
        });

        // Timeline strip
        el.timelineStrip.innerHTML = '';
        state.scenes.forEach((s, i) => {
          const active = i === state.activeIndex;
          const art = ARTWORK_LIBRARY.find(a => a.id === s.artId) || ARTWORK_LIBRARY[0];
          const thumbSrc = (loadedImages[s.artId] && loadedImages[s.artId].src) ? loadedImages[s.artId].src : art.src;
          const card = document.createElement('button');
          card.type = 'button';
          card.className = `shrink-0 w-36 rounded-xl border p-1.5 text-left transition flex gap-2 items-center cursor-pointer ${active ? 'border-amber-400 bg-amber-500/10' : 'border-slate-800 bg-slate-950/80 hover:border-slate-700'}`;
          card.innerHTML = `
            <img src="${thumbSrc}" alt="Scene ${i + 1}" class="w-10 h-14 rounded-md object-cover shrink-0 border border-slate-700" />
            <div class="min-w-0 flex-1">
              <div class="flex items-center justify-between mb-0.5">
                <span class="text-[10px] font-bold text-amber-400">#${i + 1}</span>
                ${s.audioUrl ? '<span class="w-2 h-2 rounded-full bg-emerald-400" title="Custom voice attached"></span>' : ''}
              </div>
              <p class="font-hindi text-[10px] text-slate-200 line-clamp-2 leading-snug">${s.text || '(Empty)'}</p>
            </div>
          `;
          card.addEventListener('click', () => { stopReel(); goToScene(i); });
          el.timelineStrip.appendChild(card);
        });

        // Update clean full TTS script box
        const fullScript = state.scenes.map(s => (s.text || '').trim()).filter(Boolean).join('\n\n');
        el.fullCleanScriptBox.value = fullScript;
        const totalWords = fullScript.split(/\s+/).filter(Boolean).length;
        el.totalWordsLabel.textContent = `${totalWords} Hindi words (~${Math.max(10, Math.round(totalWords / 2.2))}s)`;
      }

      function switchTab(tab) {
        const list = [
          { id: 'editor', btn: el.tabEditorBtn, panel: el.panelEditor },
          { id: 'audio',  btn: el.tabAudioBtn,  panel: el.panelAudio },
          { id: 'ai',     btn: el.tabAiBtn,     panel: el.panelAi }
        ];
        list.forEach(item => {
          const on = item.id === tab;
          item.btn.setAttribute('aria-selected', String(on));
          item.btn.className = `flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-bold transition cursor-pointer ${on ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'}`;
          item.panel.classList.toggle('hidden', !on);
          item.panel.classList.toggle('flex', on);
        });
      }

      function setToggleBtn(btn, on) {
        btn.className = `px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
          on ? 'bg-amber-500/15 border-amber-500/40 text-amber-300' : 'bg-slate-950 border-slate-800 text-slate-400'
        }`;
      }

      function copyText(text, label) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(() => showToast(`${label} copied!`)).catch(() => fallbackCopy(text, label));
        } else {
          fallbackCopy(text, label);
        }
      }
      function fallbackCopy(text, label) {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); showToast(`${label} copied!`); } catch (e) {}
        ta.remove();
      }

      // ============================================================
      // 8. EVENT BINDINGS
      // ============================================================
      el.storyPresetSelect.addEventListener('change', (e) => loadStoryPreset(e.target.value));

      el.ratio916Btn.addEventListener('click', () => {
        state.aspect = '9:16'; canvas.width = 720; canvas.height = 1280;
        el.ratio916Btn.className = 'px-2.5 py-1 rounded-md text-xs font-semibold transition bg-amber-500 text-slate-950 cursor-pointer';
        el.ratio169Btn.className = 'px-2.5 py-1 rounded-md text-xs font-semibold transition text-slate-400 hover:text-white cursor-pointer';
      });
      el.ratio169Btn.addEventListener('click', () => {
        state.aspect = '16:9'; canvas.width = 1280; canvas.height = 720;
        el.ratio169Btn.className = 'px-2.5 py-1 rounded-md text-xs font-semibold transition bg-amber-500 text-slate-950 cursor-pointer';
        el.ratio916Btn.className = 'px-2.5 py-1 rounded-md text-xs font-semibold transition text-slate-400 hover:text-white cursor-pointer';
      });

      el.playReelTopBtn.addEventListener('click', () => playReelFrom(0));
      el.playPauseBtn.addEventListener('click', () => state.isPlaying ? stopReel() : playReelFrom(state.activeIndex));
      el.stopBtn.addEventListener('click', () => { stopReel(); goToScene(0); });
      el.prevBtn.addEventListener('click', () => { stopReel(); goToScene(state.activeIndex - 1); });
      el.nextBtn.addEventListener('click', () => { stopReel(); goToScene(state.activeIndex + 1); });

      el.toggleKaraokeBtn.addEventListener('click', () => {
        state.showSubtitles = !state.showSubtitles;
        setToggleBtn(el.toggleKaraokeBtn, state.showSubtitles);
      });
      el.toggleBgmBtn.addEventListener('click', () => {
        state.bgmEnabled = !state.bgmEnabled;
        el.toggleBgmBtn.textContent = state.bgmEnabled ? 'BGM On' : 'BGM Off';
        setToggleBtn(el.toggleBgmBtn, state.bgmEnabled);
        if (bgmGain && audioCtx) {
          bgmGain.gain.setTargetAtTime(state.bgmEnabled ? state.bgmVolume : 0, audioCtx.currentTime, 0.08);
        }
        if (state.bgmEnabled && state.isPlaying && !customBgmAudio) startBackgroundMusic();
      });
      el.toggleHookBannerBtn.addEventListener('click', () => {
        state.showHookBanner = !state.showHookBanner;
        setToggleBtn(el.toggleHookBannerBtn, state.showHookBanner);
      });

      el.tabEditorBtn.addEventListener('click', () => switchTab('editor'));
      el.tabAudioBtn.addEventListener('click', () => switchTab('audio'));
      el.tabAiBtn.addEventListener('click', () => switchTab('ai'));

      // Scene editing
      el.sceneTextInput.addEventListener('input', (e) => { state.scenes[state.activeIndex].text = e.target.value; renderUI(); });
      el.sceneEmotionSelect.addEventListener('change', (e) => { state.scenes[state.activeIndex].emotion = e.target.value; });
      el.sceneMotionSelect.addEventListener('change', (e) => { state.scenes[state.activeIndex].motion = e.target.value; });
      el.sceneFxSelect.addEventListener('change', (e) => { state.scenes[state.activeIndex].fx = e.target.value; });
      el.sceneDurationInput.addEventListener('input', (e) => { state.scenes[state.activeIndex].duration = parseFloat(e.target.value) || 6; });
      el.hookBannerInput.addEventListener('input', (e) => { state.hookBanner = e.target.value; });
      el.watermarkInput.addEventListener('input', (e) => { state.watermark = e.target.value; });

      el.testSceneAudioBtn.addEventListener('click', () => {
        stopReel();
        state.isPlaying = true;
        startBackgroundMusic();
        let offset = 0;
        for (let i = 0; i < state.activeIndex; i++) offset += getSceneDurationSeconds(state.scenes[i]);
        if (!state.scenes[state.activeIndex].audioUrl) startMainVideoAudio(offset);
        playSingleSceneTiming(state.scenes[state.activeIndex], () => stopReel());
      });

      el.addSceneQuickBtn.addEventListener('click', () => {
        stopReel();
        const art = ARTWORK_LIBRARY[state.scenes.length % ARTWORK_LIBRARY.length];
        state.scenes.push({
          id: 's_' + Date.now(),
          artId: art.id,
          emotion: 'soft',
          motion: 'zoom-in',
          fx: 'dust',
          duration: 6,
          text: 'यहाँ अपनी कहानी की अगली भावनात्मक लाइन लिखें।',
          audioUrl: null,
          audioName: null
        });
        goToScene(state.scenes.length - 1);
        switchTab('editor');
        el.sceneTextInput.focus();
      });

      el.duplicateSceneBtn.addEventListener('click', () => {
        const cur = state.scenes[state.activeIndex];
        state.scenes.splice(state.activeIndex + 1, 0, { ...cur, id: 's_' + Date.now() });
        goToScene(state.activeIndex + 1);
        showToast('Scene duplicated');
      });
      el.deleteSceneBtn.addEventListener('click', () => {
        if (state.scenes.length <= 1) { showToast('Keep at least 1 scene.'); return; }
        stopReel();
        state.scenes.splice(state.activeIndex, 1);
        goToScene(Math.max(0, state.activeIndex - 1));
      });
      el.moveUpBtn.addEventListener('click', () => {
        if (state.activeIndex <= 0) return;
        const tmp = state.scenes[state.activeIndex - 1];
        state.scenes[state.activeIndex - 1] = state.scenes[state.activeIndex];
        state.scenes[state.activeIndex] = tmp;
        goToScene(state.activeIndex - 1);
      });
      el.moveDownBtn.addEventListener('click', () => {
        if (state.activeIndex >= state.scenes.length - 1) return;
        const tmp = state.scenes[state.activeIndex + 1];
        state.scenes[state.activeIndex + 1] = state.scenes[state.activeIndex];
        state.scenes[state.activeIndex] = tmp;
        goToScene(state.activeIndex + 1);
      });

      // Custom Image Upload for Scene
      el.sceneImageUpload.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const url = URL.createObjectURL(file);
        const customId = 'custom_' + Date.now();
        preloadImage(customId, url).then(() => {
          state.scenes[state.activeIndex].artId = customId;
          state.fadeAlpha = 0.2;
          renderUI();
          showToast(`Loaded custom image: ${file.name}`);
        });
        e.target.value = '';
      });

      // Custom Audio Upload for Scene
      el.sceneAudioUpload.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const scene = state.scenes[state.activeIndex];
        scene.audioUrl = URL.createObjectURL(file);
        scene.audioName = file.name;
        renderUI();
        showToast(`Voice clip attached: ${file.name}`);
        e.target.value = '';
      });

      // Upload Main Video Audio / Voiceover (MP3/WAV)
      el.mainAudioUpload.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        if (state.mainAudioUrl) URL.revokeObjectURL(state.mainAudioUrl);
        state.mainAudioUrl = URL.createObjectURL(file);
        state.mainAudioName = file.name;

        // Read audio duration for auto-syncing scenes
        const probe = new Audio(state.mainAudioUrl);
        probe.onloadedmetadata = () => {
          if (probe.duration && isFinite(probe.duration)) {
            state.mainAudioDuration = probe.duration;
            const mins = Math.floor(probe.duration / 60);
            const secs = Math.floor(probe.duration % 60);
            el.mainAudioDurBadge.textContent = `${mins}:${String(secs).padStart(2, '0')} loaded`;
          }
        };

        el.mainAudioBadge.innerHTML = `<span class="text-amber-300 font-semibold">${file.name}</span> <button id="clearMainAudioBtn" type="button" class="text-rose-400 underline ml-1 cursor-pointer">Clear</button>`;
        const clr = $('clearMainAudioBtn');
        if (clr) {
          clr.addEventListener('click', () => {
            if (state.mainAudioUrl) URL.revokeObjectURL(state.mainAudioUrl);
            state.mainAudioUrl = null;
            state.mainAudioName = null;
            state.mainAudioDuration = 0;
            stopMainVideoAudio();
            el.mainAudioBadge.textContent = 'No voiceover uploaded yet';
            el.mainAudioDurBadge.textContent = 'No file uploaded';
            renderUI();
            showToast('Main video audio removed');
          });
        }
        renderUI();
        showToast(`Video audio loaded: ${file.name}`);
        e.target.value = '';
      });

      el.voiceVolSlider.addEventListener('input', (e) => {
        const pct = parseInt(e.target.value, 10);
        state.voiceVolume = pct / 100;
        el.voiceVolLabel.textContent = `${pct}%`;
        if (voiceGain && audioCtx) voiceGain.gain.setTargetAtTime(state.voiceVolume, audioCtx.currentTime, 0.08);
      });

      el.syncScenesToAudioCheck.addEventListener('change', (e) => {
        state.syncScenesToAudio = e.target.checked;
      });

      el.copyCleanScriptBtn.addEventListener('click', () => copyText(el.fullCleanScriptBox.value, 'Clean Hindi Script'));

      // Upload Custom Background Music (MP3/WAV)
      el.bgmAudioUpload.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        if (state.customBgmUrl) URL.revokeObjectURL(state.customBgmUrl);
        state.customBgmUrl = URL.createObjectURL(file);
        state.customBgmName = file.name;
        state.bgmEnabled = true;
        el.toggleBgmBtn.textContent = 'BGM On';
        setToggleBtn(el.toggleBgmBtn, true);

        el.customBgmBadge.innerHTML = `<span class="text-sky-300 font-semibold">${file.name}</span> <button id="clearBgmBtn" type="button" class="text-rose-400 underline ml-1 cursor-pointer">Clear</button>`;
        const clr = $('clearBgmBtn');
        if (clr) {
          clr.addEventListener('click', () => {
            if (state.customBgmUrl) URL.revokeObjectURL(state.customBgmUrl);
            state.customBgmUrl = null;
            state.customBgmName = null;
            stopBackgroundMusic();
            el.customBgmBadge.textContent = 'No background music uploaded';
            showToast('Background music removed');
          });
        }
        if (state.isPlaying) startBackgroundMusic();
        showToast(`Background music loaded: ${file.name}`);
        e.target.value = '';
      });

      el.bgmVolSlider.addEventListener('input', (e) => {
        const pct = parseInt(e.target.value, 10);
        state.bgmVolume = pct / 100;
        el.bgmVolLabel.textContent = `${pct}%`;
        if (bgmGain && audioCtx && state.bgmEnabled) bgmGain.gain.setTargetAtTime(state.bgmVolume, audioCtx.currentTime, 0.08);
      });

      el.exportAudioOnlyBtn.addEventListener('click', () => startRecordingExport(true));

      // Custom Storyboard Builder
      el.buildCustomStoryBtn.addEventListener('click', () => {
        const topic = (el.customTopicInput.value || '').trim();
        if (!topic) { showToast('Enter a story topic first.'); return; }
        stopReel();
        state.hookBanner = topic.slice(0, 26);
        el.hookBannerInput.value = state.hookBanner;
        state.scenes = [
          { id: 'c1', artId: 'door',      emotion: 'sad',     motion: 'tilt-up',   fx: 'dust',   duration: 6, text: `क्या आपने कभी सोचा है कि "${topic}" की असली कीमत क्या होती है?`, audioUrl: null, audioName: null },
          { id: 'c2', artId: 'shop',      emotion: 'soft',    motion: 'zoom-in',   fx: 'dust',   duration: 6, text: 'हर रोज़ सुबह से शाम तक खामोश मेहनत और अपनों के लिए सपने संजोना आसान नहीं होता।', audioUrl: null, audioName: null },
          { id: 'c3', artId: 'courtyard', emotion: 'warm',    motion: 'pan-right', fx: 'dust',   duration: 6, text: 'परिवार की एक मुस्कान के लिए इंसान अपना हर दर्द चुपचाप सह लेता है।', audioUrl: null, audioName: null },
          { id: 'c4', artId: 'train',     emotion: 'sad',     motion: 'zoom-in',   fx: 'night',  duration: 6, text: 'कई रातें अकेले आँसुओं में गुज़रती हैं, जब कोई आपकी मेहनत की कद्र नहीं समझता।', audioUrl: null, audioName: null },
          { id: 'c5', artId: 'sunset',    emotion: 'strong',  motion: 'zoom-out',  fx: 'golden', duration: 7, text: 'लेकिन सच्ची मेहनत और स्वाभिमान एक दिन ज़रूर रंग लाते हैं। कहानी पसंद आई हो तो शेयर और फॉलो करें।', audioUrl: null, audioName: null }
        ];
        goToScene(0);
        switchTab('editor');
        showToast('New storyboard created! Edit any scene or play.');
      });

      el.copyCaptionBtn.addEventListener('click', () => copyText(el.captionBox.value, 'Caption & Hashtags'));

      // Save / Load Project JSON
      el.saveProjectBtn.addEventListener('click', () => {
        const payload = {
          aspect: state.aspect,
          hookBanner: state.hookBanner,
          watermark: state.watermark,
          caption: el.captionBox.value,
          scenes: state.scenes.map(s => ({ ...s, audioUrl: null, audioName: null }))
        };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'kathavani-hindi-reel-project.json';
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 3000);
        showToast('Project saved (.json)');
      });

      el.loadProjectInput.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(reader.result);
            if (Array.isArray(parsed.scenes) && parsed.scenes.length > 0) {
              stopReel();
              state.hookBanner = parsed.hookBanner || '';
              state.watermark = parsed.watermark || '';
              state.scenes = parsed.scenes;
              el.hookBannerInput.value = state.hookBanner;
              el.watermarkInput.value = state.watermark;
              if (parsed.caption) el.captionBox.value = parsed.caption;
              goToScene(0);
              showToast('Project loaded!');
            }
          } catch (err) {
            showToast('Invalid project file.');
          }
        };
        reader.readAsText(file);
        e.target.value = '';
      });

      // Single-Click Download Video (No Popup!)
      el.exportVideoBtn.addEventListener('click', () => startRecordingExport(false));
      el.cancelInlineExportBtn.addEventListener('click', cancelExport);

      // ============================================================
      // 9. INIT
      // ============================================================
      window.addEventListener('DOMContentLoaded', async () => {
        if (window.lucide && window.lucide.createIcons) window.lucide.createIcons();
        initParticles();
        await Promise.all(ARTWORK_LIBRARY.map(a => preloadImage(a.id, a.src)));
        loadStoryPreset('father');
        if (rafId) cancelAnimationFrame(rafId);
        lastTs = performance.now();
        rafId = requestAnimationFrame(loop);
      });
    })();
