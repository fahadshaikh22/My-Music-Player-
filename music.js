


const songs = [

  { songName: "Dil Ke Jharokhe Mein", filePath: "songs/1.mp3", coverPath: "covers/1.jpg", artist: "Mohd. Rafi" },

  { songName: "Pardesiya", filePath: "songs/2.mp3", coverPath: "covers/2.jpg", artist: "Sonu Nigam And Krishnakali Saha" },

  { songName: "Dil Pe Chalai Churiya", filePath: "songs/3.mp3", coverPath: "covers/3.jpg", artist: "Sonu Nigam" },

  { songName: "Uparwala Apne Saath Hai", filePath: "songs/4.mp3", coverPath: "covers/4.jpg", artist: "Kumar Sanu" },

  { songName: "Khuda Jaane", filePath: "songs/5.mp3", coverPath: "covers/5.jpg", artist: "KK And Shilpa Rao" },

  { songName: "Janaab-E-Aali", filePath: "songs/6.mp3", coverPath: "covers/6.jpg", artist: "Sachet Tandon And Saaj Bhatt" },

  { songName: "Sher Khul Gaye", filePath: "songs/7.mp3", coverPath: "covers/7.jpg", artist: "Benny Dayal, Shilpa Rao, Vishal And Sheykhar" },

  { songName: "Supari Phutali", filePath: "songs/8.mp3", coverPath: "covers/8.jpg", artist: "Sonu Nigam, Jaanvee Prabhu Arora, Sandeep Ubale" },

  { songName: "Te Amo", filePath: "songs/9.mp3", coverPath: "covers/9.jpg", artist: "Ash King, Sunidhi Chauhan" },

  { songName: "Ek Main Hoon Ek Tu Hai Chahte Hain Aaja Ve Mahi Ve Soniya", filePath: "songs/10.mp3", coverPath: "covers/10.jpg", artist: "Alka Yagnik And Udit Narayan" },

  { songName: "Zara Dekh Mera Deewanapan", filePath: "songs/11.mp3", coverPath: "covers/11.jpg", artist: "Udit Narayan And Alka Yagnik" },

  { songName: "Jamal Kudu", filePath: "songs/12.mp3", coverPath: "covers/12.jpg", artist: "Bobby Deol" },

  { songName: "Papa Meri Jaan", filePath: "songs/13.mp3", coverPath: "covers/13.jpg", artist: "Sonu Nigam" },

  { songName: "Ek Naya Aasman", filePath: "songs/14.mp3", coverPath: "covers/14.jpg", artist: "Kumar Sanu And Alka Yagnik" },

  { songName: "Galliyan", filePath: "songs/15.mp3", coverPath: "covers/15.jpg", artist: "Ankit Tiwari" },


];



const songListEl = document.getElementById('songList');

const albumArt = document.getElementById('albumArt');

const trackTitle = document.getElementById('trackTitle');

const trackSub = document.getElementById('trackSub');

const masterPlay = document.getElementById('masterPlay');

const prevBtn = document.getElementById('prevBtn');

const nextBtn = document.getElementById('nextBtn');

const myProgressBar = document.getElementById('myProgressBar');

const currentTimeEl = document.getElementById('currentTime');

const totalTimeEl = document.getElementById('totalTime');

const volumeBar = document.getElementById('volumeBar');

const equalizer = document.getElementById('equalizer');

const shuffleBtn = document.getElementById('shuffleBtn');

const loopBtn = document.getElementById('loopBtn');

const searchInput = document.getElementById('searchInput');

const countBadge = document.getElementById('countBadge');

const playlistSize = document.getElementById('playlistSize');

const togglePlaylist = document.getElementById('togglePlaylist');

const playlistPanel = document.getElementById('playlistPanel');

const toggleTheme = document.getElementById('toggleTheme');

const mobileFooter = document.getElementById('mobileFooter');

const mobileNow = document.getElementById('mobileNow');

const mPlay = document.getElementById('mPlay');

const mPrev = document.getElementById('mPrev');

const mNext = document.getElementById('mNext');




let audio = new Audio();

let currentIndex = 0;

let isPlaying = false;

let shuffle = false;

let loopMode = 0; 

let shuffledOrder = [];

let filteredIndices = songs.map((_,i)=>i); // search filter

let theme = localStorage.getItem('theme') || 'dark';




function applyTheme(){

  if(theme === 'light'){ document.body.classList.add('light'); toggleTheme.innerHTML = '<i class="fas fa-sun"></i>'; }

  else { document.body.classList.remove('light'); toggleTheme.innerHTML = '<i class="fas fa-moon"></i>'; }

}


applyTheme();

toggleTheme.addEventListener('click', ()=>{

  theme = theme === 'light' ? 'dark' : 'light';

  localStorage.setItem('theme', theme);

  applyTheme();

});




