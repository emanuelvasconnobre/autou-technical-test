import { FC } from "react";
import UploadMessageCard from "../molecules/UploadMessageCard";
import ErrorMessageCard from "../molecules/ErrorMessageCard";
import ResponseMessageCard from "../molecules/ResponseMessageCard";

export type MessageBubbleSuggestion = {
  text: string;
  confidence: number;
  reasoning?: string;
};

type MessageTypes = "upload" | "response" | "error";

export type UploadContentMessage = {
  id: number;
  isUser: boolean;
  type: MessageTypes;
  context: {
    fileName: string;
    fileSize: string;
    fileType: string;
  };
};

export type ResponseMessage = {
  id: number;
  isUser: boolean;
  type: MessageTypes;
  context: {
    isProductive: boolean;
    confidence: number;
    reasoning: string;
    suggestions: MessageBubbleSuggestion[];
  };
};

export type ErrorResponseMessage = {
  id: number;
  isUser: boolean;
  type: MessageTypes;
  context: {
    message: string;
  };
};

export type Message =
  | UploadContentMessage
  | ResponseMessage
  | ErrorResponseMessage;

type Props = {
  message: Message;
};

const MessageBubble: FC<Props> = ({ message }) => {
  switch (message.type) {
    case "upload":
      return <UploadMessageCard message={message as UploadContentMessage} />;
    case "error":
      return <ErrorMessageCard message={message as ErrorResponseMessage} />;
    default:
      return <ResponseMessageCard message={message as ResponseMessage} />;
  }
};

export default MessageBubble;
