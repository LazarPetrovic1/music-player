
import { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { Files } from '../components/Files';
import Animation from '../components/Animation';
import AudioPlayer from '../components/AudioPlayer';
import { blobify, circleVisualiser, FFT_SIZE, filter, getFiles, isWithinUserDir, sounds, WARNING } from '../utils';
import { AlertsContext } from '../AlertsContext';

const pathModule = window.require('path');
const os = window.require('os');
const { app } = window.require('@electron/remote');

let audioSource;
let analyser;
let x = 0;
let barHeight;

function LocalPlayer() {
  const { addAlert } = useContext(AlertsContext)
  const audio = useRef(null);
  const [activeSong, setActiveSong] = useState(() => null);
  const [musicData, setMusicData] = useState(() => null);
  const [bufferLength, setBufferLength] = useState(() => null);
  const [isPlaying, setIsPlaying] = useState(() => null);
  const [duration, setDuration] = useState(() => 0);
  const [volume, setVolume] = useState(() => 0.5);
  const [elapsed, setElapsed] = useState(() => 0);
  const [isPaused, setIsPaused] = useState(() => true);
  const [path, setPath] = useState(() => app.getAppPath());
  const files = useMemo(() => path ? getFiles(path) : [], [path]);
  const [mediaFiles, setMediaFiles] = useState(() => files);
  const [searchString, setSearchString] = useState(() => '');
  const onBack = () => {
    const userDir = os.homedir();
    const nextPath = pathModule.dirname(path);
    if (pathModule.normalize(path) === pathModule.normalize(userDir)) return addAlert({ msg: WARNING });
    if (isWithinUserDir(nextPath)) setPath(nextPath);
    else addAlert({ msg: WARNING });
  }
  const onOpen = (folder) => {
    const fullPath = pathModule.join(path, folder);
    setPath(() => fullPath);
    setSearchString(() => '');
  }
  const filteredFiles = files.filter((s) => searchString.length === 0 ? true : s.name.includes(searchString));

  useEffect(() => {
    if (files.length !== mediaFiles.length) setMediaFiles(() => files);
    else setMediaFiles(() => files.filter(f => sounds.includes(f.name.split(".")[f.name.split(".").length - 1])))
    // eslint-disable-next-line
  }, [files]);

  const changeVolume = (val) => {
    const newVol = parseFloat(val);
    const audioMain = document.getElementById('audio');
    if (audioMain) { audioMain.volume = newVol; setVolume(newVol); }
  };

  useEffect(() => {
    function trackTime() {
      if (audio && audio.current && audio.current.currentTime && audio.current.duration) {
        setElapsed(() => audio.current?.currentTime ? Math.ceil(audio.current?.currentTime) : 0);
      }
    }
    const timeoutId = setInterval(trackTime, 250);
    return () => { clearInterval(timeoutId); }
    // eslint-disable-next-line
  }, [audio, audio.current, audio?.current?.currentTime]);

  function play(name) {
    const cel = document.getElementById('canvas');
    if (cel && cel?.style.filter !== filter) cel.style.filter = filter;
    if (files && Array.isArray(files)) {
      const file = files.find((medium) => medium.name.toLowerCase() === name.toLowerCase());
      if (file?.name !== isPlaying?.name) {
        if (audio.current && file) {
          const blob = blobify(file.fullPath)
          audio.current.src = URL.createObjectURL(blob);
          audio.current.preload = 'metadata';
          const audioCtx = new AudioContext();
          audio.current.load();
          audio.current.play();
          setIsPaused(() => false);
          setActiveSong(() => file.fullPath);
          const { volume } = audio.current;
          setVolume(() => volume);
          if (!audioSource) {
            audioSource = audioCtx.createMediaElementSource(audio.current);
            analyser = audioCtx.createAnalyser();
            audioSource.connect(analyser);
            analyser.connect(audioCtx.destination);
          }
          analyser.fftSize = FFT_SIZE;
          const bufferLength = analyser.frequencyBinCount;
          setBufferLength(() => bufferLength);
          const dataArray = new Uint8Array(bufferLength);
          setMusicData(() => dataArray);
        }
      }
    }
  }

  const handlePausing = () => {
    if (isPlaying && audio.current?.paused && audio.current?.currentTime) {
      // @ts-ignore
      audio.current.play(audio.current?.currentTime)
      setIsPaused(() => false);
    } else {
      audio.current?.pause();
      setIsPaused(() => true);
    }
  }
  
  const goTo = (val) => audio && audio.current && audio.current.currentTime && (audio.current.currentTime = val);
  const wind = (val) => audio && audio.current && audio.current.currentTime && (audio.current.currentTime += val);
  const stop = () => {
    audio.current?.pause();
    audio.current.currentTime = 0;
    setElapsed(() => 0);
    setIsPlaying(() => false);
    setIsPaused(() => true);
    setActiveSong(() => null)
  }

  const changeSong = (files, name, value) => {
    const fmap = files.map(f => f.name);
    const itemIndex = fmap.indexOf(name);
    if (value < 1 && itemIndex === 0) {
      play(files[files.length - 1].name);
      setIsPlaying(() => files[files.length - 1])
    }
    if (value > 1 && itemIndex === files.length - 1) {
      play(files[0].name);
      setIsPlaying(() => files[0])
    }
    else {
      play(files[itemIndex + value].name);
      setIsPlaying(files[itemIndex + value]);
    }
  }

  return (
    <div className="App">
      <div className="container full-page m-0 p-0">
        <div className="row p-0">
          <div className="col-4 vertical-rule p-0">
            <Files
              setIsPlaying={setIsPlaying}
              isPlaying={isPlaying}
              pause={handlePausing}
              play={play}
              onOpen={onOpen}
              onBack={onBack}
              files={filteredFiles}
              path={path}
              searchString={searchString}
              setSearchString={setSearchString}
              activeSong={activeSong}
            />
          </div>
          <div className="col-8 flex-grow position-relative p-0">
            <div style={{ flex: 1 }} className="controlholder">
              <Animation barHeight={barHeight} bufferLength={bufferLength} animation={circleVisualiser} analyser={analyser} x={x} dataArray={musicData} />
              <AudioPlayer volume={volume} changeVolume={changeVolume} goTo={goTo} setDuration={setDuration} isPaused={isPaused} setElapsed={setElapsed} elapsed={elapsed} duration={duration} changeSong={changeSong} isPlaying={isPlaying} files={mediaFiles} stop={stop} wind={wind} play={play} pause={handlePausing} ref={audio}></AudioPlayer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LocalPlayer;
