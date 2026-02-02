import axios from "axios";

export const API = {
  postMessage: (data) => axios.post('/messages.json', data), 
  deleteChat: () => axios.delete('/messages.json')
}