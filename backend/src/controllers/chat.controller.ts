import { Request, Response } from "express";
import { Message } from "../types.js";
import { OpenAI } from "openai";
import { getSystemPrompt } from "../utils/system_prompt.js";
import { HiteshData, PiyushData } from "../utils/userData.js";
import z from "zod";
import { handleToolCall, tools } from "../utils/toolCall.js";
import { logger } from "../utils/log.js";
import { zodResponseFormat } from "openai/helpers/zod";
import { AIconfig } from "../config.js";

type RequestBody = {
  username: string;
  messages: Message[];
};

const OutputSchema = z.object({
  type: z
    .literal("OUTPUT")
    .describe("The strict category identifier for the response format."),
  content: z
    .string()
    .describe("The generated response text from the AI model."),
});

const client = new OpenAI({
  apiKey: AIconfig.apiKey,
  baseURL: AIconfig.baseURL,
});

export const getAiResponse = async (req: Request, res: Response) => {
  try {
    const { username, messages }: RequestBody = req.body;
    if (!username || !messages) {
      return res.status(400).json({
        success: false,
        error: "Missing required fields: userName and message",
      });
    }
    const formattedMsgs = messages.map(({ role, content }) => ({
      role,
      content,
    }));

    let MESSAGES_DB: OpenAI.Chat.Completions.ChatCompletionMessageParam[] = [];

    // create system prompt:
    const data =
      username === HiteshData.githubUsername ? HiteshData : PiyushData;
    MESSAGES_DB.push({ role: "system", content: getSystemPrompt(data) });
    MESSAGES_DB = MESSAGES_DB.concat(formattedMsgs);

    // call ai in loop:
    let output: { role: string; content: string } | null = null;
    logger("clear");
    let i = 0;
    while (i < 8) {
      logger("iteration:", i + 1);
      try {
        const result = await client.chat.completions.parse({
          model: AIconfig.model,
          messages: MESSAGES_DB,
          response_format: zodResponseFormat(OutputSchema, "output_formatting"),
          tools: tools,
        });

        const choice = result.choices[0];
        const message = choice.message;

        if (message.tool_calls && message.tool_calls.length > 0) {
          logger("total: tool call requested:", message.tool_calls.length);

          // push the assistant's tool-call message to history (required by the API)
          MESSAGES_DB.push({
            role: "assistant",
            content: message.content,
            tool_calls: message.tool_calls,
          });

          for (const toolCall of message.tool_calls) {
            const { id: call_id, function: fn } = toolCall;
            const { name, arguments: argms } = fn;

            // duplicate tool call check:

            // Parse arguments safely
            const args = JSON.parse(argms);
            // call actual tool
            logger("executing too call", name);

            let toolResult = await handleToolCall(name, args);
            if (typeof toolResult !== "string") {
              toolResult = JSON.stringify(toolResult);
            }
            if (toolResult.length > 800) {
              toolResult = toolResult.substring(0, 800);
            }

            // push the output to history
            MESSAGES_DB.push({
              role: "tool",
              tool_call_id: call_id, // Match the call_id from the model's block
              content: toolResult,
            });
            logger("tool call done with result:", toolResult);
          }
          logger("========================");
          logger("after tool call and push msg db look like");
          logger(MESSAGES_DB);
          logger("========================");
        } else {
          // no tool calls -> final structured answer
          const finalStructuredData = message.parsed;
          logger(
            "no tool calls -> sending to client:",
            finalStructuredData?.content
          );
          output = {
            role: "assistant",
            content: finalStructuredData?.content || "Something went wrong!!",
          };
          break;
        }
      } catch (error) {
        logger(error);
        output = null;
        break;
      }
      i++;
    }
    if (!output) {
      throw new Error("getAiResponse error");
    }
    res.status(201).json({ success: true, data: output });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Server error" + (error as Error).message,
    });
  }
};
