
export default async (
    endPoint: string,
    options: RequestInit = {}
): Promise<Response> => {
    const url = `${import.meta.env.VITE_BACKEND_URL}/${endPoint}`;
    const requestOptions: RequestInit = {
        ...options,credentials:'include',
    };
    try {
        let res = await fetch(url, requestOptions);
        if (res.status === 401) {            
            const refreshRes = await fetch(
                `${import.meta.env.VITE_BACKEND_URL}/auth/refreshAccessToken`,
                {
                    credentials: "include",
                }
            );
            if (!refreshRes.ok) {
                throw new Error("Authentication Required");
            }
            res = await fetch(url, requestOptions);
        }
        return res;
    } catch (error) {
        throw error
    }
};
