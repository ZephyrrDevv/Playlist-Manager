const totalSong = document.getElementById("totalSong");
const currentSong = document.getElementById("currentSong");
const songTitle = document.getElementById("songTitle");
const ArtistName = document.getElementById("ArtistName");
const addSongBtn = document.getElementById("addSongBtn");
const unshiftBtn = document.getElementById("unshiftBtn");
const removeLastSongBtn = document.getElementById("popBtn");
const removeFirstSongBtn = document.getElementById("shiftBtn");
const removeSongBtn = document.getElementById("spliceBtn");
const findSongBtn = document.getElementById("indexOfBtn");
const findSong = document.getElementById("findSongInput");
const playingSong = document.getElementById("playingSong");
const currentPosition = document.getElementById("currentPosition");
const playListContainer = document.querySelector(".cards");

findSongBtn.onclick = () => {
  findSong.style.display === "none"
    ? (findSong.style.display = "block")
    : (findSong.style.display = "none");
};

const playList = [];

function addAllSong() {
  let song = songTitle.value;
  let artist = ArtistName.value;
  if (song.trim() === "" || artist.trim() === "")
    return alert("Input a Valid Song or Artist");
  playList.push({ song: song, artist: artist });
  songTitle.value = "";
  ArtistName.value = "";

  renderSongUI();
}

function addToStart() {
  let song = songTitle.value;
  let artist = ArtistName.value;
  if (song.trim() === "" || artist.trim() === "")
    return alert("Input a Valid Song or Artist");
  playList.unshift({ song: song, artist: artist });
  songTitle.value = "";
  ArtistName.value = "";

  renderSongUI();
}

function removeLastSong() {
  if (playList.length === 0) {
    return alert("This playList is empty");
  } else {
    playList.pop();
    renderSongUI();
  }
}

function removeFirstSong() {
  if (playList.length === 0) {
    return alert("This playList is empty");
  } else {
    playList.shift();
    renderSongUI();
  }
}

function removeSong() {
  if (playList.length === 0) return alert("This playList is empty");
  let searchSong = findSong.value;

  let index = playList.findIndex(
    (item) =>
      item.song.toLowerCase().trim() === searchSong.toLowerCase().trim(),
  );
  if (index === -1) return alert("Song not found in playlist");
  playList.splice(index, 1);

  renderSongUI();
}

function findSongPosition() {
  let searchSong = findSong.value;
  let index = playList.findIndex(
    (item) =>
      item.song.toLowerCase().trim() === searchSong.toLowerCase().trim(),
  );
  if (index === -1) return alert("Song not found in playlist");
  playingSong.textContent = searchSong;
  currentPosition.textContent = index + 1;
}

function renderSongUI() {
  playListContainer.innerHTML = "";
  totalSong.textContent = playList.length;
  for (let i = 0; i < playList.length; i++) {
    let avatar = playList[i].song.slice(0, 2).toUpperCase();
    currentSong.textContent = playList.length > 0 ? 1 : "-";
    playListContainer.innerHTML += `
    <div class="card ${i === 0 ? "active" : " "}">
            <div class="no_song">
              <p class="songNumber">${i === 0 ? '<i class="ti ti-volume"></i>' : i + 1}</i></p>
              <div class="avatar">${avatar}</div>
              <p class="songTitle">${playList[i].song}<span class="artist">${playList[i].artist}</span>
              </p>
            </div>

            <div class="cancel">
              <button class="cancelBtn" data-index="${i}"><i class="ti ti-x"></i></button>
            </div>
          </div>
    `;
  }
}

playListContainer.addEventListener("click", function (e) {
  let btn = e.target.closest(".cancelBtn");
  if (btn) {
    let index = btn.dataset.index;
    playList.splice(index, 1);
    renderSongUI();
  }
});

addSongBtn.addEventListener("click", addAllSong);
unshiftBtn.addEventListener("click", addToStart);
removeLastSongBtn.addEventListener("click", removeLastSong);
removeFirstSongBtn.addEventListener("click", removeFirstSong);
removeSongBtn.addEventListener("click", removeSong);
findSongBtn.addEventListener("click", findSongPosition);
