"""Generate the SDK-free RGBA texture module from the exact G31 artwork."""
import base64
import hashlib
import zlib
from PIL import Image

IMAGE_SHA = 'b604639b061520eb344929cb57fb99dbf0e9f69d982a5cb01cd3bf7afb277ccc'
W, H = 300, 571

def texture_module(path):
    assert hashlib.sha256(path.read_bytes()).hexdigest() == IMAGE_SHA
    with Image.open(path) as source:
        assert source.size == (W, H)
        im = source.convert('RGBA')
        raw = im.tobytes()
        assert len(raw) == W * H * 4
        alpha = raw[3::4]
        assert min(alpha) == 0 and max(alpha) == 255
        assert len(set(im.getdata())) > 2000, 'Full-colour artwork required'
    encoded = base64.b64encode(zlib.compress(raw, 9)).decode('ascii')
    digest = hashlib.sha256(raw).hexdigest()
    lines = [
        "'use strict';",
        "// Generated from G31 source SHA256: " + IMAGE_SHA,
        "const W=%d, H=%d;" % (W, H),
        "const raw=require('zlib').inflateSync(Buffer.from('" + encoded + "','base64'));",
        "if(raw.length!==W*H*4 || require('crypto').createHash('sha256').update(raw).digest('hex')!=='" + digest + "')throw Error('Invalid HD G31 texture');",
        "module.exports={raw,W,H};",
    ]
    return ("\n".join(lines)+"\n").encode('ascii')
