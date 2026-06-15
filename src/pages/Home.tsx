import { useRadioEngine } from '@/hooks/useRadioEngine';
import { RadioBody } from '@/components/RadioBody';
import { FrequencyDial } from '@/components/FrequencyDial';
import { TuningKnob } from '@/components/TuningKnob';
import { VolumeKnob } from '@/components/VolumeKnob';
import { PowerSwitch } from '@/components/PowerSwitch';
import { BandSwitch } from '@/components/BandSwitch';
import { SignalIndicator } from '@/components/SignalIndicator';
import { StationLabel } from '@/components/StationLabel';

export default function Home() {
  const { state, setPower, setFrequency, setVolume, setBand } = useRadioEngine();

  return (
    <div className="radio-container">
      <RadioBody isPowered={state.isPowered}>
        <div className="flex flex-col h-full">
          <div className="flex-none mb-6">
            <FrequencyDial
              frequency={state.currentFrequency}
              band={state.band}
              isPowered={state.isPowered}
              signalStrength={state.signalStrength}
            />
          </div>

          <div className="flex-none mb-6">
            <div className="flex justify-center">
              <StationLabel
                station={state.currentStation}
                signalStrength={state.signalStrength}
                isPowered={state.isPowered}
              />
            </div>
          </div>

          <div className="flex-1 flex items-end justify-between px-4">
            <div className="flex flex-col items-center gap-8">
              <PowerSwitch
                isPowered={state.isPowered}
                onToggle={() => setPower(!state.isPowered)}
              />
              <VolumeKnob
                volume={state.volume}
                isPowered={state.isPowered}
                onVolumeChange={setVolume}
              />
            </div>

            <div className="flex flex-col items-center">
              <TuningKnob
                frequency={state.currentFrequency}
                band={state.band}
                isPowered={state.isPowered}
                onFrequencyChange={setFrequency}
              />
            </div>

            <div className="flex flex-col items-center gap-8">
              <BandSwitch
                band={state.band}
                isPowered={state.isPowered}
                onBandChange={setBand}
              />
              <SignalIndicator
                strength={state.signalStrength}
                isPowered={state.isPowered}
              />
            </div>
          </div>
        </div>
      </RadioBody>

      <div className="mt-8 text-center">
        <p
          className="text-sm opacity-60"
          style={{
            fontFamily: "'Roboto Mono', monospace",
            color: '#B8860B',
          }}
        >
          点击电源开机，拖拽旋钮调台
        </p>
      </div>

      <div className="noise-overlay" />
    </div>
  );
}
