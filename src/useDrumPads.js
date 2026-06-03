import { useEffect, useRef, useState } from 'react';
import { Howl, Howler } from 'howler';

// Конфигурация наших звуков
const PADS_CONFIG = [
    { id: 'kick',  label: 'KICK (1)',  file: 'kick.mp3',  volume: 1.0, color: '#ff4757', key: '1' },
    { id: 'snare', label: 'SNARE (2)', file: 'snare.mp3', volume: 0.9, color: '#ffa502', key: '2' },
    { id: 'hihat', label: 'HI-HAT (3)',file: 'hihat.mp3', volume: 0.7, color: '#2ed573', key: '3' },
    { id: 'clap',  label: 'CLAP (4)',  file: 'clap.mp3',  volume: 0.8, color: '#1e90ff', key: '4' },
];

export function useDrumPads() {
    // useRef, чтобы инстансы Howl создались ОДИН раз и жили всё время компонента
    const soundsRef = useRef({});
    const [volume, setVolume] = useState(0.8);
    const [activePads, setActivePads] = useState(new Set());

    // 1. Инициализация звуков и очистка при размонтировании
    useEffect(() => {
        PADS_CONFIG.forEach(({ id, file, volume }) => {
            soundsRef.current[id] = new Howl({
                src: [file],
                volume: volume,
                preload: true,
            });
        });

        // Cleanup: выгружаем звуки из памяти, когда компонент уничтожается
        return () => {
            Object.values(soundsRef.current).forEach(sound => sound.unload());
            soundsRef.current = {};
        };
    }, []);

    // 2. Синхронизация громкости с Howler
    useEffect(() => {
        Howler.volume(volume);
    }, [volume]);

    // 3. Функция воспроизведения + визуального отклика
    const playSound = (padId) => {
        const sound = soundsRef.current[padId];
        if (sound) {
            sound.play();

            // Добавляем пэд в список активных (для анимации)
            setActivePads(prev => new Set(prev).add(padId));

            // Убираем анимацию через 100мс
            setTimeout(() => {
                setActivePads(prev => {
                    const next = new Set(prev);
                    next.delete(padId);
                    return next;
                });
            }, 100);
        }
    };

    // 4. Обработчик клавиатуры
    useEffect(() => {
        const handleKeyDown = (e) => {
            const pad = PADS_CONFIG.find(p => p.key === e.key);
            if (pad) playSound(pad.id);
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []); // playSound стабилен, так как использует useRef

    return {
        pads: PADS_CONFIG,
        activePads,
        volume,
        setVolume,
        playSound,
    };
}
