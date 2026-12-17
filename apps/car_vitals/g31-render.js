'use strict';
// A display-only G31 layer for the original M Vitals Tyres cards.
const {Canvas}=require('./kit/canvas');
const {raw,W,H,P}=require('./g31-asset');
const cache=new Map();
function makeLayer(w,h) {
    const layer=new Canvas(w,h);
    // Interpolate premultiplied colours so the transparent outline has no black halo.
    for(let y=0;y<h;y++) {
        const sy=Math.max(0,Math.min(H-1,(y+0.5)*H/h-0.5)), y0=Math.floor(sy), y1=Math.min(H-1,y0+1), fy=sy-y0;
        for(let x=0;x<w;x++) {
            const sx=Math.max(0,Math.min(W-1,(x+0.5)*W/w-0.5)), x0=Math.floor(sx), x1=Math.min(W-1,x0+1), fx=sx-x0;
            const idx=[raw[P+y0*W+x0],raw[P+y0*W+x1],raw[P+y1*W+x0],raw[P+y1*W+x1]];
            const weight=[(1-fx)*(1-fy),fx*(1-fy),(1-fx)*fy,fx*fy];
            let a=0,r=0,g=0,b=0;
            for(let i=0;i<4;i++){const p=idx[i]*4, v=weight[i]*raw[p+3]/255; a+=v;r+=v*raw[p];g+=v*raw[p+1];b+=v*raw[p+2];}
            if(a>0){const j=(y*w+x)*4;layer.d[j]=Math.round(r/a);layer.d[j+1]=Math.round(g/a);layer.d[j+2]=Math.round(b/a);layer.d[j+3]=Math.round(a*255);}
        }
    }
    return layer;
}
function drawG31(cv,cx,top,bh) {
    const target=cv.canvas || cv, k=cv.canvas ? cv.k : 1;
    const h=Math.round(bh*k), w=Math.round(Math.min(234,bh*0.62)*k);
    if(w<1 || h<1) return;
    const key=w+'x'+h;
    if(!cache.has(key)){if(cache.size>=4)cache.clear();cache.set(key,makeLayer(w,h));}
    target.blit(cache.get(key),Math.round(cx*k-w/2),Math.round(top*k));
}
module.exports={drawG31,makeLayer};
