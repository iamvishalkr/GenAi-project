import OpenAI from "openai";
import { HiteshData, PiyushData } from "./userData.js";
import { logger } from "./log.js";

const ytApiKey = process.env.YT_API_KEY;

// 1. Define your tool
export const tools: OpenAI.Chat.Completions.ChatCompletionTool[] = [
  {
    type: "function",
    function: {
      strict: true,
      name: "getMyBio",
      description:
        "Retrieves the user's professional background and biography. ONLY call this if the user asks who you are, asks about your background, or asks 'about me'. Do NOT use for technical topics.",
      parameters: {
        type: "object",
        properties: { username: { type: "string" } },
        required: ["username"],
        additionalProperties: false,
      },
    },
  },
  {
    type: "function",
    function: {
      strict: true,
      name: "getGithubData",
      description:
        "Fetches GitHub repositories and code statistics. ONLY call this tool if the user explicitly asks about GitHub, source code, or repositories. Do NOT use for general programming questions.",
      parameters: {
        type: "object",
        properties: { endpoint: { type: "string", description:"A full github api endpoint url. example: https://api.github.com/users/..." } },
        required: ["endpoint"],
        additionalProperties: false,
      },
    },
  },
  {
    type: "function",
    function: {
      strict: true,
      name: "searchInYtChannel",
      description:
        "Searches the creator's YouTube channel videos for relevant tutorials and content. ONLY call this tool if the user explicitly asks for videos, links, channel content, or visual tutorials. Do NOT call this tool for general conversational queries or text-only advice.",
      parameters: {
        type: "object",
        properties: {
          username: { type: "string" },
          term: { type: "string" },
          limit: {
            type: ["number", "null"],
            description: "Optional maximum number of videos to return.",
          },
        },
        required: ["username", "term", "limit"],
        additionalProperties: false,
      },
    },
  },
];

export const getMyBio = (username: string) => {
  logger("tool_fn_getMyBio:: username::", username);
  if (username === HiteshData.githubUsername) {
    return HiteshData.bio;
  } else if (username === PiyushData.githubUsername) {
    return PiyushData.bio;
  } else {
    return `invalid username, it should be either ${HiteshData.githubUsername} or ${PiyushData.githubUsername} `;
  }
};

export const getGithubData = async (endpoint: string) => {
  logger("tool_fn_getGithubData:: endpoint::", endpoint);
  if (!endpoint.startsWith(`https://api.github.com/`)) {
    if (!endpoint.startsWith("/")) {
        endpoint = "/" + endpoint
    }
    try {
      const res = await fetch(`https://api.github.com${endpoint}`).then((res) =>
        res.text()
      );
      return res;
    } catch (error) {
      return `invalid api endpoint, must start with format: https://api.github.com/`;
    }
  }
  const res = await fetch(endpoint).then((res) => res.text());
  return res;
};

// ========== YOUTUBE DATA V3 API ===========
export const searchInYtChannel = async (
  username: string,
  term: string,
  limit?: number
) => {
  logger(
    "tool_fn_getYtRecentVideos:: username,term,limit ::",
    username,
    term,
    limit
  );
  if (!limit) {
    limit = 5;
  }
  if (!ytApiKey) {
    return "Error: YT_API_KEY environment variable is not defined";
  }
  let channelId = "";
  if (username === HiteshData.githubUsername) {
    channelId = HiteshData.ytChannelId;
  } else if (username === PiyushData.githubUsername) {
    channelId = PiyushData.ytChannelId;
  } else {
    return `invalid username, it should be either ${HiteshData.githubUsername} or ${PiyushData.githubUsername} `;
  }
  try {
    const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${channelId}&q=${encodeURIComponent(
      term
    )}&maxResults=${limit}&type=video&key=${ytApiKey}`;
    const response = await fetch(url);
    if (!response.ok) {
      const errText = await response.text();
      return `Error searching YouTube channel: ${errText}`;
    }
    const data = await response.json();
    const videos =
      data.items?.map((item: any) => ({
        title: item.snippet?.title,
        // description: item.snippet?.description,
        videoId: item.id?.videoId,
        publishedAt: item.snippet?.publishedAt,
      })) || [];
    return JSON.stringify(videos);
  } catch (error: any) {
    return `Error calling YouTube search API: ${error.message}`;
  }
};

export const handleToolCall = async (
  tool: string,
  args: null | { [x: string]: string }
) => {
  try {
    switch (tool) {
      case "getMyBio":
        if (!args || !args.username) {
          throw new Error("args not available");
        }
        return getMyBio(args.username);

      case "getGithubData":
        if (!args || !args.endpoint) {
          throw new Error("args not available");
        }
        return await getGithubData(args.endpoint);

      case "searchInYtChannel": {
        if (!args || !args.username || !args.term) {
          throw new Error("args not available");
        }
        const parsed = Number(args.limit);
        const limit = Number.isNaN(parsed) ? 5 : parsed;
        return await searchInYtChannel(args.username, args.term, limit);
      }
    }
    return `invalid tool ${tool}, make sure to use proper and correct available tools`;
  } catch (error) {
    return `something went wrong in tool arguments: ${JSON.stringify(args)}`;
  }
};
