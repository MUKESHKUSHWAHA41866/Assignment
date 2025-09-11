// src/pages/AdminView.jsx
// import React, { useEffect, useRef, useState } from 'react';
// import { useParams } from 'react-router-dom';
// import API from '../api';
// import { Stage, Layer, Image as KonvaImage, Rect, Circle, Line, Arrow } from 'react-konva';

// function useImage(url) {
//   const [img, setImg] = useState(null);
//   useEffect(()=>{
//     if(!url) return;
//     const image = new window.Image();
//     image.crossOrigin = 'Anonymous';
//     image.src = url;
//     image.onload = () => setImg(image);
//   }, [url]);
//   return img;
// }

// export default function AdminView(){
//   const { id } = useParams();
//   const [submission, setSubmission] = useState(null);
//   const [tool, setTool] = useState('select'); // select, rect, circle, arrow, free
//   const stageRef = useRef();
//   const [shapes, setShapes] = useState([]);
//   const [isDrawing, setIsDrawing] = useState(false);
//   const currentShapeRef = useRef(null);
//   const stageImgUrl = submission?.originalImageUrl ? `http://localhost:5000${submission.originalImageUrl}` : null;
//   const image = useImage(stageImgUrl);

//   useEffect(()=>{
//     const load = async ()=> {
//       try {
//         const { data } = await API.get(`/submissions/${id}`);
//         setSubmission(data);
//         if(data.annotationJson) {
//           // if annotationJson exists we'll load it later if needed
//           // For simplicity we keep shapes mode client side
//         }
//       } catch(e){ console.error(e); }
//     };
//     load();
//   }, [id]);

//   const stageWidth = 800;
//   const stageHeight = 600;

//   // handle mousedown for drawing shapes
//   const handleMouseDown = (e) => {
//     if(tool === 'select') return;
//     const pos = e.target.getStage().getPointerPosition();
//     setIsDrawing(true);
//     const id = `shape_${shapes.length}_${Date.now()}`;
//     if(tool === 'free') {
//       const newLine = { id, type: 'line', points: [pos.x, pos.y], strokeWidth: 2, stroke: 'red' };
//       currentShapeRef.current = newLine;
//       setShapes(prev => [...prev, newLine]);
//     } else if(tool === 'rect') {
//       const newRect = { id, type: 'rect', x: pos.x, y: pos.y, width: 0, height: 0, stroke: 'red', strokeWidth: 2 };
//       currentShapeRef.current = newRect;
//       setShapes(prev => [...prev, newRect]);
//     } else if(tool === 'circle') {
//       const newCircle = { id, type: 'circle', x: pos.x, y: pos.y, radius: 1, stroke: 'red', strokeWidth: 2 };
//       currentShapeRef.current = newCircle;
//       setShapes(prev => [...prev, newCircle]);
//     } else if(tool === 'arrow') {
//       const newArrow = { id, type: 'arrow', points: [pos.x, pos.y, pos.x, pos.y], stroke: 'red', strokeWidth: 2 };
//       currentShapeRef.current = newArrow;
//       setShapes(prev => [...prev, newArrow]);
//     }
//   };

//   const handleMouseMove = (e) => {
//     if(!isDrawing || !currentShapeRef.current) return;
//     const pos = e.target.getStage().getPointerPosition();
//     const s = currentShapeRef.current;
//     if(s.type === 'line') {
//       s.points = [...s.points, pos.x, pos.y];
//     } else if(s.type === 'rect') {
//       s.width = pos.x - s.x;
//       s.height = pos.y - s.y;
//     } else if(s.type === 'circle') {
//       const dx = pos.x - s.x;
//       const dy = pos.y - s.y;
//       s.radius = Math.sqrt(dx*dx + dy*dy);
//     } else if(s.type === 'arrow') {
//       s.points = [s.points[0], s.points[1], pos.x, pos.y];
//     }
//     // trigger re-render
//     setShapes(prev => prev.map(p => p.id === s.id ? { ...s } : p));
//   };

