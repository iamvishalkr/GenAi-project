export interface Message {
    id: number;
    content: string;
    role: 'user' | 'assistant';
    timestamp: string;
}

export type userDataType = {
    userName: string;
    bio: string;
    persona: string;
    ytChannelId: string
    githubUsername: string,
    exampleResponseA: string,
    exampleResponseB: string,
}