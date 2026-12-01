import { access, mkdir, readFile, writeFile } from 'node:fs/promises';
import { gunzipSync } from 'node:zlib';

async function firstExisting(paths){
  for (const p of paths){
    try { await access(p); return p; } catch {}
  }
  throw new Error('NexAI Connect V2 asset not found');
}

const source=await firstExisting([
  'assets/index.html.gz',
  'nexai-connect-v2/assets/index.html.gz'
]);
await mkdir('public',{recursive:true});
const html=gunzipSync(await readFile(source));
await writeFile('public/index.html',html);
console.log('NexAI Connect V2 production bundle:',source,html.length,'bytes');

// Social previews are emitted in the server-delivered HTML, including compressed builds.
const socialFs=await import('node:fs/promises');
const socialPath='public/index.html';
let socialHtml=await socialFs.readFile(socialPath,'utf8');
const socialLogo=socialHtml.match(/data:image\/(webp|png|jpeg);base64,([A-Za-z0-9+/=]+)/i);
if(socialLogo){const ext=socialLogo[1]==='jpeg'?'jpg':socialLogo[1];await socialFs.writeFile('public/nexai-share.'+ext,Buffer.from(socialLogo[2],'base64'));const root='https://nexai-connect-v2.vercel.app',title='NexAI Connect — Telegram multi-session',description='Connectez votre compte Telegram et gérez vos sessions NexAI.',image=root+'/nexai-share.'+ext;const tags='<link rel="canonical" href="'+root+'/"><meta property="og:type" content="website"><meta property="og:site_name" content="NexAI Connect"><meta property="og:title" content="'+title+'"><meta property="og:description" content="'+description+'"><meta property="og:url" content="'+root+'/"><meta property="og:image" content="'+image+'"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="'+title+'"><meta name="twitter:description" content="'+description+'"><meta name="twitter:image" content="'+image+'">';socialHtml=socialHtml.replace(/<meta\b[^>]*(?:name|property)=["'](?:og:|twitter:)[^>]*>/gi,'').replace(/<link\b[^>]*rel=["']canonical["'][^>]*>/gi,'').replaceAll('https://tresor-hontonnou.zone.id','https://tresor-hontonnou-portfolio-six.vercel.app').replace(/<\/head>/i,tags+'</head>');await socialFs.writeFile(socialPath,socialHtml)}else{console.warn('No embedded NexAI logo found for preview');}
