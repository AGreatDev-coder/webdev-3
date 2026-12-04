const websocket=require("ws")

const wsServer=new websocket.Server({port:3000})

wsServer.on("connection",(socket)=>(
    socket.on("message",(msg)=>[
        socket.send(msg)
    ])
    socket.on("error",(err)=>[
        console.log(err)
    ])
))