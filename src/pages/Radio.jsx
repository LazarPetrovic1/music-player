import { RadioBrowserApi, StationSearchType } from 'radio-browser-api'
import { useEffect, useState } from 'react';
import { languageDictionary, Mp3Icon, HaltRadioIcon, PlayRadioIcon, location } from '../utils';
import moment from 'moment';
import OnlineCheckWrapper from '../components/ConnectionWrapper'

function RadioPage() {
  const [currentTime, setCurrentTime] = useState(moment());
  const [stations, setStations] = useState(() => null);
  const [selectedStation, setSelectedStation] = useState(() => null);
  const style = { width: '100%' };
  const parent = { overflowY: "auto", maxHeight: "calc(100vh - 60px)" };
  useEffect(() => {
    const timer = setInterval(() => { setCurrentTime(moment()); }, 1000);
    return () => clearInterval(timer);
  }, []);
  useEffect(() => {
    let results;
    (async function() {
      const api = new RadioBrowserApi('My Radio App')
      api.setBaseUrl("https://de2.api.radio-browser.info");
      try {
        const res = await fetch('https://ipapi.co/json/');
        const data = await res.json();
        results = await data;
      } catch (e) {
        if (e) results = location;
      }
      // take the most dominant language of the land [index 0] and search the stations by it alone
      const language = languageDictionary[results.languages.split(",")[0]]
      const foundStations = await api.getStationsBy(StationSearchType.byCountryCodeExact, results.country_code);
      const domesticStations = foundStations.filter(stat => stat.language.includes(language))
      setStations(() => domesticStations);
    })();
    // eslint-disable-next-line
  }, []);
  const handleClick = (station) => {
    if (!selectedStation ||  selectedStation?.id !== station.id) setSelectedStation(() => station);
    if (window.currentAudio) window.currentAudio.pause();
    // Create and play new audio instance
    const audio = new Audio(station.urlResolved);
    audio.play().catch(e => console.error("Playback failed:", e));
    window.currentAudio = audio;
  }
  const stop = () => {
    if (window.currentAudio) {
      window.currentAudio.pause();
      window.currentAudio.currentTime = 0;
      window.currentAudio = null; // Clear reference
    }
  };
  return (
    <div className="container full-page m-0 p-0">
      <div className="row p-0">
        <div className="col-4 vertical-rule p-0">
          <div style={parent}>
            <table className="table" style={style}>
              <tbody>
                {stations && stations.map(stat => (
                  <tr key={stat.id} className="clickable" style={{ userSelect: "none", background: selectedStation?.id === stat.id ? "#555" : "#282c34" }} onClick={() => handleClick(stat)}>
                    <td></td>
                    <td className="ps-2 icon-row"><Mp3Icon /></td>
                    <td>{stat.name}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="col-8 vertical-rule p-0">
          {selectedStation && (
            <div className="position-relative">
              <span style={{ top: "2.5rem", left: "50%", transform: "translateX(-50%)", userSelect: "none" }} className='position-absolute text-primary'>{currentTime.format("DD.MM, YYYY, HH:mm:ss")}</span>
              <small style={{ top: 0, right: "0.5rem", userSelect: "none" }} className="position-absolute text-secondary">
                {selectedStation.id}
              </small>
              <small style={{ top: 0, left: "0.5rem", userSelect: "none" }} className="position-absolute text-secondary">
                {selectedStation.codec}
              </small>
              <h1 style={{ paddingTop: "5.5rem" }} className='text-center'>{selectedStation.name}</h1>
              <div className="text-center">
                {selectedStation.language.map((lang) => (
                  <span key={lang} className='px-2'>{lang}</span>
                ))}
              </div>
              <br style={{ userSelect: "none" }} />
              <div className="text-center">
                {selectedStation.tags.map((tag) => (
                  <span key={tag} className='px-2'>{tag}</span>
                ))}
              </div>
              {window.currentAudio ? (
                <div className="pt-5 text-center" onClick={stop}>
                  <button className='btn' style={{ background: "white" }} title='Stop'>
                    <HaltRadioIcon />
                  </button>
                </div>
              ) : (
                <div className="pt-5 text-center" onClick={() => handleClick(selectedStation)}>
                  <button className='btn' style={{ background: "white" }} title='Play'>
                    <PlayRadioIcon />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

const Radio = () => {
  return (
    <OnlineCheckWrapper>
      <RadioPage />
    </OnlineCheckWrapper>
  )
}

export default Radio