// Music Song URLs - 41 Beautiful Songs!
const songUrls = [
    'assets/music/Abhi_kuch_dino.mp3',
    'assets/music/Acchi_lagti_ho.mp3',
    'assets/music/Acchi_lagti_ho2.mp3',
    'assets/music/Apni_Dhun_Main.mp3',
    'assets/music/Ati_kya_khandala.mp3',
    'assets/music/Behka.mp3',
    'assets/music/Bol_na_halke_halke.mp3',
    'assets/music/Chaiyaa_Chaiyaa.mp3',
    'assets/music/Dhipadi_Dhipang.mp3',
    'assets/music/Dil_toh_baccha.mp3',
    'assets/music/Falak_tak.mp3',
    'assets/music/Hey_Shona.mp3',
    'assets/music/Hifi_lugai.mp3',
    'assets/music/Humko_kiske.mp3',
    'assets/music/Ishq_Sufiyana.mp3',
    'assets/music/Ishq_wala_love.mp3',
    'assets/music/Ishqiyaau Dhishkiauu.mp3',
    'assets/music/Itni_Muddat_baad.mp3',
    'assets/music/Jaane_na_Tu.mp3',
    'assets/music/Kabhi_Neem.mp3',
    'assets/music/Mehfil_main_baar_baar.mp3',
    'assets/music/Mujhe_tum-Nazar.mp3',
    'assets/music/Phir_le_Aya_Dil.mp3',
    'assets/music/Piya_Milenge.mp3',
    'assets/music/Piya_re_piya_re.mp3',
    'assets/music/Pyarr_ka_pehla.mp3',
    'assets/music/Radha_bawari.mp3',
    'assets/music/Rafta_Rafta_wo_meri.mp3',
    'assets/music/Ranjish_hi_sahi.mp3',
    'assets/music/Rehna_hai_tere_dil_main.mp3',
    'assets/music/Sapne_main.mp3',
    'assets/music/Sayna_sayna.mp3',
    'assets/music/Sheher_Mein.mp3',
    'assets/music/ShukranAllah.mp3',
    'assets/music/Suno_na.mp3',
    'assets/music/Suraj_Hua_maddham.mp3',
    'assets/music/Tera_Deedar_hua.mp3',
    'assets/music/Tera_ishq_bada_teekha.mp3',
    'assets/music/Teri_ore.mp3',
    'assets/music/Tum_jo_aaye.mp3',
    'assets/music/jaadugari.mp3',
    'assets/music/kyon.mp3',
];

// Q&A Questions
const questions = [
    "Do you still love me? 💕",
    "Can you forgive me? 🥺",
    "Will you always be there for me? 💞",
    "Do you believe in us? ✨",
    "Can we make this work? 🌹",
];

// Cat Reaction GIFs
const catReactions = [
    {
        gif: 'https://media.giphy.com/media/YpltVkJIMbkVq/giphy.gif',
        text: 'Oh no... you broke my heart 😿'
    },
    {
        gif: 'https://media.giphy.com/media/aPcW5t3gbnxIc/giphy.gif',
        text: 'How could you? I thought you loved me... 😭'
    },
    {
        gif: 'https://media.giphy.com/media/JIX9RCntq8n2U/giphy.gif',
        text: 'I\'m leaving! *runs away crying* 🏃‍♀️💔'
    }
];

// State Management
const gameState = {
    currentSongIndex: 0,
    isPlaying: false,
    currentQuestionIndex: 0,
    noClickCount: 0,
};

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
    initializeNavigation();
    initializeMusic();
    initializeLetter();
    initializeQnA();
    setupAudioPlayer();
});

// ==================== NAVIGATION ====================
function initializeNavigation() {
    const navBtns = document.querySelectorAll('.nav-btn');
    const views = document.querySelectorAll('.view');

    navBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetView = btn.getAttribute('data-view');
            
            // Remove active class from all
            navBtns.forEach(b => b.classList.remove('active'));
            views.forEach(v => v.classList.remove('active'));
            
            // Add active class to clicked button and corresponding view
            btn.classList.add('active');
            document.getElementById(`${targetView}-view`).classList.add('active');
        });
    });

    // Set home as active by default
    navBtns[0].classList.add('active');
}

// ==================== MUSIC PLAYER ====================
function initializeMusic() {
    const magicBtn = document.getElementById('magic-btn');
    const playBtn = document.getElementById('play-btn');
    const pauseBtn = document.getElementById('pause-btn');
    const nextBtn = document.getElementById('next-btn');
    const currentSongDisplay = document.getElementById('current-song');
    const audioPlayer = document.getElementById('audio-player');

    magicBtn.addEventListener('click', () => {
        playShuffle();
    });

    playBtn.addEventListener('click', () => {
        audioPlayer.play();
        gameState.isPlaying = true;
    });

    pauseBtn.addEventListener('click', () => {
        audioPlayer.pause();
        gameState.isPlaying = false;
    });

    nextBtn.addEventListener('click', () => {
        playShuffle();
    });
}