//   const handleMouseUp = (e) => {
//     setIsDrawing(false);
//     currentShapeRef.current = null;
//   };

//   const onSaveAnnotation = async () => {
//     try {
//       // stage JSON
//       const json = stageRef.current.toJSON();
//       // flattened image
//       const dataUrl = stageRef.current.toDataURL({ pixelRatio: 2 });
//       await API.post(`/submissions/${id}/annotate`, { annotationJson: json, annotatedImageDataUrl: dataUrl });
//       alert('Saved annotation');
//     } catch(e){ alert(e.response?.data?.message || 'Save error'); }
//   };

//   const onGenerateReport = async () => {
//     try {
//       const res = await API.post(`/submissions/${id}/generate-report`);
//       alert('Report generated: ' + res.data.reportUrl);
//     } catch(e){ alert(e.response?.data?.message || 'PDF error'); }
//   };

//   return (
//     <div>
//       <h2 className="text-xl font-bold mb-4">Annotate Submission</h2>
//       {submission ? (
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//           <div className="bg-white p-4 rounded shadow">
//             <div className="font-semibold mb-2">{submission.name}</div>
//             <div>Note: {submission.note}</div>
//             <div className="mt-2">
//               <img src={stageImgUrl} alt="original" className="max-w-full" />
//             </div>
//             <div className="mt-4 flex gap-2">
//               <button onClick={()=>setTool('select')} className={`px-3 py-1 rounded ${tool==='select'?'bg-gray-200':''}`}>Select</button>
//               <button onClick={()=>setTool('free')} className={`px-3 py-1 rounded ${tool==='free'?'bg-gray-200':''}`}>Freehand</button>
//               <button onClick={()=>setTool('rect')} className={`px-3 py-1 rounded ${tool==='rect'?'bg-gray-200':''}`}>Rectangle</button>
//               <button onClick={()=>setTool('circle')} className={`px-3 py-1 rounded ${tool==='circle'?'bg-gray-200':''}`}>Circle</button>
//               <button onClick={()=>setTool('arrow')} className={`px-3 py-1 rounded ${tool==='arrow'?'bg-gray-200':''}`}>Arrow</button>
//             </div>
//             <div className="mt-4 flex gap-2">
//               <button onClick={onSaveAnnotation} className="bg-blue-600 text-white px-3 py-1 rounded">Save Annotation</button>
//               <button onClick={onGenerateReport} className="bg-green-600 text-white px-3 py-1 rounded">Generate PDF</button>
//             </div>
//           </div>

//           <div className="bg-white p-4 rounded shadow">
//             <Stage
//               width={stageWidth}
//               height={stageHeight}
//               onMouseDown={handleMouseDown}
//               onMouseMove={handleMouseMove}
//               onMouseUp={handleMouseUp}
//               ref={stageRef}
//               style={{ border: '1px solid #ddd' }}
//             >
//               <Layer>
//                 {/* background image */}
//                 {image && <KonvaImage image={image} x={0} y={0} width={stageWidth} height={stageHeight} />}
//                 {/* draw shapes */}
//                 {shapes.map(s => {
//                   if(s.type === 'rect') {
//                     return <Rect key={s.id} x={s.x} y={s.y} width={s.width} height={s.height} stroke={s.stroke} strokeWidth={s.strokeWidth} />;
//                   } else if(s.type === 'circle') {
//                     return <Circle key={s.id} x={s.x} y={s.y} radius={s.radius} stroke={s.stroke} strokeWidth={s.strokeWidth} />;
//                   } else if(s.type === 'line') {
//                     return <Line key={s.id} points={s.points} stroke={s.stroke} strokeWidth={s.strokeWidth} lineCap="round" lineJoin="round" />;
//                   } else if(s.type === 'arrow') {
//                     return <Arrow key={s.id} points={s.points} stroke={s.stroke} strokeWidth={s.strokeWidth} pointerLength={10} pointerWidth={10} />;
//                   } else return null;
//                 })}
//               </Layer>
//             </Stage>
//             <div className="mt-2 text-sm text-gray-500">Draw on the canvas (tools: freehand, rectangle, circle, arrow). Click and drag to draw.</div>
//           </div>
//         </div>
//       ) : <div>Loading...</div>}
//     </div>
//   );
// }




