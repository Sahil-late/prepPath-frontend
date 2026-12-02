import { signOut,getAuth } from "firebase/auth";
export default function () {
    const auth = getAuth()
    signOut(auth).then(() => {
        // Sign-out successful.
    }).catch((error) => {
        // An error happened.
        console.log(error);

    });
}