function renderList(){

  songListEl.innerHTML = '';

  filteredIndices.forEach((idx) => {

    const s = songs[idx];

    const div = document.createElement('div');

    div.className = 'songItem';

    div.dataset.index = idx;

    div.innerHTML = `

      <img src="${s.coverPath}" onerror="this.style.opacity=.25"/>

      <div class="songMeta">

        <div class="title">${s.songName}</div>

        <div class="sub">${s.artist}</div>

      </div>

      <div class="small"><span class="duration">—</span></div>

    `;

    div.addEventListener('click', ()=> playIndex(idx));

    songListEl.appendChild(div);

  });

  countBadge.innerText = filteredIndices.length;

  playlistSize.innerText = songs.length;

  

  updateListDurations();

}

renderList();




function updateListDurations(){

  document.querySelectorAll('.songItem').forEach(async (el)=>{

    const idx = parseInt(el.dataset.index);

    const temp = new Audio();

    temp.src = songs[idx].filePath;

    temp.addEventListener('loadedmetadata', ()=>{

      const d = formatTime(temp.duration);

      el.querySelector('.duration').innerText = d;

    }, { once:true });


  

  });

}




function formatTime(seconds){

  if(!seconds || isNaN(seconds)) return '0:00';

  const m = Math.floor(seconds/60);

  const s = Math.floor(seconds%60).toString().padStart(2,'0');

  return `${m}:${s}`;

}

function setActiveListItem(){

  document.querySelectorAll('.songItem').forEach(el=>{

    el.classList.toggle('active', parseInt(el.dataset.index) === currentIndex);

  });

}




function getNextIndex(){

  if(shuffle){

    if(shuffledOrder.length === 0) shuffledOrder = createShuffledArray(filteredIndices);

    return shuffledOrder.shift();

  } else {

    return currentIndex + 1 < filteredIndices.length ? filteredIndices.indexOf(currentIndex) === -1 ? currentIndex+1 : filteredIndices[(filteredIndices.indexOf(currentIndex)+1)%filteredIndices.length] : 0;

  }

}

function createShuffledArray(indices){

  

  const arr = indices.slice();

  for(let i=arr.length-1;i>0;i--){

    const j = Math.floor(Math.random()*(i+1));

    [arr[i],arr[j]] = [arr[j],arr[i]];

  }

  

  return arr;

}




function loadTrack(idx){

  audio.src = songs[idx].filePath;

  audio.load();

  albumArt.src = songs[idx].coverPath;

  trackTitle.textContent = songs[idx].songName;

  trackSub.textContent = songs[idx].artist;

  mobileNow.textContent = songs[idx].songName;

  setActiveListItem();

}


function playIndex(idx){

  currentIndex = idx;

  loadTrack(currentIndex);

  audio.currentTime = 0;

  audio.play().catch(()=>{}); 

}


masterPlay.addEventListener('click', ()=>{

  if(!audio.src) { playIndex(filteredIndices[0] ?? 0); return; }

  if(audio.paused) audio.play();

  else audio.pause();

});

mPlay.addEventListener('click', ()=> masterPlay.click());


prevBtn.addEventListener('click', ()=>{

  if(shuffle){

    

    currentIndex = filteredIndices[Math.floor(Math.random()*filteredIndices.length)];

  } else {

    const pos = filteredIndices.indexOf(currentIndex);

    currentIndex = filteredIndices[(pos - 1 + filteredIndices.length) % filteredIndices.length];

  }

  loadTrack(currentIndex);

  audio.play();

});

mPrev.addEventListener('click', ()=> prevBtn.click());

nextBtn.addEventListener('click', ()=>{

  if(loopMode === 2){ audio.currentTime = 0; audio.play(); return; } // loop-one

  if(shuffle){

    currentIndex = filteredIndices[Math.floor(Math.random()*filteredIndices.length)];

  } else {

    const pos = filteredIndices.indexOf(currentIndex);

    currentIndex = filteredIndices[(pos + 1) % filteredIndices.length];

  }

  loadTrack(currentIndex);

  audio.play();

});

mNext.addEventListener('click', ()=> nextBtn.click());




audio.addEventListener('play', ()=>{

  isPlaying = true;

  masterPlay.innerHTML = '<i class="fas fa-pause"></i>';

  mPlay.innerHTML = '<i class="fas fa-pause"></i>';

  albumArt.classList.add('playing');

  equalizer.style.opacity = 1;

});

audio.addEventListener('pause', ()=>{

  isPlaying = false;

  masterPlay.innerHTML = '<i class="fas fa-play"></i>';

  mPlay.innerHTML = '<i class="fas fa-play"></i>';

  albumArt.classList.remove('playing');

  equalizer.style.opacity = 0.35;

});



