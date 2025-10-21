import mime from "mime";
const fs = window.require('fs');
const os = window.require('os');
const pathModule = window.require('path');
export const imgs = ["gif", "webp", "avif", "png", "svg", "apng", "jpeg", "jpg", "tiff", "icon", "ico",]
export const sounds = ["aiff", "flac", "aac", "mp3", "ogg", "pcm", "wav", "dsd", "m4a", "mp2", "mpeg-4", "ape", "wma", "ac3", "au"];
export const vids = ["avi", "wmv", "mkv", "mp4", "flv", "mov", "webm"];
export const getExt = (name) => name.split(".")[name.split(".").length - 1];
export const formatSize = (size) => {
  const i = Math.floor(Math.log(size) / Math.log(1024));
  return `${(size / Math.pow(1024, i)).toFixed(2)} ${["B", "kB", "MB", 'TB'][i]}`
}
export const blobify = (filePath) => new Blob([fs.readFileSync(filePath)]);
// export const getFiles = (path) => fs.readdirSync(path).map((file) => {
//   const stats = fs.statSync(pathModule.join(path, file));
//   const fullPath = pathModule.join(path, file);
//   const mimeType = mime.getType(`${path}/${file}`);
//   const extension = stats.isFile() ? file.split(".")[file.split(".").length - 1] : null;
//   return {
//     name: file,
//     size: stats.isFile() ? formatSize(stats.size ?? 0) : null,
//     directory: stats.isDirectory(),
//     mimeType: stats.isDirectory() ? 'directory' : mimeType,
//     fullPath, extension
//   }
// }).sort((a, b) => {
//   if (a.directory === b.directory)
//     return a.name.localeCompare(b.name);
//   return a.directory ? -1 : 1
// });

export const getFiles = (path) => {
  const specialFolders = new Set(["application data", "cookies", 'start menu', 'my documents', 'local settings', 'recent', 'sendto', 'nethood', 'templates', "printhood"]);

  return fs.readdirSync(path)
    .map((file) => {
      const fullPath = pathModule.join(path, file);
      try {
        const stats = fs.statSync(fullPath);
        const realPath = fs.realpathSync(fullPath); // Resolve symlinks

        // Skip if it's a special folder by name (case-insensitive)
        if (specialFolders.has(file.toLowerCase())) return null;

        const mimeType = mime.getType(realPath);
        const extension = stats.isFile() ? file.split(".").pop() : null;
        return {
          name: file,
          size: stats.isFile() ? formatSize(stats.size) : null,
          directory: stats.isDirectory(),
          mimeType: stats.isDirectory() ? 'directory' : mimeType,
          fullPath,
          extension
        };
      } catch {
        return null;
      }
    })
    .filter(Boolean)
    .sort((a, b) => {
      if (a.directory === b.directory)
        return a.name.localeCompare(b.name);
      return a.directory ? -1 : 1;
    });
};

export function hasAccess(path) {
  try {
    fs.accessSync(path, fs.constants.R_OK);
    return true;
  } catch { return false; }
}

export function isWithinUserDir(targetPath) {
  const userDir = os.homedir();
  const normalizedPath = pathModule.resolve(targetPath);
  return normalizedPath.startsWith(userDir);
}

export function circleVisualiser(ctx, bufferLength, x, barWidth, barHeight, dataArray, cw, ch) {
  for (let i = 0; i < bufferLength; i++) {
    barHeight = dataArray[i] * 0.75 + /* centralized circle */ 5;
    ctx.save();
    ctx.translate(cw / 2, ch / 2);
    ctx.rotate(i * Math.PI * 4 / bufferLength)
    // const [red, green, blue] = [i * (barHeight / 30), i / 2, barHeight];
    const [h,s,l] = [i, 100, 50]
    ctx.fillStyle = `hsl(${h}, ${s}%, ${l}%)`;
    ctx.fillRect(0, 0, barWidth, barHeight);
    x += barWidth;
    ctx.restore();
  }
}

export const IconFile = () => (
  <svg
    className="icon-file p-1"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 384 512"
    style={{ minWidth: '12px', minHeight: '12px', fill: '#fff' }}
    width="20px" height="25px"
  >
    <path d="M369.9 97.9L286 14C277 5 264.8-.1 252.1-.1H48C21.5 0 0 21.5 0 48v416c0 26.5 21.5 48 48 48h288c26.5 0 48-21.5 48-48V131.9c0-12.7-5.1-25-14.1-34zM332.1 128H256V51.9l76.1 76.1zM48 464V48h160v104c0 13.3 10.7 24 24 24h104v288H48z" />
  </svg>
)

