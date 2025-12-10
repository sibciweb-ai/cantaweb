import React, { createContext, useContext, useState, useRef, useEffect } from 'react';

const AudioContext = createContext();

export const useAudio = () => useContext(AudioContext);

const STREAM_URL = 'https://admin-cantaguarico.sibciguarico.online/cantaguarico';

export const AudioProvider = ({ children }) => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [volume, setVolume] = useState(1);
    const [isMuted, setIsMuted] = useState(false);
    const audioRef = useRef(new Audio(STREAM_URL));

    useEffect(() => {
        const audio = audioRef.current;
        audio.preload = "auto";

        const handleError = (e) => {
            console.error("Error en el stream de audio:", e);
            setIsPlaying(false);
        };

        audio.addEventListener('error', handleError);

        return () => {
            audio.removeEventListener('error', handleError);
            audio.pause();
            audio.src = '';
        };
    }, []);

    useEffect(() => {
        audioRef.current.volume = isMuted ? 0 : volume;
    }, [volume, isMuted]);

    const togglePlay = () => {
        if (isPlaying) {
            audioRef.current.pause();
            // Reset src to stop buffering
            audioRef.current.src = '';
            setIsPlaying(false);
        } else {
            // Cache busting to force latest stream
            const timestamp = new Date().getTime();
            audioRef.current.src = `${STREAM_URL}?t=${timestamp}`;
            audioRef.current.load();
            const playPromise = audioRef.current.play();

            if (playPromise !== undefined) {
                playPromise
                    .then(() => {
                        setIsPlaying(true);
                    })
                    .catch(e => {
                        console.error("Fallo en la reproducción:", e);
                        setIsPlaying(false);
                    });
            }
        }
    };

    const toggleMute = () => setIsMuted(!isMuted);

    const value = {
        isPlaying,
        volume,
        isMuted,
        setVolume,
        togglePlay,
        toggleMute
    };

    return (
        <AudioContext.Provider value={value}>
            {children}
        </AudioContext.Provider>
    );
};