audio.addEventListener('timeupdate', ()=>{

  const ct = audio.currentTime || 0;

  const dur = audio.duration || 0;

  currentTimeEl.textContent = formatTime(ct);

  totalTimeEl.textContent = formatTime(dur);

  if(dur) myProgressBar.value = Math.floor((ct/dur)*100);

});

myProgressBar.addEventListener('input', ()=> {

  if(!audio.duration) return;

  audio.currentTime = (myProgressBar.value/100)*audio.duration;

});




audio.addEventListener('ended', ()=>{

  if(loopMode === 2){

    audio.currentTime = 0; audio.play(); return;

  }

  if(loopMode === 1){

    

    const pos = filteredIndices.indexOf(currentIndex);

    currentIndex = filteredIndices[(pos + 1) % filteredIndices.length];

    loadTrack(currentIndex);

    audio.play();

    return;

  }



  const pos = filteredIndices.indexOf(currentIndex);

  if(pos === filteredIndices.length - 1){

    

    audio.pause(); audio.currentTime = 0;

  } else {

    currentIndex = filteredIndices[pos + 1];

    loadTrack(currentIndex);

    audio.play();

  }

});




volumeBar.addEventListener('input', ()=> audio.volume = volumeBar.value / 100);

audio.volume = volumeBar.value / 100;




shuffleBtn.addEventListener('click', ()=>{

  shuffle = !shuffle;

  shuffleBtn.classList.toggle('stateActive', shuffle);

  shuffledOrder = [];

});

document.getElementById('shuffleToggle').addEventListener('click', ()=> shuffleBtn.click());


loopBtn.addEventListener('click', ()=>{

  loopMode = (loopMode + 1) % 3;

  loopBtn.classList.remove('stateActive');

  loopBtn.innerHTML = loopMode === 0 ? '<i class="fas fa-redo"></i>' :

                   loopMode === 1 ? '<i class="fas fa-redo"></i>' :

                   '<i class="fas fa-redo fa-rotate-90"></i>';

  if(loopMode !== 0) loopBtn.classList.add('stateActive');

});

document.getElementById('loopToggle').addEventListener('click', ()=> loopBtn.click());




searchInput.addEventListener('input', (e)=>{

  const q = e.target.value.trim().toLowerCase();

  filteredIndices = songs.map((_,i)=>i).filter(i=>{

    const s = songs[i];

    return (s.songName + ' ' + s.artist).toLowerCase().includes(q);

  });

  renderList();
  

  if(filteredIndices.length) currentIndex = filteredIndices[0];

});



togglePlaylist.addEventListener ('click',() => {


  playlistPanel.classList.toggle('hidden');

});




window.addEventListener('resize', ()=> { 

  if(window.innerWidth <= 1000) mobileFooter.style.display = 'block';

  else mobileFooter.style.display = 'none';

});

if(window.innerWidth <= 1000) mobileFooter.style.display = 'block';




document.addEventListener('keydown', (e)=>{

  if(e.code === 'Space'){ e.preventDefault(); masterPlay.click(); }

  if(e.code === 'ArrowLeft') prevBtn.click();

  if(e.code === 'ArrowRight') nextBtn.click();

});




function renderList(){

  songListEl.innerHTML = '';

  filteredIndices.forEach(idx=>{

    const s = songs[idx];

    const row = document.createElement('div');

    row.className = 'songItem';

    row.dataset.index = idx;

    row.innerHTML = `

      <img src="${s.coverPath}" onerror="this.style.opacity=0.35"/>

      <div class="songMeta">

        <div class="title">${s.songName}</div>

        <div class="sub">${s.artist}</div>

      </div>

      <div class="small duration">—</div>

    `;

    row.addEventListener('click', ()=> playIndex(idx));

    songListEl.appendChild(row);

  });

  countBadge.textContent = filteredIndices.length;

  playlistSize.textContent = songs.length;

  

  document.querySelectorAll('.songItem').forEach(el=>{

    const idx = +el.dataset.index;

    const tmp = new Audio();

    tmp.src = songs[idx].filePath;

    tmp.addEventListener('loadedmetadata', ()=> {

      const dur = formatTime(tmp.duration);

      el.querySelector('.duration').textContent = dur;

    }, {once:true});

  });

  setActiveListItem();

}




renderList();




if(songs.length){

  currentIndex = 0;

  loadTrack(currentIndex);

  equalizer.style.opacity = 0.35; 

}




document.getElementById('clearQueue').addEventListener('click', ()=>{

  audio.pause(); audio.currentTime = 0;

  masterPlay.innerHTML = '<i class="fas fa-play"></i>';

  albumArt.classList.remove('playing');

  equalizer.style.opacity = 0.35;

});




document.addEventListener('keydown', (e)=> { if(e.key.toLowerCase() === 't') togglePlaylist.click(); });