export function isFileOfType(file, type) {
  if (type.includes('image') && imgs.includes(getExt(file.name))) return true;
  if (type.includes('audio') && sounds.includes(getExt(file.name))) return true;
  if (type.includes('video') && vids.includes(getExt(file.name))) return true;
  return false;
}

export const IconFolder = () => (
  <svg
    className="icon-folder"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 512 512"
    width="20px" height="20px"
    style={{ padding: '2px', minWidth: '12px', minHeight: '12px', fill: '#fff' }}
  >
    <path d="M464 128H272l-54.63-54.63c-6-6-14.14-9.37-22.63-9.37H48C21.49 64 0 85.49 0 112v288c0 26.51 21.49 48 48 48h416c26.51 0 48-21.49 48-48V176c0-26.51-21.49-48-48-48zm0 272H48V112h140.12l54.63 54.63c6 6 14.14 9.37 22.63 9.37H464v224z" />
  </svg>
)

export const IconFolderOpen = () => (
  <svg
    className="icon-folder"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 576 512"
    width="20px" height="20px"
    style={{ minWidth: '12px', minHeight: '12px', fill: '#fff' }}
  >
    <path d="M527.9 224H480v-48c0-26.5-21.5-48-48-48H272l-64-64H48C21.5 64 0 85.5 0 112v288c0 26.5 21.5 48 48 48h400c16.5 0 31.9-8.5 40.7-22.6l79.9-128c20-31.9-3-73.4-40.7-73.4zM48 118c0-3.3 2.7-6 6-6h134.1l64 64H426c3.3 0 6 2.7 6 6v42H152c-16.8 0-32.4 8.8-41.1 23.2L48 351.4zm400 282H72l77.2-128H528z" />
  </svg>
)

export const FFIcon = () => (
  <svg fill="#000000" width="20px" height="20px" viewBox="0 0 24 24" id="fast-forward" data-name="Flat Color" xmlns="http://www.w3.org/2000/svg"><path id="primary" d="M21.55,11.17l-9-6a1,1,0,0,0-1,0A1,1,0,0,0,11,6v4.13l-7.45-5a1,1,0,0,0-1,0A1,1,0,0,0,2,6V18a1,1,0,0,0,.53.88,1,1,0,0,0,1-.05l7.45-5V18a1,1,0,0,0,.53.88,1,1,0,0,0,1-.05l9-6a1,1,0,0,0,0-1.66Z"></path></svg>
)

export const RWIcon = () => (
  <svg style={{ transform: 'rotate(180deg)' }} fill="#000000" width="20px" height="20px" viewBox="0 0 24 24" id="fast-forward" data-name="Flat Color" xmlns="http://www.w3.org/2000/svg"><path id="primary" d="M21.55,11.17l-9-6a1,1,0,0,0-1,0A1,1,0,0,0,11,6v4.13l-7.45-5a1,1,0,0,0-1,0A1,1,0,0,0,2,6V18a1,1,0,0,0,.53.88,1,1,0,0,0,1-.05l7.45-5V18a1,1,0,0,0,.53.88,1,1,0,0,0,1-.05l9-6a1,1,0,0,0,0-1.66Z"></path></svg>
)

export const NextIcon = ({ fill }) => (
  <svg width="20px" height="20px" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M1.79062 2.09314C1.63821 1.98427 1.43774 1.96972 1.27121 2.05542C1.10467 2.14112 1 2.31271 1 2.5V12.5C1 12.6873 1.10467 12.8589 1.27121 12.9446C1.43774 13.0303 1.63821 13.0157 1.79062 12.9069L8.79062 7.90687C8.92202 7.81301 9 7.66148 9 7.5C9 7.33853 8.92202 7.18699 8.79062 7.09314L1.79062 2.09314Z" fill={fill || "#000"}/>
    <path d="M13 13H14V2H13V13Z" fill={fill || "#000"}/>
  </svg>
)

export const PauseIcon = () => (
  <svg width="20px" height="20px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M2 6C2 4.11438 2 3.17157 2.58579 2.58579C3.17157 2 4.11438 2 6 2C7.88562 2 8.82843 2 9.41421 2.58579C10 3.17157 10 4.11438 10 6V18C10 19.8856 10 20.8284 9.41421 21.4142C8.82843 22 7.88562 22 6 22C4.11438 22 3.17157 22 2.58579 21.4142C2 20.8284 2 19.8856 2 18V6Z" fill="#000"/>
    <path d="M14 6C14 4.11438 14 3.17157 14.5858 2.58579C15.1716 2 16.1144 2 18 2C19.8856 2 20.8284 2 21.4142 2.58579C22 3.17157 22 4.11438 22 6V18C22 19.8856 22 20.8284 21.4142 21.4142C20.8284 22 19.8856 22 18 22C16.1144 22 15.1716 22 14.5858 21.4142C14 20.8284 14 19.8856 14 18V6Z" fill="#000"/>
  </svg>
)

