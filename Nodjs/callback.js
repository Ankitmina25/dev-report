function MainFun(callback){
    console.log(" main fun running");
    callback();
}
function greet(){
    console.log("hello");
}
function user(callback){
    console.log('reading user data');
}
user(greet);
function sendEmail(recipietant,callback){
console.log('Sending the mail to the user ${recipietant}...');
setTimer(()=>{
    console.log("email is successfully deliverd");
    callback();
},3000)
}
function emailNotification(){
    
}