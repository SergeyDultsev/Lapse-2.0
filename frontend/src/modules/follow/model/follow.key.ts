export const followKeys = {
    all: ['follow'] as const,
    followers: (userId?: string | null) => [...followKeys.all, 'followers', userId],
    subscribers: (userId?: string | null) => [...followKeys.all, 'subscribers', userId],
};