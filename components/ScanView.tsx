
import React, { useRef, useState } from 'react';
import { Camera, RefreshCw, Send, CheckCircle2 } from 'lucide-react';
import { analyzeImage } from '../services/gemini';

const ScanView: React.FC = () => {
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const startCamera = async () => {
    try {
      const s = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      });
      setStream(s);
      if (videoRef.current) videoRef.current.srcObject = s;
    } catch (err) {
      console.error("Camera access denied", err);
    }
  };

  const captureFrame = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      if (context) {
        canvasRef.current.width = videoRef.current.videoWidth;
        canvasRef.current.height = videoRef.current.videoHeight;
        context.drawImage(videoRef.current, 0, 0);
        const dataUrl = canvasRef.current.toDataURL('image/jpeg');
        setCapturedImage(dataUrl);
        stopCamera();
      }
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  };

  const handleAnalysis = async () => {
    if (!capturedImage) return;
    setLoading(true);
    try {
      const base64 = capturedImage.split(',')[1];
      const result = await analyzeImage(base64, "Analyze this image accurately. If it's a document, summarize it. If it's an object, identify it. If it's food, estimate calories.");
      setAnalysis(result);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setCapturedImage(null);
    setAnalysis(null);
    startCamera();
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300 h-full">
      <header className="px-2">
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Visual AI</h1>
        <p className="text-slate-500">Identify, translate, or summarize anything.</p>
      </header>

      <div className="relative aspect-[3/4] bg-black rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white">
        {!capturedImage && (
          <video 
            ref={videoRef} 
            autoPlay 
            playsInline 
            className="w-full h-full object-cover"
          />
        )}
        
        {capturedImage && (
          <img src={capturedImage} className="w-full h-full object-cover" alt="Captured" />
        )}

        {!stream && !capturedImage && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/40 backdrop-blur-sm gap-4">
            <button 
              onClick={startCamera}
              className="w-20 h-20 bg-indigo-600 rounded-full flex items-center justify-center text-white shadow-xl animate-bounce"
            >
              <Camera size={32} />
            </button>
            <p className="text-white font-semibold">Tap to launch lens</p>
          </div>
        )}

        {stream && (
          <div className="absolute bottom-10 inset-x-0 flex justify-center">
            <button 
              onClick={captureFrame}
              className="w-20 h-20 rounded-full border-4 border-white flex items-center justify-center group active:scale-90 transition-transform"
            >
              <div className="w-16 h-16 bg-white rounded-full transition-transform group-hover:scale-90"></div>
            </button>
          </div>
        )}
      </div>

      <canvas ref={canvasRef} className="hidden" />

      {capturedImage && !analysis && (
        <div className="flex gap-4">
          <button 
            onClick={reset}
            className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold flex items-center justify-center gap-2"
          >
            <RefreshCw size={20} /> RETAKE
          </button>
          <button 
            onClick={handleAnalysis}
            disabled={loading}
            className="flex-1 py-4 bg-indigo-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-indigo-100"
          >
            {loading ? <RefreshCw className="animate-spin" /> : <Send size={20} />} 
            {loading ? 'ANALYZING...' : 'PROCESS'}
          </button>
        </div>
      )}

      {analysis && (
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4 animate-in slide-in-from-top-4 duration-500">
          <div className="flex items-center gap-2 text-indigo-600 font-bold text-sm">
            <CheckCircle2 size={18} /> ANALYSIS COMPLETE
          </div>
          <p className="text-slate-700 leading-relaxed text-sm">{analysis}</p>
          <button 
            onClick={reset}
            className="w-full py-3 bg-slate-50 text-slate-500 rounded-xl font-semibold text-sm"
          >
            DISMISS
          </button>
        </div>
      )}

      <div className="h-24"></div>
    </div>
  );
};

export default ScanView;
