const files=["./", "./icon-192.png", "./icon-512.png", "./index.html", "./manifest.webmanifest", "./audio/G7-D-R2-Full.mp3", "./audio/G7-B-R2-Full.mp3", "./audio/G7-B-R2-Listening1.mp3", "./audio/G7-D-R2-Listening1.mp3", "./audio/G7-A-Listening2.mp3", "./audio/G7-C-R2-Full.mp3", "./audio/G7-B-R2-Listening2.mp3", "./audio/G7-D-R2-Listening2.mp3", "./audio/G7-E-R2-Full.mp3", "./audio/G7-E-R2-Listening1.mp3", "./audio/G7-C-R2-Listening2.mp3", "./audio/G7-E-R2-Listening2.mp3", "./audio/G7-A-Listening1.mp3", "./audio/G7-C-R2-Listening1.mp3", "./audio/G7-A-Full.mp3", "./assets/C2.png", "./assets/A4.png", "./assets/D6.png", "./assets/C3.png", "./assets/C5.png", "./assets/B4.png", "./assets/E6.png", "./assets/B3.png", "./assets/E1.png", "./assets/E5.png", "./assets/D4.png", "./assets/B1.png", "./assets/A0.png", "./assets/A2.png", "./assets/E3.png", "./assets/E2.png", "./assets/A1.png", "./assets/C6.png", "./assets/D5.png", "./assets/A5.png", "./assets/C4.png", "./assets/B5.png", "./assets/C1.png", "./assets/E4.png", "./assets/E0.png", "./assets/D2.png", "./assets/A6.png", "./assets/A3.png", "./assets/B2.png", "./assets/B0.png", "./assets/B6.png", "./assets/D3.png", "./assets/D1.png", "./assets/C0.png", "./assets/D0.png", "./pdf/EQ7_C_R2_QR.pdf", "./pdf/EQ7_A_Listening_QR.pdf", "./pdf/EQ7_E_R2_QR.pdf", "./pdf/EQ7_D_R2_QR.pdf", "./pdf/EQ7_B_R2_QR.pdf"];
const id='eq7-v20-20261218-05'
const hashes={"./icon-192.png": "5f983aaa25c370437d914ac296a075919b8a55db2b3582484cf9a1cd4593ad47", "./icon-512.png": "90c81c8a4d1a859d6104e6ce06fa7943183792e23a1e4b8fb9f479cdd707b2c0", "./index.html": "577eaa50f1021e718d33db943336a5f63d6c9bc10f3506c7596a3a43465b8ade", "./manifest.webmanifest": "fae1722b1d9f4b46166efd9e812a647561a401a6220b46b2e6f71cd6dffa3ec1", "./audio/G7-D-R2-Full.mp3": "efd3764ca0f279c94b52f4aabae5f06ef3c11e72312e3ed14cbbfe87b06eacfd", "./audio/G7-B-R2-Full.mp3": "3a8d7acf23ba101157091c8c06bb2b6fc96ed2331954d284dd5dc9570393af08", "./audio/G7-B-R2-Listening1.mp3": "eea011bcf0fb80d27212d839402dbb3eb9f717b8dbc8a709dcc3188ee0c2ae04", "./audio/G7-D-R2-Listening1.mp3": "f78d5924ae0d944be725f60d331e13af4bcf86378d7633b2a8d7380e663270d7", "./audio/G7-A-Listening2.mp3": "b68c7dbbae73ff26364bc822522fdf2969d7064dab734c7fc7baabcb760be887", "./audio/G7-C-R2-Full.mp3": "0ec87e3ac054699cd22b90903e0c7751e14b90820dba2ceaed963ade3899bc74", "./audio/G7-B-R2-Listening2.mp3": "94f4d3ed5c84e628e290915d037d7b93babe02be3586db5cdd3bca375790a4fa", "./audio/G7-D-R2-Listening2.mp3": "e4b2876061c79f37943696d3e5384124cd5fdb999f89a5b85f05c0857c7a6a92", "./audio/G7-E-R2-Full.mp3": "960223b8679a420d7f0c2aa07f554d46dd141ce8f0956a6ee87115a6170f3f86", "./audio/G7-E-R2-Listening1.mp3": "9fba0f13e160444581d4fb4857b100962f6bc54632e1cb1008cc0875450e2e27", "./audio/G7-C-R2-Listening2.mp3": "b8b70a106c021aa466d67e9ba4901638d995458703624f9aadca6e7ffe552a91", "./audio/G7-E-R2-Listening2.mp3": "dbb2942769091f8bea56568ffd9c8eca9847b8b6b033ec260dcfe4985f8db610", "./audio/G7-A-Listening1.mp3": "d9e999b83807a04a690b6dc2bfba8d608574f66f8feb86f16ef2ba3fe740c4e9", "./audio/G7-C-R2-Listening1.mp3": "bb3739e34dad91a50a7104243848d96b5a8fd134271350411e91616f24e7448e", "./audio/G7-A-Full.mp3": "79b1edf22644fa0bf38c004e21eba7b043c51a5c57aa0fdd36d74004d1da528a", "./assets/C2.png": "ab0a467b0fe3ba58a04bf5ee958da3ef01cdfe730f9386d286d002c7a6d0e969", "./assets/A4.png": "fcdfd2422113802628965e77db34b21361fe559a5966d70c455cb20c81c593e4", "./assets/D6.png": "2cdd24870a54e99d3fd6abd1c2f57ae22d53efa714c275a701369f3677e02df7", "./assets/C3.png": "65875f1a9b6bd472884e2c0c2958826c3b23e37e1084b4d7feddba3e7bb779bc", "./assets/C5.png": "6563fb77cd8d4a2e79789200b20b1bb2ab6ebf544f3f3280c4046e0df49ac405", "./assets/B4.png": "edb2935f033f6f1522b4e2cba895b6d3bc7e105e8a594d03dbb0fcf904b346bb", "./assets/E6.png": "479fd44fbacf716118a925b801f275239357263a0cdf181a49fd4a4f65a7139e", "./assets/B3.png": "e4661e80f06d150c531743a93dd6a6204e85fb4f19e863018ffa7c48788446cd", "./assets/E1.png": "32ddc29c7c42a33842b9a522bdba3a20ee6d8265d3ce1ae8298bbcd5f3901b9a", "./assets/E5.png": "17d6e2d0f482b2ca5bdfbf3666de72a1b61682435e2fca695a72e5cd91b90ed9", "./assets/D4.png": "3bfb537b2f4962481870364a53d2f874da1b8fc1e6b0b60a37841da56ef1e7a2", "./assets/B1.png": "6827c9bbf229e02a9a0534c2df016ae45e83b16f494033174ba2debc702a5da9", "./assets/A0.png": "0be7ad31607745690e090e32e3f6d6a8fcc0f86edeb05662b329a9c1909f8441", "./assets/A2.png": "0f4ec5aaa5cc38ecd6cf5b1818785cbd6de4d08891f89e07885e91dd03ba55ff", "./assets/E3.png": "3f0d6b0e61a40f20ce6a0c66bf1e528b28c89d0d1a7618fa6be9ee6e086f448e", "./assets/E2.png": "a57dbfd848ed79570d2fce67bcd04c737a9fba644df498d4caf4635984aae6e3", "./assets/A1.png": "c647153b4f8cbbb44ea81ab7f405d5ef45785da8d2357644868499948685b706", "./assets/C6.png": "775a8ca1cba4585d10538179972acec84e7c108c3b06feb823420bdc3d287cc4", "./assets/D5.png": "964dfd7c8f6ffd24b141ae1add70032469d6f3a261b0781e70af7d0398722f8b", "./assets/A5.png": "70ec9d8bcce8807e262cc50c29c4f26c5eebdde19bc606dfe24dd331178716fa", "./assets/C4.png": "27cbcf4ec6f1858e909f688bdeae1f0267d6cea3256b1964b8aa34ddd886222a", "./assets/B5.png": "68293dd7ff452032bc95f0e6da569478c63e8f97a0d85f399115333b4d396954", "./assets/C1.png": "6ace42acd0db59f316855309abcabcfbd9a2ed1a66c77ba2b9378b6a24a7e735", "./assets/E4.png": "e3887ed068134a1badc1ae05590fdba5d62fdb410eed7ebc80d0863c773fda3a", "./assets/E0.png": "2b664130bc2636fa91bfb9055a15e0e54434fe8285d7fe8f75e9b9fc0768080f", "./assets/D2.png": "f519812a34bbda491eb3272d33bfed5911b6f5c4358088577623581d0fc7b476", "./assets/A6.png": "925a310e3815521530b16a7137775d4145f7b3c366667cfd35f1df21b6f5f042", "./assets/A3.png": "bdcb7bf6b2f5a9ebadb7f28ddb19b4fc479da3f6305336c8b9b8c3239db44037", "./assets/B2.png": "7c0b8389c34249b554381e0b382420e0b1cdb1b0537a16978ebbaf5836f52787", "./assets/B0.png": "032bec1a1c0aca3b97c342f1601498de00449abedc6301a114a634dd9da2b432", "./assets/B6.png": "70cec5c26dafe99f4788e9104797f94730f70e91ecbc53d9cac0895b330a974f", "./assets/D3.png": "d3eb2657c8e89452ed63f9a2dd19d045f55e30a046eee724e2828a9bbd0999c0", "./assets/D1.png": "08830cb9e91ec698b6a9512b89854009a226fbf3d88949bbacb82c6234d26a79", "./assets/C0.png": "9c4fac2856de7aae52bc494423e005077eb699376a930642b702130e3917548c", "./assets/D0.png": "c1b7daef14259546308e2481c9de9572c16426a94a68f99623f9f68f7813c726", "./pdf/EQ7_C_R2_QR.pdf": "a5ab0e77f5be93572372d0aa74f8b0cdd5ca7ae8b1047856d8f3624c565123fb", "./pdf/EQ7_A_Listening_QR.pdf": "7c99bb58272a6e45e8c98434d230f6079b39897fdd9b506fe5f732f86162790a", "./pdf/EQ7_E_R2_QR.pdf": "871ca7c1c9529823a276966f3f3b22e3d6a7fc789df3bd5d0c52135e30f88ce8", "./pdf/EQ7_D_R2_QR.pdf": "82ec19d01527b4fe0621c6a9a42cce61db81469af5ec608d01b24cb4068b9b54", "./pdf/EQ7_B_R2_QR.pdf": "4d950c8a83eb1c88b586bf52ed9e392fa6f7ededdd35495e300cbb480fc1818f"}
async function installAll(){
 const c=await caches.open(id),q=Object.keys(hashes)
 let n=0
 async function job(){
  while(q.length){
   const url=q.shift()
   if(!(await c.match(url))){
    for(let i=0;i<3;i++){
     try{
      const r=await fetch(url+(i?'?eq7retry='+i:''),{cache:'reload'})
      if(r.status!==200)throw Error(url)
      const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',await r.clone().arrayBuffer())),b=>b.toString(16).padStart(2,'0')).join('')
      if(hash!==hashes[url])throw Error(url)
      await c.put(url,r);break
     }catch(err){if(i===2)throw err;await new Promise(r=>setTimeout(r,800*(i+1)))}
    }
   }
   n++
   for(const client of await clients.matchAll({includeUncontrolled:true}))if(client.url.startsWith(self.registration.scope))client.postMessage({eq7:'progress',n})
  }
 }
 await Promise.all(Array.from({length:4},job))
 await c.put('./',await c.match('./index.html'))
 await self.skipWaiting()
}
self.addEventListener('install',e=>e.waitUntil(installAll()))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return
 e.respondWith((async()=>{
 const r=await (await caches.open(id)).match(e.request,{ignoreSearch:true})
 if(!r)return fetch(e.request)
 const q=e.request.headers.get('range')
 if(!q)return r
 const a=/^bytes=(\d+)-(\d*)$/.exec(q),b=await r.blob()
 if(!a||+a[1]>=b.size)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+b.size}})
 const start=+a[1],end=a[2]?Math.min(+a[2],b.size-1):b.size-1
 return new Response(b.slice(start,end+1),{status:206,headers:{'Content-Range':'bytes '+start+'-'+end+'/'+b.size,'Content-Length':end-start+1,'Content-Type':b.type,'Accept-Ranges':'bytes'}})
 })())
})
