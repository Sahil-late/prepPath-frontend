import showAlert from './showAlert'
type identifierReq = {
    status:number,msg:string,duration?:number,theme?:string
}
export default ({status,msg,duration,theme}:identifierReq) => {
    if (status >= 200 && status < 300) {
        showAlert({ msg, type: "success" ,duration,theme});
    } else {
        showAlert({ msg, type: "error" , duration,theme});
    }
}