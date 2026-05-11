import { message } from "antd"

window.toastify = (msg, type) => message[type](msg)

export const getRandomId = () => {
    return Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);
};

