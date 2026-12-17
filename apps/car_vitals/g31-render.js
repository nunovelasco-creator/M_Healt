'use strict';
// Preserve both renderer dialects. The native mgu-render protocol does not accept
// the upstream Recorder.image upload, so cache a single full-colour raster layer
// at the card's logical pixel size. No low-resolution palette or enlarged blocks.
const {Canvas}=require('./kit/canvas');
const {Recorder,makeLayer:recordLayer,dropLayer}=require('./kit/record');
const {raw,W,H}=require('./g31-asset');
const software=new Map(), native=new Map();

function makeLayer(w,h) {
    const layer=new Canvas(w,h);
    // Fit without stretching the Touring's proportions; centre within the existing
    // tested footprint. Bilinear interpolation is performed with premultiplied alpha.
    const scale=Math.min(w/W,h/H), dw=W*scale, dh=H*scale;
    const left=(w-dw)/2, top=(h-dh)/2;
    const d=layer.d;
    for(let y=0;y<h;y++){
        const py=(y+.5-top)/scale-.5;
        if(py<-.5||py>H-.5)continue;
        const sy=Math.max(0,Math.min(H-1,py)), y0=Math.floor(sy),y1=Math.min(H-1,y0+1),fy=sy-y0;
        for(let x=0;x<w;x++){
            const px=(x+.5-left)/scale-.5;
            if(px<-.5||px>W-.5)continue;
            const sx=Math.max(0,Math.min(W-1,px)),x0=Math.floor(sx),x1=Math.min(W-1,x0+1),fx=sx-x0;
            const p0=(y0*W+x0)*4,p1=(y0*W+x1)*4,p2=(y1*W+x0)*4,p3=(y1*W+x1)*4;
            const a0=(1-fx)*(1-fy)*raw[p0+3],a1=fx*(1-fy)*raw[p1+3],
                a2=(1-fx)*fy*raw[p2+3],a3=fx*fy*raw[p3+3],a=a0+a1+a2+a3;
            const j=(y*w+x)*4;
            if(a>0){
                for(let c=0;c<3;c++)d[j+c]=Math.round((a0*raw[p0+c]+a1*raw[p1+c]+a2*raw[p2+c]+a3*raw[p3+c])/a);
                d[j+3]=Math.round(a);
            }
        }
    }
    return layer;
}

function recorderLayer(w,h) {
    const pixels=makeLayer(w,h).d, packed=new Uint32Array(pixels.buffer,pixels.byteOffset,w*h);
    return recordLayer(w,h,r=>{
        for(let y=0;y<h;y++){
            let x=0;
            while(x<w){
                const start=x++, index=y*w+start, color=packed[index], j=index*4;
                while(x<w && packed[y*w+x]===color)x++;
                if(pixels[j+3])r.fillRect(start,y,x-start,1,[pixels[j],pixels[j+1],pixels[j+2],pixels[j+3]]);
            }
        }
    });
}

function drawG31(cv,cx,top,bh) {
    const w=Math.round(Math.min(234,bh*.62)),h=Math.round(bh);
    if(w<1||h<1)return;
    const key=w+'x'+h;
    if(cv instanceof Recorder){
        if(!native.has(key)){
            if(native.size>=4){for(const v of native.values())dropLayer(v);native.clear();}
            native.set(key,recorderLayer(w,h));
        }
        cv.blit(native.get(key),Math.round(cx-w/2),Math.round(top));
        return;
    }
    const target=cv.canvas||cv,k=cv.canvas?cv.k:1,sw=Math.round(w*k),sh=Math.round(h*k),softKey=sw+'x'+sh;
    if(sw<1||sh<1)return;
    if(!software.has(softKey)){if(software.size>=4)software.clear();software.set(softKey,makeLayer(sw,sh));}
    target.blit(software.get(softKey),Math.round(cx*k-sw/2),Math.round(top*k));
}
module.exports={drawG31,makeLayer};
