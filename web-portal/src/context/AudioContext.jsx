import React, { createContext, useContext, useState, useRef, useEffect } from 'react';

const AudioContext = createContext();

export const useAudio = () => useContext(AudioContext);

const STREAM_URL = 'https://admin-cantaguarico.sibciguarico.online/cantaguarico';

export const AudioProvider = ({ children }) => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [volume, setVolume] = useState(1);
    const [isMuted, setIsMuted] = useState(false);
    const audioRef = useRef(null);

    // Initialize Audio object only once
    useEffect(() => {
        audioRef.current = new Audio();
        audioRef.current.preload = "none"; // Don't preload until requested

        const handleEnded = () => setIsPlaying(false);
        const handleError = (e) => {
            console.error("Audio Error:", e);
            setIsPlaying(false);
        };

        audioRef.current.addEventListener('ended', handleEnded);
        audioRef.current.addEventListener('error', handleError);

        return () => {
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current.src = "";
                audioRef.current.removeEventListener('ended', handleEnded);
                audioRef.current.removeEventListener('error', handleError);
            }
        };
    }, []);

    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.volume = isMuted ? 0 : volume;
        }
    }, [volume, isMuted]);

    const togglePlay = async () => {
        if (!audioRef.current) return;

        if (isPlaying) {
            audioRef.current.pause();
            // We don't clear src immediately to allow quick resume if needed, 
            // but for live radio, we usually want to reconnect.
            // Let's clear it to stop buffering bandwidth.
            audioRef.current.src = "";
            setIsPlaying(false);
        } else {
            try {
                // Simple cache buster
                audioRef.current.src = `${STREAM_URL}?t=${Date.now()}`;
                // Note: .load() is called implicitly by setting src
                await audioRef.current.play();
                setIsPlaying(true);
            } catch (error) {
                console.error("Playback failed:", error);
                setIsPlaying(false);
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
