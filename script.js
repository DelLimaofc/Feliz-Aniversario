// ======================
// LIGHTBOX PARA GALERIA
// ======================
const galleryImages = document.querySelectorAll('.gallery img');

galleryImages.forEach(img => {
    img.addEventListener('click', () => {
        const overlay = document.createElement('div');
        overlay.style.position = 'fixed';
        overlay.style.top = '0';
        overlay.style.left = '0';
        overlay.style.width = '100%';
        overlay.style.height = '100%';
        overlay.style.background = 'rgba(0,0,0,0.8)';
        overlay.style.display = 'flex';
        overlay.style.justifyContent = 'center';
        overlay.style.alignItems = 'center';
        overlay.style.cursor = 'pointer';
        overlay.style.zIndex = '1000';

        const bigImg = document.createElement('img');
        bigImg.src = img.src;
        bigImg.style.maxWidth = '90%';
        bigImg.style.maxHeight = '90%';
        bigImg.style.borderRadius = '15px';
        bigImg.style.boxShadow = '0 0 30px rgba(255,255,255,0.5)';

        overlay.appendChild(bigImg);
        document.body.appendChild(overlay);

        overlay.addEventListener('click', () => {
            document.body.removeChild(overlay);
        });
    });
});

// ======================
// PLAYLIST ESTILO SPOTIFY
// ======================
const spotifyTracks = [
  {
    title: "Love Songs",
    artist: "Kaash Paige",
    spotifyUrl: "https://open.spotify.com/intl-pt/track/6qL5UWxRSQYml9O99ozoLv?si=8969ca38e90444be"
  },
  {
    title: "La lecon particuliere",
    artist: "Fironn",
    spotifyUrl: "https://open.spotify.com/intl-pt/track/75JWDTMUQabzlTvr2B1uRv?si=ecfad3638ab24dc3"
  },
  {
    title: "How They Fall",
    artist: "Sophie Fetokaki",
    spotifyUrl: "https://open.spotify.com/intl-pt/track/1Ekk2q2GJSlGylIAWyPORo?si=f3183b50b71047da"
  },
  {
    title: "Something About You",
    artist: "Eyedress, Dent May",
    spotifyUrl: "https://open.spotify.com/intl-pt/track/6RiiSy9GzSwiyDEJDiMuKe?si=d755281b436b462b"
  },
  {
    title: "The less I know the better",
    artist: "Tame Impala",
    spotifyUrl: "https://open.spotify.com/intl-pt/track/6K4t31amVTZDgR3sKmwUJJ?si=ceb5147cd79d4986"
  },
  {
    title: "Come a little closer",
    artist: "Cage The Elephant",
    spotifyUrl: "https://open.spotify.com/intl-pt/track/7oWbeO9v3Cfs900q7JhLAs?si=a17c952398b54bd5"
  },
  {
    title: "Blue Hair",
    artist: "Tv Girl",
    spotifyUrl: "https://open.spotify.com/intl-pt/track/39sDitIeCMrVX2QyXHY46t?si=c4aa65c8f88948ae"
  },
  {
    title: "Brooklyn Baby",
    artist: "Lana Del Rey",
    spotifyUrl: "https://open.spotify.com/intl-pt/track/1NZs6n6hl8UuMaX0UC0YTz?si=4fd8810bf73749f5"
  },
  {
    title: "Little Dark Age",
    artist: "MGMT",
    spotifyUrl: "https://open.spotify.com/intl-pt/track/2Y0iGXY6m6immVb2ktbseM?si=96f8bfb6d45a4ce9"
  },
  {
    title: "Pumped Up Kicks",
    artist: "Foster The People",
    spotifyUrl: "https://open.spotify.com/intl-pt/track/7w87IxuO7BDcJ3YUqCyMTT?si=fb69c7f2475240ed"
  },
  {
    title: "Alien blues",
    artist: "Vundabar",
    spotifyUrl: "https://open.spotify.com/intl-pt/track/11iIikXxC6NP0Ma8vMD27x?si=1ba9b34681194189"
  }
];

// Renderização da playlist
function renderPlaylist() {
  const playlistContainer = document.getElementById("playlist");
  playlistContainer.innerHTML = "";

  spotifyTracks.forEach(track => {
    const trackElement = document.createElement("div");
    trackElement.classList.add("track");

    trackElement.innerHTML = `
      <div class="track-info">
        <h3>${track.title}</h3>
        <p>${track.artist}</p>
        <a href="${track.spotifyUrl}" target="_blank" class="btn-play">Ouvir no Spotify</a>
      </div>
    `;

    playlistContainer.appendChild(trackElement);
  });
}

// Chamar a função para renderizar
document.addEventListener("DOMContentLoaded", renderPlaylist);


// o resto do código de renderização permanece igual

// ======================
// CONFETES ANIMADOS (EXEMPLO) 
// ======================
function createConfetti() {
    const confetti = document.createElement('div');
    confetti.style.position = 'fixed';
    confetti.style.width = '10px';
    confetti.style.height = '10px';
}