import React, { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import API from '../api';
import { Stage, Layer, Image as KonvaImage, Rect, Circle, Line, Arrow } from 'react-konva';

function useImage(url) {
  const [img, setImg] = useState(null);
  useEffect(() => {
    if (!url) return;
    const image = new window.Image();
    image.crossOrigin = 'Anonymous';
    image.src = url;
    image.onload = () => setImg(image);
  }, [url]);
  return img;
}

export default function AdminView() {
  const { id } = useParams();
  const [submission, setSubmission] = useState(null);
  const [tool, setTool] = useState('select'); // select, rect, circle, arrow, free
  const stageRef = useRef();
  const [shapes, setShapes] = useState([]);
  const [isDrawing, setIsDrawing] = useState(false);
  const currentShapeRef = useRef(null);
  const stageImgUrl = submission?.originalImageUrl
    ? `https://assignment-eight-nu.vercel.app${submission.originalImageUrl}`
    : null;
  // const stageImgUrl = submission?.originalImageUrl
  //   ? `http://localhost:5000${submission.originalImageUrl}`
  //   : null;
  const image = useImage(stageImgUrl);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await API.get(`/submissions/${id}`);
        setSubmission(data);
      } catch (e) {
        console.error(e);
      }
    };
    load();
  }, [id]);

  const stageWidth = 800;
  const stageHeight = 600;

  // handle mousedown for drawing shapes
  const handleMouseDown = (e) => {
    if (tool === 'select') return;
    const pos = e.target.getStage().getPointerPosition();
    setIsDrawing(true);
    const id = `shape_${shapes.length}_${Date.now()}`;
    if (tool === 'free') {
      const newLine = { id, type: 'line', points: [pos.x, pos.y], strokeWidth: 2, stroke: 'red' };
      currentShapeRef.current = newLine;
      setShapes((prev) => [...prev, newLine]);
    } else if (tool === 'rect') {
      const newRect = { id, type: 'rect', x: pos.x, y: pos.y, width: 0, height: 0, stroke: 'red', strokeWidth: 2 };
      currentShapeRef.current = newRect;
      setShapes((prev) => [...prev, newRect]);
    } else if (tool === 'circle') {
      const newCircle = { id, type: 'circle', x: pos.x, y: pos.y, radius: 1, stroke: 'red', strokeWidth: 2 };
      currentShapeRef.current = newCircle;
      setShapes((prev) => [...prev, newCircle]);
    } else if (tool === 'arrow') {
      const newArrow = { id, type: 'arrow', points: [pos.x, pos.y, pos.x, pos.y], stroke: 'red', strokeWidth: 2 };
      currentShapeRef.current = newArrow;
      setShapes((prev) => [...prev, newArrow]);
    }
  };

  const handleMouseMove = (e) => {
    if (!isDrawing || !currentShapeRef.current) return;
    const pos = e.target.getStage().getPointerPosition();
    const s = currentShapeRef.current;
    if (s.type === 'line') {
      s.points = [...s.points, pos.x, pos.y];
    } else if (s.type === 'rect') {
      s.width = pos.x - s.x;
      s.height = pos.y - s.y;
    } else if (s.type === 'circle') {
      const dx = pos.x - s.x;
      const dy = pos.y - s.y;
      s.radius = Math.sqrt(dx * dx + dy * dy);
    } else if (s.type === 'arrow') {
      s.points = [s.points[0], s.points[1], pos.x, pos.y];
    }
    setShapes((prev) => prev.map((p) => (p.id === s.id ? { ...s } : p)));
  };

  const handleMouseUp = () => {
    setIsDrawing(false);
    currentShapeRef.current = null;
  };

  const onSaveAnnotation = async () => {
    try {
      const json = stageRef.current.toJSON();
      const dataUrl = stageRef.current.toDataURL({ pixelRatio: 2 });
      await API.post(`/submissions/${id}/annotate`, { annotationJson: json, annotatedImageDataUrl: dataUrl });
      alert('Saved annotation');
    } catch (e) {
      alert(e.response?.data?.message || 'Save error');
    }
  };

  const onGenerateReport = async () => {
    try {
      const res = await API.post(`/submissions/${id}/generate-report`);
      alert('Report generated: ' + res.data.reportUrl);
    } catch (e) {
      alert(e.response?.data?.message || 'PDF error');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-6xl mx-auto rounded-2xl p-6 bg-gradient-to-br from-white/8 via-white/6 to-white/4 border border-white/10 backdrop-blur-md shadow-xl"
    >
      <h2 className="text-2xl font-bold text-slate-800 mb-6">Annotate Submission</h2>
      {submission ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Info panel */}
          <div className="bg-white/90 border border-slate-200 rounded-xl shadow p-5 flex flex-col">
            <div className="font-semibold text-slate-800 text-lg">{submission.name}</div>
            <div className="text-sm text-slate-600 mb-2">Note: {submission.note || '—'}</div>
            <img src={stageImgUrl} alt="original" className="w-full rounded-lg border mb-4" />

            <div className="flex flex-wrap gap-2 mb-4">
              {['select', 'free', 'rect', 'circle', 'arrow'].map((t) => (
                <motion.button
                  key={t}
                  onClick={() => setTool(t)}
                  whileTap={{ scale: 0.95 }}
                  className={`px-3 py-1.5 rounded-md border text-sm font-medium ${
                    tool === t
                      ? 'bg-gradient-to-r from-indigo-500 to-pink-500 text-white shadow'
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </motion.button>
              ))}
            </div>

            <div className="flex gap-3">
              <motion.button
                onClick={onSaveAnnotation}
                whileTap={{ scale: 0.97 }}
                className="flex-1 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold shadow hover:brightness-105"
              >
                Save Annotation
              </motion.button>
              <motion.button
                onClick={onGenerateReport}
                whileTap={{ scale: 0.97 }}
                className="flex-1 px-4 py-2 rounded-lg bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold shadow hover:brightness-105"
              >
                Generate PDF
              </motion.button>
            </div>
          </div>

          {/* Canvas panel */}
          <div className="bg-white/90 border border-slate-200 rounded-xl shadow p-4 flex flex-col">
            <Stage
              width={stageWidth}
              height={stageHeight}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              ref={stageRef}
              style={{ border: '1px solid #ddd', borderRadius: '0.75rem' }}
            >
              <Layer>
                {image && <KonvaImage image={image} x={0} y={0} width={stageWidth} height={stageHeight} />}
                {shapes.map((s) => {
                  if (s.type === 'rect') return <Rect key={s.id} {...s} />;
                  if (s.type === 'circle') return <Circle key={s.id} {...s} />;
                  if (s.type === 'line') return <Line key={s.id} {...s} lineCap="round" lineJoin="round" />;
                  if (s.type === 'arrow') return <Arrow key={s.id} {...s} pointerLength={10} pointerWidth={10} />;
                  return null;
                })}
              </Layer>
            </Stage>
            <div className="mt-3 text-sm text-slate-500">
              Draw on the canvas (tools: freehand, rectangle, circle, arrow). Click and drag to draw.
            </div>
          </div>
        </div>
      ) : (
        <div className="text-slate-600">Loading...</div>
      )}
    </motion.div>
  );
}
