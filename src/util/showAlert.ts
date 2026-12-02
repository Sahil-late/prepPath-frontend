import { toast, Bounce } from 'react-toastify'
import type {ToastOptions} from 'react-toastify'
type ToastType = "success" | "error" | "info" | "warning";

interface ToastMsg {
  msg?: string;
  duration?: number;
  theme?: ToastOptions["theme"];
  position?: ToastOptions["position"];
  type?: ToastType;
}
export default ({ msg = "🦄 Wow so easy!",
    duration = 5000,
    theme = "dark",
    position = "top-right",
    type}: ToastMsg = {}) => {
    if (!type) return toast(msg, {
        position,
        autoClose: duration,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        theme,
        transition: Bounce,
    });
    return toast[type](msg, {
        position,
        autoClose: duration,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        theme,
        transition: Bounce,
    });
}
