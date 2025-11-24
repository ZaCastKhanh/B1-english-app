class SpeechManager {
    constructor() {
        this.synth = window.speechSynthesis;
        this.recognition = null;
        this.isListening = false;

        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            this.recognition = new SpeechRecognition();
            this.recognition.lang = 'en-US';
            this.recognition.interimResults = false;
            this.recognition.maxAlternatives = 1;
        } else {
            console.warn("Speech Recognition not supported in this browser.");
        }
    }

    speak(text, callback) {
        if (this.synth.speaking) {
            console.error('speechSynthesis.speaking');
            return;
        }
        if (text !== '') {
            const utterThis = new SpeechSynthesisUtterance(text);
            utterThis.onend = function (event) {
                if (callback) callback();
            };
            utterThis.onerror = function (event) {
                console.error('SpeechSynthesisUtterance.onerror');
            };
            // Try to select an English voice
            const voices = this.synth.getVoices();
            const enVoice = voices.find(v => v.lang.includes('en-US') || v.lang.includes('en-GB'));
            if (enVoice) utterThis.voice = enVoice;

            utterThis.pitch = 1;
            utterThis.rate = 0.9;
            this.synth.speak(utterThis);
        }
    }

    listen(onResult, onError) {
        if (!this.recognition) {
            if (onError) onError("Browser not supported");
            return;
        }

        if (this.isListening) {
            this.recognition.stop();
            this.isListening = false;
            return;
        }

        this.recognition.start();
        this.isListening = true;

        this.recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            this.isListening = false;
            if (onResult) onResult(transcript);
        };

        this.recognition.onspeechend = () => {
            this.recognition.stop();
            this.isListening = false;
        };

        this.recognition.onerror = (event) => {
            this.isListening = false;
            if (onError) onError(event.error);
        };
    }
}
