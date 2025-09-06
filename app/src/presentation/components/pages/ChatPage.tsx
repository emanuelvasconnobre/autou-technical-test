import React, { useState, useRef, useEffect, FC, KeyboardEvent } from "react";
import Head from "next/head";
import { Send, Mail, Loader2, Paperclip } from "lucide-react";
import MessageBubble, { Message } from "../organisms/MessageBubble";
import FileUploader from "../organisms/FileUploader";
import { InternalClassificationRepositoryImpl } from "@/infrastructure/repositories/internal.classification.repository.impl";
import { InternalClassifyUsecase } from "@/application/api/chat/internal.classify.usecase";
import Modal from "../templates/Modal";

const repository = new InternalClassificationRepositoryImpl();
const classifyUsecase = new InternalClassifyUsecase(repository);

const ChatPage: FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [textInput, setTextInput] = useState("");
  const [open, setOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleFileSelect = async (file: File) => {
    setIsUploading(true);
    setOpen(false);

    const userMessage: Message = {
      id: Date.now(),
      isUser: true,
      type: "upload",
      context: {
        fileName: file.name,
        fileSize: (file.size / 1024).toFixed(1) + " KB",
        fileType: file.type || "text/plain",
      },
    };

    setMessages((prev) => [...prev, userMessage]);

    const response = await classifyUsecase.execute({
      file: {
        filename: file.name,
        content: file,
      },
    });

    if (response.success && response.data) {
      const responseMessage: Message = {
        id: Date.now() + 1,
        isUser: false,
        type: "response",
        context: {
          isProductive: response.data.data.is_productive,
          confidence: response.data.data.confidence * 100,
          reasoning: response.data.data.reasoning,
          suggestions: response.data.data.suggestions,
        },
      };

      setMessages((prev) => [...prev, responseMessage]);
      setIsUploading(false);
    } else {
      const responseMessage: Message = {
        id: Date.now() + 1,
        isUser: false,
        type: "error",
        context: {
          message:
            response.error?.message ??
            "Ocorreu um erro no processamento deste conteúdo, por favor tente novamente mais tarde.",
        },
      };

      setMessages((prev) => [...prev, responseMessage]);
      setIsUploading(false);
    }
  };

  const handleTextSubmit = async () => {
    if (!textInput.trim()) return;

    const userMessage: Message = {
      id: Date.now(),
      isUser: true,
      type: "upload",
      context: {
        fileName: "Text Input",
        fileSize: (textInput.length / 1024).toFixed(1) + " KB",
        fileType: "text/plain",
      },
    };

    setMessages((prev) => [...prev, userMessage]);
    setTextInput("");
    setIsUploading(true);

    const response = await classifyUsecase.execute({
      text: textInput,
    });

    if (response.success && response.data) {
      const responseMessage: Message = {
        id: Date.now() + 1,
        isUser: false,
        type: "response",
        context: {
          isProductive: response.data.data.is_productive,
          confidence: response.data.data.confidence * 100,
          reasoning: response.data.data.reasoning,
          suggestions: response.data.data.suggestions,
        },
      };

      setMessages((prev) => [...prev, responseMessage]);
      setIsUploading(false);
    } else {
      const responseMessage: Message = {
        id: Date.now() + 1,
        isUser: false,
        type: "error",
        context: {
          message:
            response.error?.message ??
            "Ocorreu um erro no processamento deste conteúdo, por favor tente novamente mais tarde.",
        },
      };

      setMessages((prev) => [...prev, responseMessage]);
      setIsUploading(false);
    }
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleTextSubmit();
    }
  };

  return (
    <>
      <Head>
        <title>Chat - EmailAnalyzer</title>
      </Head>
      <Modal isOpen={open} onClose={() => setOpen(false)}>
        <FileUploader
          onFileSelect={handleFileSelect}
          isUploading={isUploading}
        />
      </Modal>
      <div className="flex flex-col h-[calc(100vh-80px)]">
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-5xl mx-auto px-6 py-8">
            {messages.length === 0 ? (
              <div className="text-center py-16">
                <Mail className="w-10 h-10 min-sm:w-16 min-sm:h-16 text-sky-400 mx-auto mb-6" />
                <h2 className="text-lg min-sm:text-2xl font-bold text-white mb-4">
                  Analista de produtividade
                </h2>
                <p className="text-gray-300 text-md min-sm:text-lg mb-8 max-w-2xl mx-auto">
                  Faça o upload de um email ou cole seu conteúdo para analisar
                  seu nível de produtividade.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {messages.map((message) => (
                  <MessageBubble key={message.id} message={message} />
                ))}
                {isUploading && (
                  <div className="flex justify-start">
                    <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 shadow-lg">
                      <div className="flex items-center space-x-3">
                        <Loader2 className="w-5 h-5 text-sky-400 animate-spin" />
                        <span className="text-gray-300">
                          Analisando conteúdo...
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        <div className="border-t border-white/10 bg-white/5 backdrop-blur-md">
          <div className="max-w-5xl mx-auto px-6 py-6">
            <div className="space-y-4">
              <div className="flex space-x-2 min-sm:space-x-3">
                <button
                  onClick={() => setOpen(true)}
                  disabled={isUploading}
                  className="px-4 min-md:px-6 py-3 bg-sky-600 text-white rounded-xl hover:bg-sky-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
                >
                  <Paperclip className="w-5 h-5" />
                </button>
                <textarea
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Por favor cole aqui o conteúdo do seu email..."
                  className="flex-1 text-xs min-sm:text-base bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-sky-400 resize-none"
                  rows={2}
                  disabled={isUploading}
                />
                <button
                  onClick={handleTextSubmit}
                  disabled={!textInput.trim() || isUploading}
                  className="px-4 min-md:px-6 py-3 bg-sky-600 text-white rounded-xl hover:bg-sky-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
                >
                  <Send className="w-5 h-5" />
                  <span>Analisar</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ChatPage;
