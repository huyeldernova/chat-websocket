import SockJS from "sockjs-client";
import { Client } from "@stomp/stompjs";

let stompClient: Client | null = null;
let isConnected = false;

const createStompClient = () => {
  if (typeof window === 'undefined') {
    return null;
  }

  const token = localStorage.getItem('accessToken');

  if (!token) {
    console.warn("No access token found, trying websocket connection without auth for testing");
  }

  const socket = new SockJS(`${process.env.NEXT_PUBLIC_API_BASE || "http://localhost:8080"}/ws`);

  const client = new Client({
    webSocketFactory: () => socket,
    connectHeaders: token ? {
      Authorization: `Bearer ${token}`
    } : {},
    onConnect: () => {
      console.log("Connected to websocket");
      isConnected = true;
    },
    onStompError: (frame) => {
      console.error("STOMP error", frame);
      isConnected = false;
    },
    onWebSocketClose: () => {
      console.log("Websocket connection closed");
      isConnected = false;
    }
  });

  client.activate();
  return client;
};

stompClient = createStompClient();

export default stompClient;

export const isWebsocketConnected = () => isConnected;


