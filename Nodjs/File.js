const fs=require('fs')
// sync methods (blocking method)
// Create a file/ Write a file
fs.writeFileSync('file.txt', "Write te file by sync methods")
console.log("file is written by sync methods as file.txt")
fs.writeFile('AsyncFile.txt', 'hello async file system',(err)=>{
    if(err){
        console.log("error while creating the file" , err)
    }else{
        console.log("file created successfully")
    }
})

console.log("Hello LPU")
console.log("Hello LPU")
console.log("Hello LPU")
console.log("Hello LPU")
// Read Operation
fs.readFileSync('file.txt', 'utf-8')
console.log("File read Successfully")
fs.readFile('file.txt','utf-8',(err, data)=>{
    if(err){
        console.log(err)
    }
    else{
        console.log("data of file: ", data)
    }
})

fs.copyFileSync('file.txt','copyFile.txt')
console.log("file copied sync")

fs.copyFile('file.txt','copyFileAsync.txt',(err)=>{

})
// fs.unlinkSync('file.txt')
// console.log('deleted file')

fs.appendFileSync('result.txt','/n new data entered')

const stats = fs.statSync("file.txt")
console.log(" File info: ",stats.isFile())
console.log('file size is ', stats.size, "bytes")
console.log("File created", stats.birthtime)


fs.mkdirSync(' ./NODECLASS')
console.log("dir created Successfully")
