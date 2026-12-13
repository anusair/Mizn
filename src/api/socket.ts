import { io } from "socket.io-client";

const socket = io(process.env.EXPO_PUBLIC_SERVER_URL, {
  transports: ["polling"],
  timeout: 10000,
});

export default socket;
