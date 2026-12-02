
import { useEffect, useState } from "react";
import {
    getRedirectResult,
    GoogleAuthProvider,
    GithubAuthProvider,
    onAuthStateChanged
} from "firebase/auth";

import auth from '../../firebase'

type AuthData = {
    user: String | null;
    providerId: string | null;
};

function useAuthData() {
    const [data, setData] = useState<AuthData | null>(null);

    useEffect(() => {
        async function socialAuth() {
            try {
                const result = await getRedirectResult(auth);
                // No redirect result available
                if (!result) {
                    console.log("No redirect result found");
                    return;
                }
                const user = result.user;
                let credential = null;
                if (result.providerId === "google.com") {
                    credential =
                        GoogleAuthProvider.credentialFromResult(result);
                } else if (result.providerId === "github.com") {
                    credential =
                        GithubAuthProvider.credentialFromResult(result);
                }
                setData(() => ({
                    user: user.email!,
                    providerId: result.providerId,
                }));
                console.log("User:", user);
                console.log("Credential:", credential);
            } catch (error) {
                console.error(error);
            }
        }

        socialAuth();

        // Listen for authentication state changes
        const unsubscribe = onAuthStateChanged(auth, (user) => {

            if (user) {
                if (!user?.email! && !user.providerData[0]?.providerId) return setData(null)
                setData(() => ({
                    user: user?.email! ?? user.providerData[0]?.email ?? null,
                    providerId:
                        user.providerData[0]?.providerId! ?? null,
                }));

            } else {
                setData(null);
            }
        });
        return () => unsubscribe()
    }, []);

    return data;
}

export default useAuthData;
