
import React, { useState } from 'react';
import { useStore } from '../store';
import { geminiService } from '../services/gemini';
import { playAudio } from '../utils/audio';
import { LOGO_IMG } from '../constants';

const ProductDetailsPage: React.FC = () => {
  const { selectedProduct, addToCart, setPage, addReview, setIsSpeaking, isSpeaking } = useStore();
  const [selectedColor, setSelectedColor] = useState(selectedProduct?.colors[0] || '');
  const [analyzing, setAnalyzing] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [narrating, setNarrating] = useState(false);
  
  // Review form state
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [reviewSubmitting, setReviewSubmitting] = useState(false);

  if (!selectedProduct) return null;

  const handleAnalyze = async () => {
    setAnalyzing(true);
    try {
      const result = await geminiService.complexQuery(
        `Analyze this bag based on its description: "${selectedProduct.name} - ${selectedProduct.description}". Focus on machine-sewing precision, material durability, and why it's a luxury handmade piece.`
      );
      setAiAnalysis(result);
    } catch (e) {
      console.error(e);
    } finally {
      setAnalyzing(false);
    }
  };

  const handleNarrate = async () => {
    if (narrating) return;
    setNarrating(true);
    setIsSpeaking(true);
    try {
      const description = `This is the ${selectedProduct.name}. It is a signature ${selectedProduct.category} crafted from ${selectedProduct.material}. It features ${selectedProduct.durability}. Available for ${selectedProduct.price} Naira at Kojo Luxecraft.`;
      const audioBase64 = await geminiService.generateSpeech(description);
      if (audioBase64) {
        await playAudio(audioBase64);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setNarrating(false);
      setIsSpeaking(false);
    }
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    setReviewSubmitting(true);
    setTimeout(() => {
      addReview(selectedProduct.id, {
        userName: 'Artisan Enthusiast',
        rating: newRating,
        comment: newComment
      });
      setNewComment('');
      setNewRating(5);
      setReviewSubmitting(false);
    }, 800);
  };

  const avgRating = selectedProduct.reviews.length 
    ? (selectedProduct.reviews.reduce((s, r) => s + r.rating, 0) / selectedProduct.reviews.length).toFixed(1)
    : '5.0';

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="bg-white rounded-[40px] shadow-2xl overflow-hidden border border-purple-50">
        <div className="flex flex-col lg:flex-row">
          {/* Images */}
          <div className="w-full lg:w-1/2 p-8 flex flex-col gap-6 bg-gray-50/50">
             <div className="aspect-square bg-white rounded-[32px] overflow-hidden border border-purple-100 relative shadow-inner">
                <img 
                  src={selectedProduct.images[0]} 
                  alt={selectedProduct.name} 
                  className="w-full h-full object-cover"
                />
                <button 
                  onClick={handleNarrate}
                  className={`absolute top-6 right-6 p-4 rounded-full shadow-2xl border-2 transition-all ${narrating ? 'bg-[#7D0A99] border-white text-white animate-pulse' : 'bg-white border-purple-500 text-[#7D0A99] hover:scale-110 active:scale-90'}`}
                  aria-label="Listen to narration"
                >
                  <span className="text-2xl">{narrating ? '🔊' : '🎧'}</span>
                </button>
                {/* Logo mark */}
                <div className="absolute bottom-6 left-6 pointer-events-none opacity-20">
                   <img src={LOGO_IMG} className="h-10 grayscale brightness-0 invert" alt="" />
                </div>
             </div>
             <div className="grid grid-cols-4 gap-4">
                {[0,1,2,3].map(i => (
                  <div key={i} className="aspect-square rounded-2xl overflow-hidden border-2 border-transparent hover:border-[#7D0A99] cursor-pointer transition-all bg-white shadow-sm">
                    <img src={selectedProduct.images[0]} alt="" className={`w-full h-full object-cover ${i > 0 ? 'opacity-40 hover:opacity-100' : ''}`} />
                  </div>
                ))}
             </div>
          </div>

          {/* Details */}
          <div className="w-full lg:w-1/2 p-10 lg:p-16 space-y-10">
            <div>
              <div className="flex justify-between items-start gap-4">
                 <h1 className="text-4xl font-black text-gray-900 uppercase leading-none tracking-tighter">{selectedProduct.name}</h1>
                 <button className="text-gray-300 hover:text-red-500 transition-colors pt-1">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
                 </button>
              </div>
              <div className="flex items-center gap-4 mt-6">
                <span className="text-[#7D0A99] font-black text-xs tracking-[0.3em] uppercase">{selectedProduct.category} Collection</span>
                <div className="flex items-center gap-2 bg-purple-50 px-4 py-1.5 rounded-full text-xs font-black text-[#7D0A99]">
                   <span>⭐ {avgRating}</span>
                   <span className="text-purple-300 font-bold">({selectedProduct.reviews.length} Appraisals)</span>
                </div>
              </div>
            </div>

            <div className="border-y border-purple-50 py-8">
              <div className="flex items-baseline gap-6">
                <span className="text-5xl font-black text-gray-900">₦{selectedProduct.price.toLocaleString()}</span>
                {selectedProduct.oldPrice && (
                  <span className="text-2xl text-gray-300 line-through font-bold">₦{selectedProduct.oldPrice.toLocaleString()}</span>
                )}
              </div>
              <p className="text-green-600 text-xs font-black uppercase tracking-widest mt-4 flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-ping"></span>
                In Stock at Oshodi Studio
              </p>
            </div>

            <div className="space-y-8">
               <div>
                  <label className="text-[10px] font-black text-purple-300 uppercase tracking-[0.2em] block mb-4">Select Finish</label>
                  <div className="flex flex-wrap gap-3">
                    {selectedProduct.colors.map(color => (
                      <button 
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`px-6 py-3 rounded-xl border-2 transition-all text-xs font-black uppercase tracking-widest ${selectedColor === color ? 'border-[#7D0A99] bg-purple-50 text-[#7D0A99] shadow-lg' : 'border-gray-100 text-gray-400 hover:border-purple-200'}`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
               </div>

               <div className="grid grid-cols-2 gap-6">
                  <div className="bg-purple-50/50 p-6 rounded-2xl border border-purple-100/50">
                    <p className="text-[10px] font-black text-purple-300 uppercase tracking-widest mb-2">Core Material</p>
                    <p className="text-sm font-black text-gray-900">{selectedProduct.material}</p>
                  </div>
                  <div className="bg-purple-50/50 p-6 rounded-2xl border border-purple-100/50">
                    <p className="text-[10px] font-black text-purple-300 uppercase tracking-widest mb-2">Build Quality</p>
                    <p className="text-sm font-black text-gray-900">{selectedProduct.durability}</p>
                  </div>
               </div>

               <div>
                  <label className="text-[10px] font-black text-purple-300 uppercase tracking-widest mb-4 block">Designer Note</label>
                  <p className="text-gray-600 leading-relaxed text-sm font-medium">{selectedProduct.description}</p>
               </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-10">
              <button 
                onClick={() => addToCart(selectedProduct)}
                className="flex-grow bg-[#7D0A99] text-white py-5 rounded-2xl font-black text-sm uppercase tracking-[0.2em] hover:bg-[#6a0882] shadow-2xl shadow-purple-200 transition-all active:scale-[0.98] flex items-center justify-center gap-3"
              >
                Reserve in Cart
              </button>
              <button 
                onClick={() => { addToCart(selectedProduct); setPage('checkout'); }}
                className="flex-grow bg-black text-white py-5 rounded-2xl font-black text-sm uppercase tracking-[0.2em] hover:bg-gray-800 shadow-2xl transition-all active:scale-[0.98]"
              >
                Instant Purchase
              </button>
            </div>

            {/* AI Analyzer Button */}
            <div className="mt-12 pt-10 border-t border-purple-50">
               <button 
                onClick={handleAnalyze}
                disabled={analyzing}
                className="w-full flex items-center justify-center gap-3 bg-purple-50/30 text-[#7D0A99] py-4 rounded-2xl border-2 border-purple-100 hover:bg-purple-50 transition-all group"
               >
                 <span className={`text-xl transition-transform group-hover:rotate-12 ${analyzing ? 'animate-spin' : ''}`}>✨</span>
                 <span className="font-black uppercase text-[10px] tracking-[0.3em]">{analyzing ? 'Consulting Gemini...' : 'Bespoke AI Analysis'}</span>
               </button>

               {aiAnalysis && (
                 <div className="mt-6 bg-gradient-to-br from-purple-50 to-white p-8 rounded-3xl border border-purple-100 text-sm text-purple-900 animate-fade-in shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                       <img src={LOGO_IMG} className="h-16" alt="" />
                    </div>
                    <h4 className="font-black mb-4 flex items-center gap-3 text-[#7D0A99] uppercase tracking-widest border-b border-purple-100 pb-3 text-xs">
                       <span className="text-xl">🤖</span> KL Studio Intelligence
                    </h4>
                    <p className="whitespace-pre-wrap leading-relaxed font-medium">{aiAnalysis}</p>
                 </div>
               )}
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="border-t border-purple-50 p-10 lg:p-20 bg-gray-50/30">
           <div className="max-w-5xl mx-auto">
              <div className="text-center mb-16">
                 <h2 className="text-3xl font-black text-gray-900 uppercase tracking-tighter mb-4">Client Appraisals</h2>
                 <div className="h-1 w-20 bg-[#7D0A99] mx-auto rounded-full"></div>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                 {/* Review List */}
                 <div className="space-y-8">
                    {selectedProduct.reviews.length > 0 ? (
                      selectedProduct.reviews.map(review => (
                        <div key={review.id} className="bg-white p-8 rounded-3xl shadow-sm border border-purple-50 hover:shadow-xl transition-all group">
                           <div className="flex justify-between items-center mb-4">
                              <span className="font-black text-gray-900 text-sm uppercase tracking-widest">{review.userName}</span>
                              <span className="text-[10px] text-purple-200 font-bold">{review.date}</span>
                           </div>
                           <div className="flex text-pink-400 text-xs mb-4">
                              {[...Array(5)].map((_, i) => (
                                <span key={i} className="mr-0.5">{i < review.rating ? '★' : '☆'}</span>
                              ))}
                           </div>
                           <p className="text-gray-600 text-sm font-medium leading-relaxed italic">"{review.comment}"</p>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-20 text-purple-200 font-black uppercase tracking-widest text-sm border-2 border-dashed border-purple-100 rounded-3xl">
                        Awaiting first curation appraisal
                      </div>
                    )}
                 </div>

                 {/* Review Form */}
                 <div className="bg-white p-10 rounded-[40px] shadow-2xl border border-purple-50 self-start">
                    <h3 className="font-black text-xl mb-8 uppercase tracking-tighter text-gray-900">Appraise this Bag</h3>
                    <form onSubmit={handleReviewSubmit} className="space-y-8">
                       <div>
                          <label className="text-[10px] font-black text-purple-300 uppercase tracking-widest mb-4 block">Rating</label>
                          <div className="flex gap-4">
                             {[1,2,3,4,5].map(star => (
                               <button 
                                key={star}
                                type="button"
                                onClick={() => setNewRating(star)}
                                className={`text-4xl transition-all transform hover:scale-110 ${newRating >= star ? 'text-[#7D0A99]' : 'text-gray-100'}`}
                               >
                                 ★
                               </button>
                             ))}
                          </div>
                       </div>
                       <div className="group">
                          <label className="text-[10px] font-black text-purple-300 uppercase tracking-widest mb-4 block group-focus-within:text-[#7D0A99]">Experience Notes</label>
                          <textarea 
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                            placeholder="Describe the machine-stitching and overall feel..."
                            className="w-full p-6 text-sm bg-gray-50 border-2 border-transparent focus:border-[#7D0A99] rounded-2xl h-40 outline-none focus:bg-white transition-all font-medium"
                            required
                          ></textarea>
                       </div>
                       <button 
                        type="submit"
                        disabled={reviewSubmitting}
                        className="w-full bg-black text-white py-5 rounded-2xl font-black uppercase text-xs tracking-[0.3em] hover:bg-[#7D0A99] shadow-2xl transition-all flex items-center justify-center gap-3 active:scale-95"
                       >
                         {reviewSubmitting ? 'Recording...' : 'Publish Appraisal'}
                       </button>
                    </form>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsPage;
