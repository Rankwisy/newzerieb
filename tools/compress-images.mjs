import sharp from 'sharp';import fs from 'fs';
const D=process.argv[2];
for(const f of fs.readdirSync(D).filter(x=>x.endsWith('.png'))){
  const n=f.replace('.png',''),w=n==='hero'?1920:1000;
  await sharp(D+'/'+f).resize({width:w,withoutEnlargement:true}).webp({quality:78}).toFile(D+'/'+n+'.webp');
  console.log(n,(fs.statSync(D+'/'+f).size/1024|0)+'KB ->',(fs.statSync(D+'/'+n+'.webp').size/1024|0)+'KB');
}
