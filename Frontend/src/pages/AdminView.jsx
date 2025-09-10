// src/pages/AdminView.jsx
import React, { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import API from '../api';
import { Stage, Layer, Image as KonvaImage, Rect, Circle, Line, Arrow } from 'react-konva';

function useImage(url) {
  const [img, setImg] = useState(null);
  useEffect(()=>{
    if(!url) return;
    const image = new window.Image();
    image.crossOrigin = 'Anonymous';
    image.src = url;
    image.onload = () => setImg(image);
  }, [url]);
  return img;
}

export default function AdminView(){
  const { id } = useParams();
  const [submission, setSubmission] = useState(null);
  const [tool, setTool] = useState('select'); // select, rect, circle, arrow, free
  const stageRef = useRef();
  const [shapes, setShapes] = useState([]);
  const [isDrawing, setIsDrawing] = useState(false);
  const currentShapeRef = useRef(null);
  const stageImgUrl = submission?.originalImageUrl ? `http://localhost:5000${submission.originalImageUrl}` : null;
  const image = useImage(stageImgUrl);

  useEffect(()=>{
    const load = async ()=> {
      try {
        const { data } = await API.get(`/submissions/${id}`);
        setSubmission(data);
        if(data.annotationJson) {
          // if annotationJson exists we'll load it later if needed
          // For simplicity we keep shapes mode client side
        }
      } catch(e){ console.error(e); }
    };
    load();
  }, [id]);

  const stageWidth = 800;
  const stageHeight = 600;

  // handle mousedown for drawing shapes
  const handleMouseDown = (e) => {
    if(tool === 'select') return;
    const pos = e.target.getStage().getPointerPosition();
    setIsDrawing(true);
    const id = `shape_${shapes.length}_${Date.now()}`;
    if(tool === 'free') {
      const newLine = { id, type: 'line', points: [pos.x, pos.y], strokeWidth: 2, stroke: 'red' };
      currentShapeRef.current = newLine;
      setShapes(prev => [...prev, newLine]);
    } else if(tool === 'rect') {
      const newRect = { id, type: 'rect', x: pos.x, y: pos.y, width: 0, height: 0, stroke: 'red', strokeWidth: 2 };
      currentShapeRef.current = newRect;
      setShapes(prev => [...prev, newRect]);
    } else if(tool === 'circle') {
      const newCircle = { id, type: 'circle', x: pos.x, y: pos.y, radius: 1, stroke: 'red', strokeWidth: 2 };
      currentShapeRef.current = newCircle;
      setShapes(prev => [...prev, newCircle]);
    } else if(tool === 'arrow') {
      const newArrow = { id, type: 'arrow', points: [pos.x, pos.y, pos.x, pos.y], stroke: 'red', strokeWidth: 2 };
      currentShapeRef.current = newArrow;
      setShapes(prev => [...prev, newArrow]);
    }
  };

  const handleMouseMove = (e) => {
    if(!isDrawing || !currentShapeRef.current) return;
    const pos = e.target.getStage().getPointerPosition();
    const s = currentShapeRef.current;
    if(s.type === 'line') {
      s.points = [...s.points, pos.x, pos.y];
    } else if(s.type === 'rect') {
      s.width = pos.x - s.x;
      s.height = pos.y - s.y;
    } else if(s.type === 'circle') {
      const dx = pos.x - s.x;
      const dy = pos.y - s.y;
      s.radius = Math.sqrt(dx*dx + dy*dy);
    } else if(s.type === 'arrow') {
      s.points = [s.points[0], s.points[1], pos.x, pos.y];
    }
    // trigger re-render
    setShapes(prev => prev.map(p => p.id === s.id ? { ...s } : p));
  };

  const handleMouseUp = (e) => {
    setIsDrawing(false);
    currentShapeRef.current = null;
  };

  const onSaveAnnotation = async () => {
    try {
      // stage JSON
      const json = stageRef.current.toJSON();
      // flattened image
      const dataUrl = stageRef.current.toDataURL({ pixelRatio: 2 });
      await API.post(`/submissions/${id}/annotate`, { annotationJson: json, annotatedImageDataUrl: dataUrl });
      alert('Saved annotation');
    } catch(e){ alert(e.response?.data?.message || 'Save error'); }
  };

  const onGenerateReport = async () => {
    try {
      const res = await API.post(`/submissions/${id}/generate-report`);
      alert('Report generated: ' + res.data.reportUrl);
    } catch(e){ alert(e.response?.data?.message || 'PDF error'); }
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Annotate Submission</h2>
      {submission ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded shadow">
            <div className="font-semibold mb-2">{submission.name}</div>
            <div>Note: {submission.note}</div>
            <div className="mt-2">
              <img src={stageImgUrl} alt="original" className="max-w-full" />
            </div>
            <div className="mt-4 flex gap-2">
              <button onClick={()=>setTool('select')} className={`px-3 py-1 rounded ${tool==='select'?'bg-gray-200':''}`}>Select</button>
              <button onClick={()=>setTool('free')} className={`px-3 py-1 rounded ${tool==='free'?'bg-gray-200':''}`}>Freehand</button>
              <button onClick={()=>setTool('rect')} className={`px-3 py-1 rounded ${tool==='rect'?'bg-gray-200':''}`}>Rectangle</button>
              <button onClick={()=>setTool('circle')} className={`px-3 py-1 rounded ${tool==='circle'?'bg-gray-200':''}`}>Circle</button>
              <button onClick={()=>setTool('arrow')} className={`px-3 py-1 rounded ${tool==='arrow'?'bg-gray-200':''}`}>Arrow</button>
            </div>
            <div className="mt-4 flex gap-2">
              <button onClick={onSaveAnnotation} className="bg-blue-600 text-white px-3 py-1 rounded">Save Annotation</button>
              <button onClick={onGenerateReport} className="bg-green-600 text-white px-3 py-1 rounded">Generate PDF</button>
            </div>
          </div>

          <div className="bg-white p-4 rounded shadow">
            <Stage
              width={stageWidth}
              height={stageHeight}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              ref={stageRef}
              style={{ border: '1px solid #ddd' }}
            >
              <Layer>
                {/* background image */}
                {image && <KonvaImage image={image} x={0} y={0} width={stageWidth} height={stageHeight} />}
                {/* draw shapes */}
                {shapes.map(s => {
                  if(s.type === 'rect') {
                    return <Rect key={s.id} x={s.x} y={s.y} width={s.width} height={s.height} stroke={s.stroke} strokeWidth={s.strokeWidth} />;
                  } else if(s.type === 'circle') {
                    return <Circle key={s.id} x={s.x} y={s.y} radius={s.radius} stroke={s.stroke} strokeWidth={s.strokeWidth} />;
                  } else if(s.type === 'line') {
                    return <Line key={s.id} points={s.points} stroke={s.stroke} strokeWidth={s.strokeWidth} lineCap="round" lineJoin="round" />;
                  } else if(s.type === 'arrow') {
                    return <Arrow key={s.id} points={s.points} stroke={s.stroke} strokeWidth={s.strokeWidth} pointerLength={10} pointerWidth={10} />;
                  } else return null;
                })}
              </Layer>
            </Stage>
            <div className="mt-2 text-sm text-gray-500">Draw on the canvas (tools: freehand, rectangle, circle, arrow). Click and drag to draw.</div>
          </div>
        </div>
      ) : <div>Loading...</div>}
    </div>
  );
}
