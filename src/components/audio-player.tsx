import React, { useState, useRef, useEffect } from "react"
import { IconVolume, IconVolumeOff } from "@tabler/icons-react"

export function AudioPlayer() {
    const [isPlaying, setIsPlaying] = useState(false)
    const audioRef = useRef<HTMLAudioElement | null>(null)

    const togglePlay = () => {
        if (!audioRef.current) return

        if (isPlaying) {
            audioRef.current.pause()
            setIsPlaying(false)
        } else {
            audioRef.current.play().then(() => {
                setIsPlaying(true)
            }).catch((err) => {
                console.error("Audio playback failed:", err)
            })
        }
    }

    // Try to handle user-interaction-triggered play if they click anywhere on page (optional, but button click is standard)
    useEffect(() => {
        // Create audio element if it doesn't exist
        if (!audioRef.current) {
            audioRef.current = new Audio("/audio.mp3")
            audioRef.current.loop = true
            audioRef.current.volume = 0.5 // Comfortable default volume
        }

        return () => {
            if (audioRef.current) {
                audioRef.current.pause()
            }
        }
    }, [])

    return (
        <>
            <style dangerouslySetInnerHTML={{ __html: `
                @keyframes eqBar1 {
                    0%, 100% { height: 4px; }
                    50% { height: 16px; }
                }
                @keyframes eqBar2 {
                    0%, 100% { height: 8px; }
                    50% { height: 12px; }
                }
                @keyframes eqBar3 {
                    0%, 100% { height: 6px; }
                    50% { height: 14px; }
                }
                .animate-eq1 { animation: eqBar1 0.8s ease-in-out infinite; }
                .animate-eq2 { animation: eqBar2 0.6s ease-in-out infinite; }
                .animate-eq3 { animation: eqBar3 0.7s ease-in-out infinite; }
            `}} />

            <button
                onClick={togglePlay}
                className="fixed bottom-6 right-6 z-[9999] flex items-center gap-2.5 px-4 py-3 rounded-full bg-white/90 border border-secondary/10 shadow-2xl backdrop-blur-md transition-all duration-300 hover:scale-105 active:scale-95 hover:bg-white text-secondary cursor-pointer select-none"
                aria-label={isPlaying ? "Mute music" : "Play music"}
            >
                {isPlaying ? (
                    <IconVolume strokeWidth={1.5} className="size-5 text-primary" />
                ) : (
                    <IconVolumeOff strokeWidth={1.5} className="size-5 text-tertiary" />
                )}
                
                <span className="text-xs font-semibold tracking-wider uppercase text-secondary">
                    {isPlaying ? "Música" : "Mutado"}
                </span>

                <div className="flex items-end gap-[3px] h-4.5 w-4 justify-center pb-[1px]">
                    <span className={`w-0.5 bg-primary rounded-full transition-all duration-300 ${isPlaying ? 'animate-eq1' : 'h-1.5'}`} />
                    <span className={`w-0.5 bg-primary rounded-full transition-all duration-300 ${isPlaying ? 'animate-eq2' : 'h-3'}`} />
                    <span className={`w-0.5 bg-primary rounded-full transition-all duration-300 ${isPlaying ? 'animate-eq3' : 'h-2'}`} />
                </div>
            </button>
        </>
    )
}
