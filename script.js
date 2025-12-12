const qrFormEl = document.getElementById("qrForm");
const qrContainer = document.getElementById("qrContainer");
const qrCodeImgEl = document.getElementById("qrCodeImg");

qrFormEl.addEventListener("submit", (e) => {
    e.preventDefault();

    const formData = new FormData(qrFormEl);
    const qrText = formData.get("qrText");
    const qrSize = formData.get("qrSize");

    // Set the QR image URL
    qrCodeImgEl.src =
        `https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(qrText)}&size=${qrSize}x${qrSize}`;

    // Show the hidden QR container
    qrContainer.classList.add("show");
});
