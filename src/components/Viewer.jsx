import { IconFile, IconFolderOpen, isFileOfType, Mp3Icon, sounds, truncate } from "../utils"

// drawImage, isUl, size, play, pause, isPlaying, setIsPlaying, allFiles, activeImage
// ~~files, onBack, onOpen~~

export const Viewer = ({ files, onBack, onOpen, play, pause, isPlaying, setIsPlaying, activeSong }) => {
  const style = { width: '100%' };
  const parent = { overflowY: "auto", maxHeight: "calc(100vh - 200px)" }
  const handleClick = (file) => {
    if (file.directory) onOpen(file.name);
    if (isPlaying?.name !== file.name && Array.isArray(files))
      setIsPlaying(() => files.find(am => am.name === file.name));
    if (isPlaying?.name === file.name) pause();
    if (isFileOfType(file, 'audio')) play(file.name);
  }
  return (
    <div style={parent}>
      <table className="table" style={style}>
        <tbody>
          <tr className="clickable" onClick={() => onBack()}>
            <td className="icon-row"><IconFolderOpen /></td>
            <td>...</td>
            <td></td>
          </tr>

          {files.map(({ name, directory, size, mimeType, fullPath }) => {
            if (!directory && !sounds.includes(name.split(".")[name.split(".").length - 1])) return null;
            return (
              <tr key={crypto.randomUUID()} className="clickable" onClick={() => handleClick({ name, directory, size, mimeType, fullPath })}>
                <td className="icon-row" style={{ background: fullPath === activeSong ? "#555" : "#282c34" }}>
                  {directory ? <IconFolderOpen /> : mimeType.includes("audio") ? <Mp3Icon /> : <IconFile />}
                </td>
                <td style={{ fontSize: name.length > 10 ? "0.8rem" : "1rem", background: fullPath === activeSong ? "#555" : "#282c34" }}>{truncate(name, 25)}</td>
                <td style={{ background: fullPath === activeSong ? "#555" : "#282c34" }}>
                  <span className="float-end" style={{ fontSize: "0.7rem" }}>{size}</span>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}