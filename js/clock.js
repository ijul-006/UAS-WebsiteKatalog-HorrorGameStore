function showTime() {
    const now = new Date();

    const hari = [
        "Minggu", "Senin", "Selasa", "Rabu",
        "Kamis", "Jumat", "Sabtu"
    ];

    const dayName = hari[now.getDay()];
    const date = now.getDate().toString().padStart(2, '0');
    const month = (now.getMonth() + 1).toString().padStart(2, '0');
    const year = now.getFullYear();

    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const seconds = now.getSeconds().toString().padStart(2, '0');

    const fullTime =
        `${dayName}, ${date}-${month}-${year} | ${hours}:${minutes}:${seconds}`;

    const clockElements = document.querySelectorAll(".clock");
    clockElements.forEach(el => el.innerHTML = fullTime);

    setTimeout(showTime, 1000);
}