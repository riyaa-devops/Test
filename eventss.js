const EventEmitter=require("events");
const events=new EventEmitter();
events.on("userjoined",()=>{
    console.log("user joined");
});
events.on("message recieved",()=>{
    console.log("message recieved");
});
events.on("userleft",()=>{
    console.log("user left");
});
events.emit("userjoined");
events.emit("message recieved");
events.emit("userleft");
