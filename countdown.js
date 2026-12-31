// Target tanggal acara (ubah sesuai tanggal pernikahan yang diinginkan)
const targetDate = new Date('2027-06-20T09:00:00+07:00').getTime();

const countdownEl = document.getElementById('countdown');

function renderCountdown() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance <= 0) {
        countdownEl.innerHTML = '<div class="simply-section"><span class="simply-word">Acara telah dimulai</span></div>';
        clearInterval(timer);
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    countdownEl.innerHTML = `
        <div class="simply-section">
            <div>
                <span class="simply-amount">${days}</span>
                <span class="simply-word">hari</span>
            </div>
        </div>
        <div class="simply-section">
            <div>
                <span class="simply-amount">${hours}</span>
                <span class="simply-word">jam</span>
            </div>
        </div>
        <div class="simply-section">
            <div>
                <span class="simply-amount">${minutes}</span>
                <span class="simply-word">menit</span>
            </div>
        </div>
        <div class="simply-section">
            <div>
                <span class="simply-amount">${seconds}</span>
                <span class="simply-word">detik</span>
            </div>
        </div>
    `;
}

renderCountdown();
const timer = setInterval(renderCountdown, 1000);
