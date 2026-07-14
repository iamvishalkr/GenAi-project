type MessageStatus =
    | "pending"
    | "streaming"
    | "complete"
    | "error";

export interface Message {
    id: string;
    content: string;
    role: 'user' | 'assistant';
    status: MessageStatus;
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