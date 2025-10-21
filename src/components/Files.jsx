import { Viewer } from './Viewer'

export function Files({
  files,
  onBack,
  onOpen,
  play,
  pause,
  isPlaying,
  setIsPlaying,
  path,
  searchString,
  setSearchString,
  activeSong
}) {
  return (
    <div className="container mt-2">
      <h4>{path}</h4>
      <div className="form-group mt-4 mb-2">
        <input
          type="text"
          value={searchString}
          onChange={(e) => setSearchString(() => e.target.value)}
          className="form-control form-control-sm"
          placeholder="File search"
        />
      </div>
      <Viewer activeSong={activeSong} files={files} onBack={onBack} onOpen={onOpen} play={play} pause={pause} isPlaying={isPlaying} setIsPlaying={setIsPlaying} />
    </div>
  )
}
