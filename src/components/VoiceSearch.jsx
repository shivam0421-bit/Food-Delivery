import { useEffect, useRef, useState } from 'react';
import { FiMic, FiMicOff } from 'react-icons/fi';

export const VoiceSearch = ({ onResult }) => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const recognitionRef = useRef(null);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-IN';
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onresult = (event) => {
      const result = event.results[0][0].transcript;
      setTranscript(result);
      onResult?.(result);
    };

    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
    recognitionRef.current = recognition;
  }, [onResult]);

  const toggleListening = () => {
    if (!recognitionRef.current) return;
    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }
    recognitionRef.current.start();
    setIsListening(true);
  };

  return (
    <div className="flex flex-col gap-2">
      <button type="button" onClick={toggleListening} className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${isListening ? 'bg-rose-500 text-white' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'}`}>
        {isListening ? <FiMicOff /> : <FiMic />} {isListening ? 'Listening...' : 'Voice search'}
      </button>
      {transcript && <p className="text-sm text-slate-500 dark:text-slate-400">You said: {transcript}</p>}
    </div>
  );
};
