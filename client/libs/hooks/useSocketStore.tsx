import { create } from 'zustand'
import { io, type Socket } from 'socket.io-client'

const normalizeSocketBaseUrl = (value: string) => value.replace(/\/api\/?$/, '').replace(/\/$/, '')

const rawBaseUrl =
  process.env.NEXT_PUBLIC_SERVER_BASE_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  'http://localhost:8000'

const baseURL = normalizeSocketBaseUrl(rawBaseUrl)

export interface SocketState {
  socket: Socket | null
  connectSocket: () => void
  disconnectSocket: () => void
}

export const useSocketStore = create<SocketState>((set, get) => ({
  socket: null as Socket | null,

  connectSocket: () => {
    const existingSocket = get().socket
    if (existingSocket) {
      return
    }
    const newSocket = io(baseURL, {
      transports: ['websocket'],
      withCredentials: true,
    })
    set({ socket: newSocket })
    newSocket.on('connect', () => {
      console.log('Connected to server')
    })
    newSocket.on('connect_error', (err) => {
      console.log('Socket connect_error:', err?.message || err)
    })
  },

  disconnectSocket: () => {
    const socket = get().socket
    if (!socket) return

    socket.disconnect()
    console.log('Client disconnect called')

    set({ socket: null })
  }
}))