export const PlayIcon = () => (
  <svg width="20px" height="20px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M21.4086 9.35258C23.5305 10.5065 23.5305 13.4935 21.4086 14.6474L8.59662 21.6145C6.53435 22.736 4 21.2763 4 18.9671L4 5.0329C4 2.72368 6.53435 1.26402 8.59661 2.38548L21.4086 9.35258Z" fill="#000"/>
  </svg>
)

export const PrevIcon = ({ fill }) => (
  <svg width="20px" height="20px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M2.75 20C2.75 20.5523 3.19772 21 3.75 21C4.30228 21 4.75 20.5523 4.75 20L4.75 4C4.75 3.44772 4.30229 3 3.75 3C3.19772 3 2.75 3.44772 2.75 4V20Z" fill={fill || "#000"}/>
    <path d="M20.75 19.0526C20.75 20.4774 19.1383 21.305 17.9803 20.4748L7.51062 12.9682C6.50574 12.2477 6.54467 10.7407 7.5854 10.073L18.0551 3.35665C19.2198 2.60946 20.75 3.44583 20.75 4.82961L20.75 19.0526Z" fill={fill || "#000"}/>
  </svg>
)

export const StopIcon = () => (
  <svg width="20px" height="20px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2C16.714 2 19.0711 2 20.5355 3.46447C22 4.92893 22 7.28595 22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12Z" fill="#000"/>
  </svg>
)

export const PlayRadioIcon = () => (
  <svg width="40px" height="40px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M21.4086 9.35258C23.5305 10.5065 23.5305 13.4935 21.4086 14.6474L8.59662 21.6145C6.53435 22.736 4 21.2763 4 18.9671L4 5.0329C4 2.72368 6.53435 1.26402 8.59661 2.38548L21.4086 9.35258Z" fill="#000"/>
  </svg>
)

export const HaltRadioIcon = () => (
  <svg width="40px" height="40px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2C16.714 2 19.0711 2 20.5355 3.46447C22 4.92893 22 7.28595 22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12Z" fill="#000"/>
  </svg>
)

export const LowVolumeIcon = () => (
  <svg width="20px" height="20px" viewBox="-4 0 24 24" version="1.1" xmlns="http://www.w3.org/2000/svg">
    <g id="Page-1" stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
    <g id="Icon-Set-Filled" transform="translate(-161.000000, -573.000000)" fill="#000000">
    <path d="M161,581 L161,589 C161,590.104 161.896,591 163,591 L166,591 L166,579 L163,579 C161.896,579 161,579.896 161,581 L161,581 Z M175,573 L168,577.667 L168,592.333 L175,597 C176.104,597 177,596.104 177,595 L177,575 C177,573.896 176.104,573 175,573 L175,573 Z" id="volume-off">
  </path></g></g></svg>
);

export const MidVolumeIcon = () => (
  <svg width="20px" height="20px" viewBox="0 -0.5 25 25" version="1.1" xmlns="http://www.w3.org/2000/svg">
    <g id="Page-1" stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
    <g id="Icon-Set-Filled" transform="translate(-209.000000, -573.000000)" fill="#000000">
    <path d="M228,578.101 L228,580.101 C230.282,580.564 232,582.581 232,585 C232,587.419 230.282,589.436 228,589.899 L228,591.899 C231.388,591.41 234,588.523 234,585 C234,581.477 231.388,578.59 228,578.101 L228,578.101 Z M209,581 L209,589 C209,590.104 209.896,591 211,591 L214,591 L214,579 L211,579 C209.896,579 209,579.896 209,581 L209,581 Z M223,573 L216,577.667 L216,592.333 L223,597 C224.104,597 225,596.104 225,595 L225,575 C225,573.896 224.104,573 223,573 L223,573 Z" id="volume">
  </path></g></g></svg>
)

