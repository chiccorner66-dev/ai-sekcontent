import React from 'react';
import { Copy, Image, Mic, FileAudio, Clock, Clapperboard, Hash, AlertTriangle } from 'lucide-react';

export default function ResultCard({ row, copyToClipboard }) {
  const fullScript = row.scenes ? row.scenes.map(s => s.script).join(" ") : "";

  return (
    <div className="bg-white rounded-3xl shadow-xl border-2 border-slate-100 overflow-hidden font-sans">
      
      {/* Header */}
      <div className="bg-slate-900 p-6 text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-gradient-to-br from-rose-500 to-orange-500 rounded-2xl flex items-center justify-center text-2xl font-black shadow-lg text-white border-2 border-white/20">
            {row.index}
          </div>
          <div>
            <h2 className="text-2xl font-bold leading-tight">{row.title}</h2>
            <div className="text-sm text-slate-400 mt-1 flex items-center gap-3">
               <span className="flex items-center gap-1"><Clock size={14}/> {row.duration} sec</span>
               <span className="flex items-center gap-1"><Clapperboard size={14}/> {row.scenes?.length} Scenes</span>
            </div>
          </div>
        </div>
        <button 
          onClick={() => copyToClipboard(fullScript)}
          className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-4 py-2 rounded-xl text-sm font-bold transition flex items-center gap-2 backdrop-blur-sm"
        >
          <FileAudio size={16} /> Copy All Audio
        </button>
      </div>

      <div className="p-6 bg-slate-50/50">
        
        {/* Thumbnail Box */}
        <div className="mb-8 bg-white p-5 rounded-2xl border border-rose-100 shadow-sm relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-1 h-full bg-rose-500"></div>
            <div className="flex justify-between items-start mb-2 pl-4">
                <h4 className="text-xs font-bold text-rose-500 uppercase tracking-widest flex items-center gap-2">
                    <Image size={14}/> Thumbnail Prompt
                </h4>
                <button onClick={() => copyToClipboard(row.thumbnail_prompt)} className="text-slate-400 hover:text-rose-600 transition"><Copy size={14}/></button>
            </div>
            <p className="text-sm text-slate-700 italic pl-4 leading-relaxed">
                {row.thumbnail_prompt || "No thumbnail prompt generated"}
            </p>
        </div>

        {/* Scenes Grid */}
        <div className="space-y-4">
            {row.scenes && row.scenes.map((scene, i) => {
                // ดึงค่า Prompt (ถ้า shot_prompt ไม่มี ให้ใช้ image_prompt แทน กันเหนียว)
                const visualText = scene.shot_prompt || scene.image_prompt || "Error: No prompt data";
                
                return (
                    <div key={i} className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm hover:shadow-md transition flex flex-col md:flex-row gap-6">
                        
                        {/* Scene Number */}
                        <div className="flex-shrink-0 flex flex-row md:flex-col items-center gap-2 md:w-16 md:border-r md:border-slate-100 md:pr-4">
                            <span className="text-[10px] font-bold text-slate-400 uppercase">Scene</span>
                            <span className="text-3xl font-black text-slate-200">{i+1}</span>
                        </div>

                        {/* Shot Prompt (Visual) */}
                        <div className="flex-1">
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-[10px] font-bold text-purple-600 bg-purple-50 px-2 py-1 rounded uppercase flex items-center gap-1">
                                    <Image size={10}/> Shot Prompt (Midjourney)
                                </span>
                                <button onClick={() => copyToClipboard(visualText)} className="text-slate-300 hover:text-purple-600 transition"><Copy size={14}/></button>
                            </div>
                            <p className="text-xs text-slate-600 font-mono bg-slate-50 p-3 rounded-lg border border-slate-100 leading-relaxed">
                                {visualText}
                            </p>
                        </div>

                        {/* Voice Over Script */}
                        <div className="flex-1 md:border-l md:border-slate-100 md:pl-6 border-t md:border-t-0 pt-4 md:pt-0">
                             <div className="flex justify-between items-center mb-2">
                                <span className="text-[10px] font-bold text-green-600 bg-green-50 px-2 py-1 rounded uppercase flex items-center gap-1">
                                    <Mic size={10}/> Voice Over
                                </span>
                                <button onClick={() => copyToClipboard(scene.script)} className="text-slate-300 hover:text-green-600 transition"><Copy size={14}/></button>
                            </div>
                            <p className="text-base text-slate-800 font-medium leading-relaxed">
                                "{scene.script}"
                            </p>
                        </div>

                    </div>
                )
            })}
        </div>

        {/* Tags */}
        <div className="mt-6 pt-6 border-t border-slate-200 flex items-center gap-2 text-slate-400 text-xs">
            <Hash size={12}/> {row.hashtags}
        </div>

      </div>
    </div>
  );
}