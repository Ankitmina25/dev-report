import fs, { read }  from 'fs';
const readStream =fs.createReadStream('./AsyncFile.txt',{
    encoding : 'utf -8', start:0 , end :4
})
readStream.on("data", (chunk)=>{
    console.log(" received chunk", chunk)
})
readStream.on("data",(chunk)=>{
    console.log(`sending the data in chunks $`)
    
})