function playShuffle() {
    if (songUrls.length === 0) {
        alert('No songs added yet! Please add MP3 files to assets/music/');
        return;
    }

    gameState.currentSongIndex = Math.floor(Math.random() * songUrls.length);
    const audioPlayer = document.getElementById('audio-player');
    const currentSongDisplay = document.getElementById('current-song');
    
    audioPlayer.src = songUrls[gameState.currentSongIndex];
    audioPlayer.play();
    gameState.isPlaying = true;
    
    currentSongDisplay.textContent = `Now Playing: Song ${gameState.currentSongIndex + 1} 🎵`;
}

function setupAudioPlayer() {
    const audioPlayer = document.getElementById('audio-player');
    audioPlayer.addEventListener('ended', () => {
        gameState.isPlaying = false;
    });
}

// ==================== LETTER ====================
function initializeLetter() {
    const envelope = document.getElementById('envelope');
    const envelopeFront = document.querySelector('.envelope-front');
    const letterContent = document.getElementById('letter-content');
    const closeLetterBtn = document.getElementById('close-letter-btn');

    envelope.addEventListener('click', () => {
        envelopeFront.classList.toggle('open');
        letterContent.classList.toggle('hidden');
    });

    closeLetterBtn.addEventListener('click', () => {
        envelopeFront.classList.remove('open');
        letterContent.classList.add('hidden');
    });
}

// ==================== Q&A GAME ====================
function initializeQnA() {
    const yesBtn = document.getElementById('yes-btn');
    const noBtn = document.getElementById('no-btn');
    const startFromWelcomeBtn = document.getElementById('start-qna-from-welcome');

    yesBtn.addEventListener('click', handleYes);
    noBtn.addEventListener('click', handleNo);
    startFromWelcomeBtn.addEventListener('click', startQnA);
}

function startQnA() {
    gameState.currentQuestionIndex = 0;
    gameState.noClickCount = 0;
    document.getElementById('qna-modal').classList.remove('hidden');
    displayQuestion();
}

function displayQuestion() {
    if (gameState.currentQuestionIndex >= questions.length) {
        showCompletion();
        return;
    }

    const questionDiv = document.getElementById('qna-question');
    const reactionContainer = document.getElementById('reaction-container');
    const yesBtn = document.getElementById('yes-btn');
    const noBtn = document.getElementById('no-btn');

    questionDiv.textContent = questions[gameState.currentQuestionIndex];
    reactionContainer.classList.add('hidden');
    yesBtn.classList.remove('wobble', 'wobble-intense', 'fly-away');
    noBtn.classList.remove('wobble', 'wobble-intense', 'fly-away');
    yesBtn.style.display = 'block';
    noBtn.style.display = 'block';
}

function handleYes() {
    gameState.currentQuestionIndex++;
    if (gameState.currentQuestionIndex >= questions.length) {
        showCompletion();
    } else {
        displayQuestion();
    }
}

function handleNo() {
    const noBtn = document.getElementById('no-btn');
    const reactionContainer = document.getElementById('reaction-container');
    const reactionImage = document.getElementById('reaction-image');
    const reactionText = document.getElementById('reaction-text');

    if (gameState.noClickCount < 3) {
        const reaction = catReactions[gameState.noClickCount];
        
        // Show reaction
        reactionContainer.classList.remove('hidden');
        reactionImage.src = reaction.gif;
        reactionText.textContent = reaction.text;

        // Animate button
        if (gameState.noClickCount === 0) {
            noBtn.classList.add('wobble');
        } else if (gameState.noClickCount === 1) {
            noBtn.classList.add('wobble-intense');
        } else if (gameState.noClickCount === 2) {
            noBtn.classList.add('fly-away');
            setTimeout(() => {
                noBtn.style.display = 'none';
            }, 1000);
        }

        gameState.noClickCount++;
    }
}

function showCompletion() {
    document.getElementById('qna-question').style.display = 'none';
    document.getElementById('qna-buttons').style.display = 'none';
    document.getElementById('reaction-container').classList.add('hidden');
    document.getElementById('qna-completion').classList.remove('hidden');

    const closeModalBtn = document.getElementById('close-modal-btn');
    closeModalBtn.addEventListener('click', closeQnA);
}

function closeQnA() {
    document.getElementById('qna-modal').classList.add('hidden');
    document.getElementById('qna-question').style.display = 'block';
    document.getElementById('qna-buttons').style.display = 'flex';
    document.getElementById('qna-completion').classList.add('hidden');
}