export const HighVolumeIcon = () => (
  <svg width="20px" height="20px" viewBox="0 -1.5 31 31" version="1.1" xmlns="http://www.w3.org/2000/svg">
    <g id="Page-1" stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
    <g id="Icon-Set-Filled" transform="translate(-258.000000, -571.000000)" fill="#000000">
    <path d="M277,571.015 L277,573.068 C282.872,574.199 287,578.988 287,585 C287,590.978 283,595.609 277,596.932 L277,598.986 C283.776,597.994 289,592.143 289,585 C289,577.857 283.776,572.006 277,571.015 L277,571.015 Z M272,573 L265,577.667 L265,592.333 L272,597 C273.104,597 274,596.104 274,595 L274,575 C274,573.896 273.104,573 272,573 L272,573 Z M283,585 C283,581.477 280.388,578.59 277,578.101 L277,580.101 C279.282,580.564 281,582.581 281,585 C281,587.419 279.282,589.436 277,589.899 L277,591.899 C280.388,591.41 283,588.523 283,585 L283,585 Z M258,581 L258,589 C258,590.104 258.896,591 260,591 L263,591 L263,579 L260,579 C258.896,579 258,579.896 258,581 L258,581 Z" id="volume-full">
  </path></g></g></svg>
)

export const Mp3Icon = () => (
  <svg style={{ minWidth: '18px', minHeight: '18px', fill: '#fff' }} version="1.1" id="_x32_" xmlns="http://www.w3.org/2000/svg" 
	 viewBox="0 0 512 512" width="20px" height="20px">
  <g>
    <path fill="#fff" d="M378.409,0H208.294h-13.175l-9.315,9.314L57.016,138.102l-9.314,9.314v13.176v265.513
      c0,47.361,38.528,85.896,85.896,85.896h244.811c47.36,0,85.888-38.535,85.888-85.896V85.895C464.298,38.528,425.769,0,378.409,0z
      M432.494,426.104c0,29.877-24.215,54.092-54.084,54.092H133.598c-29.877,0-54.092-24.215-54.092-54.092V160.591h83.717
      c24.885,0,45.07-20.179,45.07-45.07V31.804h170.116c29.87,0,54.084,24.214,54.084,54.091V426.104z"/>
    <path fill="#fff" d="M204.576,254.592v76.819c-6.483-2.388-14.156-3.093-22.054-1.571c-18.974,3.651-32.038,18.622-29.185,33.424
      c2.856,14.809,20.538,23.851,39.516,20.192c16.837-3.24,29-15.403,29.521-28.474h0.104V253.413l90.934-13.671v75.632
      c-6.486-2.381-14.157-3.079-22.054-1.557c-18.974,3.644-32.035,18.615-29.186,33.424c2.856,14.802,20.538,23.844,39.516,20.186
      c16.838-3.247,29.001-15.403,29.514-28.466h0.112V238.562v-33.368l-126.738,16.024V254.592z"/>
  </g>
  </svg>
)

export const truncate = (name, size) => name.length > size ? `${name.slice(0, size)}...` : name;
export const padNum = (x) => x < 10 ? `0${x}` : x.toString();
export const formatTrackTime = (duration) => duration < 60 ? `0:${padNum(duration)}` : `${Math.floor(duration / 60)}:${padNum(duration % 60)}`;
export const barWidth = 1;
export const FFT_SIZE = 2048;
export const WARNING = "You cannot access this directory.";
export const filter = `blur(5px) contrast(200%) hue-rotate(45deg) invert(25%) saturate(100%) sepia(10%)`;
export const languageDictionary = {
  en: "english", zh: "chinese", hi: "hindi", es: "spanish", fr: "french", ar: "arabic", bn: "bengali",
  ru: "russian", pt: "portuguese", de: "german", ja: "japanese", sv: "swedish", sr: "serbian", it: "italian",
  ko: "korean", nl: "dutch", tr: "turkish", pl: "polish", uk: "ukrainian", vi: "vietnamese", fa: "persian",
  th: "thai", cs: "czech", el: "greek", da: "danish", hu: "hungarian", no: "norwegian", ro: "romanian",
  ca: "catalan", fi: "finnish", he: "hebrew", id: "indonesian", ms: "malay", ta: "tamil", te: "telugu", ur: "urdu"
};

export const location = {
  "ip": "185.71.90.187",
  "network": "185.71.90.0/24",
  "version": "IPv4",
  "city": "Niš",
  "region": "Nišava",
  "region_code": "20",
  "country": "RS",
  "country_name": "Serbia",
  "country_code": "RS",
  "country_code_iso3": "SRB",
  "country_capital": "Belgrade",
  "country_tld": ".rs",
  "continent_code": "EU",
  "in_eu": false,
  "postal": null,
  "latitude": 43.3265,
  "longitude": 21.9023,
  "timezone": "Europe/Belgrade",
  "utc_offset": "+0200",
  "country_calling_code": "+381",
  "currency": "RSD",
  "currency_name": "Dinar",
  "languages": "sr,hu,bs,rom",
  "country_area": 88361.0,
  "country_population": 6982084,
  "asn": "AS8400",
  "org": "TELEKOM SRBIJA a.d."
}