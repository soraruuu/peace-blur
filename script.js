const videoElement = document.getElementById('webcam');
const statusElement = document.getElementById('status');
const captureBtn = document.getElementById('btn-capture');

// Logika Deteksi Dua Jari (Peace Sign)
function deteksiDuaJari(landmarks) {
    const INDEX_TIP = 8;   
    const MIDDLE_TIP = 12; 
    const RING_TIP = 16;   
    const PINKY_TIP = 20;  

    const INDEX_PIP = 6;
    const MIDDLE_PIP = 10;
    const RING_PIP = 14;
    const PINKY_PIP = 18;

    const telunjukTegak = landmarks[INDEX_TIP].y < landmarks[INDEX_PIP].y;
    const tengahTegak = landmarks[MIDDLE_TIP].y < landmarks[MIDDLE_PIP].y;
    const manisDitekuk = landmarks[RING_TIP].y > landmarks[RING_PIP].y;
    const kelingkingDitekuk = landmarks[PINKY_TIP].y > landmarks[PINKY_PIP].y;

    return (telunjukTegak && tengahTegak && manisDitekuk && kelingkingDitekuk);
}

// Hasil Deteksi Kamera
function onResults(results) {
    if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
        let deteksiGesture = false;

        for (const landmarks of results.multiHandLandmarks) {
            if (deteksiDuaJari(landmarks)) {
                deteksiGesture = true;
                break;
            }
        }

        if (deteksiGesture) {
            videoElement.classList.add('efek-blur');
            statusElement.innerHTML = "✌️ Peace Sign Detected! Blurring...";
            statusElement.style.background = "rgba(255, 71, 87, 0.25)";
            statusElement.style.borderColor = "rgba(255, 71, 87, 0.4)";
        } else {
            videoElement.classList.remove('efek-blur');
            statusElement.innerHTML = "📸 System Ready";
            statusElement.style.background = "rgba(255, 255, 255, 0.1)";
            statusElement.style.borderColor = "rgba(255, 255, 255, 0.2)";
        }
    } else {
        videoElement.classList.remove('efek-blur');
        statusElement.innerHTML = "👋 Angkat tangan untuk mendeteksi...";
        statusElement.style.background = "rgba(255, 255, 255, 0.1)";
        statusElement.style.borderColor = "rgba(255, 255, 255, 0.2)";
    }
}

// Konfigurasi MediaPipe Hands
const hands = new Hands({
    locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`
});

hands.setOptions({
    maxNumHands: 1,
    modelComplexity: 1,
    minDetectionConfidence: 0.6,
    minTrackingConfidence: 0.6
});

hands.onResults(onResults);

// Menjalankan Kamera dengan Resolusi HD
const camera = new Camera(videoElement, {
    onFrame: async () => {
        await hands.send({ image: videoElement });
    },
    width: 1280,
    height: 720
});

camera.start();

// Fungsi Klik Tombol Shutter (Mock Capture)
captureBtn.addEventListener('click', () => {
    statusElement.innerHTML = "⚡ CAPTURED!";
    setTimeout(() => {
        statusElement.innerHTML = "📸 System Ready";
    }, 1000);
});