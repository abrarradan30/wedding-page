// Scroll lock & Audio control
const rootElement = document.querySelector(':root');
const audioIconWrapper = document.querySelector('.audio-icon-wrapper');
const audioIcon = document.querySelector('.audio-icon-wrapper i');
const song = document.querySelector('#song');
let isPlaying = false;

function disableScroll() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollLeft = window.pageXOffset || document.documentElement.scrollLeft;

    window.onscroll = function () {
        window.scrollTo(scrollTop, scrollLeft);
    };

    rootElement.style.scrollBehavior = 'auto';
}

function enableScroll() {
    window.onscroll = function () { };
    rootElement.style.scrollBehavior = 'smooth';
    playAudio();
}

function playAudio() {
    song.volume = 0.5;
    audioIconWrapper.style.display = 'flex';
    song.play().then(() => {
        isPlaying = true;
    }).catch(() => {
        isPlaying = false;
    });
}

audioIconWrapper.onclick = function () {
    if (isPlaying) {
        song.pause();
        audioIcon.classList.remove('bi-disc');
        audioIcon.classList.add('bi-pause-circle');
    } else {
        song.play();
        audioIcon.classList.add('bi-disc');
        audioIcon.classList.remove('bi-pause-circle');
    }
    isPlaying = !isPlaying;
};

disableScroll();

// Dynamic guest name from URL parameter (?n=Nama+Tamu&p=Bapak)
const urlParams = new URLSearchParams(window.location.search);
const nama = urlParams.get('n') || '';
const pronoun = urlParams.get('p') || 'Bapak/Ibu/Saudara/i';
const namaContainer = document.querySelector('.hero h4 span');

if (namaContainer) {
    namaContainer.innerText = `${pronoun} ${nama},`.replace(/ ,$/, ',');
}

const inputNama = document.querySelector('#nama');
if (inputNama && nama) {
    inputNama.value = nama;
}

// RSVP form submit handler (sementara client-side)
const rsvpForm = document.querySelector('#my-form');
if (rsvpForm) {
    rsvpForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const guestName = inputNama ? inputNama.value.trim() : '';
        const statusSelect = document.querySelector('#status');
        const status = statusSelect ? statusSelect.value : '';

        if (!status || status === 'Pilih salah satu') {
            alert('Silakan pilih status kehadiran terlebih dahulu.');
            return;
        }

        alert(`Terima kasih${guestName ? ', ' + guestName : ''}! Konfirmasi kehadiran Anda (${status}) telah dicatat.`);
        rsvpForm.reset();
        if (inputNama && nama) {
            inputNama.value = nama;
        }
    });
}
