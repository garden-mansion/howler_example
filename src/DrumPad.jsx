import { useDrumPads } from './useDrumPads';
import './DrumPad.css';

function DrumPad() {
    const { pads, activePads, volume, setVolume, playSound } = useDrumPads();

    return (
        <div className="drum-pad-app">
            <h1>🎧 React Drum Pad</h1>
            <p className="subtitle">
                Кликайте по пэдам или нажимайте клавиши <kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> <kbd>4</kbd>
            </p>

            <div className="pad-container">
                {pads.map(pad => (
                    <button
                        key={pad.id}
                        className={`pad ${activePads.has(pad.id) ? 'active' : ''}`}
                        style={{ backgroundColor: pad.color }}
                        onClick={() => playSound(pad.id)}
                    >
                        {pad.label}
                    </button>
                ))}
            </div>

            <div className="volume-control">
                <span>🔈</span>
                <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={volume}
                    onChange={(e) => setVolume(parseFloat(e.target.value))}
                />
                <span>🔊</span>
                <span className="volume-value">{Math.round(volume * 100)}%</span>
            </div>
        </div>
    );
}

export default DrumPad;
