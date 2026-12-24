import { io } from "socket.io-client";

const socket = io("https://back.sheep.eureka.wf", {
    transports: ["websocket"],
});

export default socket;