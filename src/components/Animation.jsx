import { useEffect, useRef, useState } from "react";
import { barWidth } from "../utils";

// type AnimationProps = {
//   analyser: AnalyserNode,
//   currentFileType: null | AcceptedFileType | "directory" | "*" | 'all',
//   x: number,
//   activeImage: null | IFile,
//   showImgControls: boolean,
//   dataArray: null | Uint8Array,
//   bufferLength: number | null,
//   animation: Function,
//   barHeight: number,
// }

function Animation(props) {
  const { analyser, x, dataArray, bufferLength, animation, barHeight } = props;
  let xVal = x;
  const canvas = useRef(null);
  const [context, setContext] = useState(null);

  const draw = (frameCount) => {
    if (context) {
      context.clearRect(0, 0, context.canvas.width, context.canvas.height);
      context.fillStyle = "#000000";
      context.beginPath();
      context.arc(50, 100, 20 * Math.sin(frameCount * 0.05) ** 2, 0, 2 * Math.PI);
      context.fill();
    }
  };

  useEffect(() => {
    if (canvas.current) {
      const canvasItem = canvas.current;
      const ctx = canvasItem.getContext("2d");
      setContext(() => ctx);
    }
  }, [canvas]);

  useEffect(() => {
    let animationFrameId;

    // Check if null context has been replaced on component mount
    if (
      context &&
      typeof canvas.current?.width == 'number' &&
      typeof canvas.current?.height == 'number' &&
      dataArray !== null && typeof bufferLength === 'number'
    ) {
      // Our draw came here
      const animate = () => {
        // eslint-disable-next-line
        xVal = 0;
        const [cw, ch] = [canvas.current?.width || window.innerWidth - 350, canvas.current?.height || window.innerHeight - 67]
        context.clearRect(0, 0, cw, ch);
        analyser.getByteFrequencyData(dataArray);
        animation(context, bufferLength, xVal, barWidth, barHeight, dataArray, cw, ch);
        animationFrameId = requestAnimationFrame(animate);
      }
      
      animate();
    }
    return () => { window.cancelAnimationFrame(animationFrameId); };
  }, [draw, context]);

  return (
    <>
      <canvas ref={canvas} className="canvas" id="canvas"></canvas>
    </>
  )
}

export default Animation;