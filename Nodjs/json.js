const student={
    "name": "ankit",
    "age":"23",
    "isEnrollee": true,
    "course": "BTech CSE"

}
console.log("Student data is ",student)

const arr=['a', 'w', 'w', 'hi']
console.log("array data is ",arr)

const JsonString=JSON.stringify(student)
console.log("Json string", JsonString)
console.log('type after stringify', typeof(JsonString))


const serverData='{"name" : "R", "age": 30, "RollNo": 787,"isEnrolled":true}'
const jsObject=JSON.parse(serverData)
console.log("data after parse",jsObject)
console.log("type after parse", typeof(jsObject))
