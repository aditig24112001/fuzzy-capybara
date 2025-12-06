// Clean main.js — navigation, music player, envelope letter, and Q&A
// Keeps behavior simple and robust for the static site.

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
  'assets/music/kyon.mp3'
];

const questions = [
  'Do you still love me? 💕',
  'Can you forgive me? 🥺',
  'Will you always be there for me? 💞',
  'Do you believe in us? ✨',
  'Can we make this work? 🌹'
];

// External cat GIF URLs (displayed after YES clicks)
const catGifs = [
  'https://media.giphy.com/media/JIX9t2j0ZTN9S/giphy.gif',
  'https://media.giphy.com/media/mlvseq9yvZhba/giphy.gif',
  'https://media.giphy.com/media/ND6xkVPaj8tHO/giphy.gif',
  'https://media.giphy.com/media/13borq7Zo2kulO/giphy.gif',
  'https://media.giphy.com/media/3oriO0OEd9QIDdllqo/giphy.gif'
];

const state = {
  currentSongIndex: 0,
  isPlaying: false,
  currentQuestionIndex: 0
};

document.addEventListener('DOMContentLoaded', () => {
  initializeNavigation();
  initializeMusic();
  initializeLetter();
  initializeQnA();
  setupAudioPlayer();
});

function initializeNavigation() {
  const navBtns = document.querySelectorAll('.nav-btn');
  const views = document.querySelectorAll('.view');
  navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-view');
      navBtns.forEach(b => b.classList.remove('active'));
      views.forEach(v => v.classList.remove('active'));
      btn.classList.add('active');
      const el = document.getElementById(`${target}-view`);
      if (el) el.classList.add('active');
    });
  });
  if (navBtns.length) navBtns[0].classList.add('active');
}

function initializeMusic() {
  const magic = document.getElementById('magic-btn');
  const play = document.getElementById('play-btn');
  const pause = document.getElementById('pause-btn');
  const next = document.getElementById('next-btn');

  if (magic) magic.addEventListener('click', playShuffle);
  if (play) play.addEventListener('click', () => document.getElementById('audio-player')?.play());
  if (pause) pause.addEventListener('click', () => document.getElementById('audio-player')?.pause());
  if (next) next.addEventListener('click', playShuffle);
}

function playShuffle() {
  if (!songUrls || songUrls.length === 0) {
    alert('No songs found in assets/music/');
    return;
  }
  state.currentSongIndex = Math.floor(Math.random() * songUrls.length);
  const audio = document.getElementById('audio-player');
  const display = document.getElementById('current-song');
  if (audio) {
    audio.src = songUrls[state.currentSongIndex];
    audio.play().catch(() => {});
    state.isPlaying = true;
  }
  if (display) display.textContent = `Now Playing: ${getFilename(songUrls[state.currentSongIndex])}`;
}

function setupAudioPlayer() {
  const audio = document.getElementById('audio-player');
  if (!audio) return;
  audio.addEventListener('ended', () => { state.isPlaying = false; });
}

function getFilename(path) { return path.split('/').pop(); }

function initializeLetter() {
  const envelope = document.getElementById('envelope');
  const envelopeFront = document.querySelector('.envelope-front');
  const letterContent = document.getElementById('letter-content');
  const closeBtn = document.getElementById('close-letter-btn');
  if (!envelope) return;
  envelope.addEventListener('click', () => {
    envelopeFront?.classList.toggle('open');
    letterContent?.classList.toggle('hidden');
  });
  closeBtn?.addEventListener('click', () => {
    envelopeFront?.classList.remove('open');
    letterContent?.classList.add('hidden');
  });
}

function initializeQnA() {
  document.getElementById('yes-btn')?.addEventListener('click', () => {
    // show a cute cat GIF on YES
    showCatGif();
    state.currentQuestionIndex++;
    if (state.currentQuestionIndex >= questions.length) showCompletion(); else displayQuestion();
  });
  document.getElementById('no-btn')?.addEventListener('click', () => {
    state.currentQuestionIndex++;
    if (state.currentQuestionIndex >= questions.length) showCompletion(); else displayQuestion();
  });
  document.getElementById('start-qna-from-welcome')?.addEventListener('click', () => {
    state.currentQuestionIndex = 0;
    document.getElementById('qna-modal')?.classList.remove('hidden');
    displayQuestion();
  });
}

function showCatGif(duration = 2500) {
  try {
    const container = document.getElementById('cat-gif');
    const img = document.getElementById('cat-gif-img');
    if (!container || !img) return;
    const url = catGifs[Math.floor(Math.random() * catGifs.length)];
    img.src = url;
    container.classList.remove('hidden');
    // hide after duration
    setTimeout(() => {
      container.classList.add('hidden');
      img.src = '';
    }, duration);
  } catch (e) {
    console.warn('Could not show cat GIF', e);
  }
}

function displayQuestion() {
  const qDiv = document.getElementById('qna-question');
  if (!qDiv) return;
  if (state.currentQuestionIndex >= questions.length) { showCompletion(); return; }
  qDiv.textContent = questions[state.currentQuestionIndex];
  document.getElementById('qna-buttons')?.setAttribute('style', 'display:flex');
  document.getElementById('qna-question')?.setAttribute('style', 'display:block');
}

function showCompletion() {
  document.getElementById('qna-question')?.setAttribute('style', 'display:none');
  document.getElementById('qna-buttons')?.setAttribute('style', 'display:none');
  document.getElementById('qna-completion')?.classList.remove('hidden');
}
  // end of main.js
