import fs from 'fs'
import zlib from 'zlib'
fs.writeFileSync("test.txt","this is test file")
    const Gzip = zlib.createGzip()
const input =fs.createReadStream("test.txt")
const output = fs.createWriteStream("test.txt.gz")
    input.pipe(Gzip).pipe(output)
    const gunzip =zlib.createReadStream
    const decompressFile=fs.createWriteStream("decompres")
    