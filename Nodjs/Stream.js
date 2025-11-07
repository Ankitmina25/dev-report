// import fs from 'fs'
const fs=require('fs')
const ReadStream=fs.createReadStream('AsyncFile.txt',{encoding:'utf-8'})

ReadStream.on("data",(chunk)=>{
    console.log("recevied chunk", chunk)
})

ReadStream.on("end",()=>{
    console.log("Finished chunk")
})

ReadStream.on("error",(err)=>{
    console.log("error in reading the file", err)
})


