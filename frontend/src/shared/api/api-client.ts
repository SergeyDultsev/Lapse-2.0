const API_URL = import.meta.env.VITE_API_URL;

interface IApiFetchOptions extends RequestInit{
    skipAuthRetry?: boolean
}

export const apiFetch = async <T>(
    path: string,
    options: IApiFetchOptions = {}
): Promise<T> => {
    const url = `${API_URL}${path}`;

    const { body, headers, skipAuthRetry, ...rest } = options;

    const response = await fetch(url, {
        ...rest,
        headers: {
            'Content-Type': 'application/json',
            ...headers,
        },
        body: body ? JSON.stringify(body) : undefined,
    })

    if (response.status === 401 && !skipAuthRetry) {
        const refresh = await refreshSession();

        if (refresh) {
            return apiFetch<T>(path, { ...options, skipAuthRetry: true, ...rest });
        }
    }

    const payload: unknown = await response.json().catch(() => null);

    if (
        payload
        && typeof payload === 'object'
        && 'data' in payload
        && 'statusCode' in payload
    ) {
        return (payload as { data: T }).data;
    }

    return payload as T;
}

const refreshSession = async () => {
    const response= await fetch(`${API_URL}/auth/refresh`, {
        method: "POST",
        mode: "cors",
        credentials: "include",
    });

    if (response.ok) {
        return await response.json();
    }
}
