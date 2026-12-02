import { signInWithPopup, GoogleAuthProvider, GithubAuthProvider } from "firebase/auth";
import auth from '../../firebase'
export async function google() {
    await signInWithPopup(auth, new GoogleAuthProvider())
       
}

export async function github() {
    const provider = new GithubAuthProvider();
    provider.addScope("user:email");
    await signInWithPopup(auth, provider);
}


