import { ResponseMessage } from "../organisms/MessageBubble";
import { FC } from "react";
import SuggestionCard from "../organisms/SuggestionCard";
import { AlertCircle, CheckCircle2, Lightbulb, XCircle } from "lucide-react";

type Props = {
  message: ResponseMessage;
};

const ResponseMessageCard: FC<Props> = ({ message }) => (
  <div className="flex justify-start mb-6">
    <div className="max-w-4xl bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 shadow-lg">
      <div className="space-y-6">
        <div className="flex items-center space-x-3 mb-4">
          {message.context.isProductive ? (
            <CheckCircle2 className="w-6 h-6 text-green-400" />
          ) : (
            <XCircle className="w-6 h-6 text-red-400" />
          )}
          <span
            className={`font-semibold text-md min-sm:text-lg ${
              message.context.isProductive ? "text-green-400" : "text-red-400"
            }`}
          >
            {message.context.isProductive ? "Email produtivo" : "Email não produtivo"}
          </span>
          <span className="text-gray-400 text-sm">
            {message.context.confidence}% de confiança
          </span>
        </div>

        <div className="bg-white/5 rounded-xl p-4">
          <h3 className="text-white font-semibold mb-3 flex items-center">
            <AlertCircle className="w-5 h-5 mr-2 text-sky-400" />
            Análise do conteúdo
          </h3>
          <p className="text-gray-300 leading-relaxed">{message.context.reasoning}</p>
        </div>

        {message.context.suggestions && message.context.suggestions.length > 0 && (
          <div className="bg-white/5 rounded-xl p-4">
            <h3 className="text-white font-semibold mb-4 flex items-center">
              <Lightbulb className="w-5 h-5 mr-2 text-yellow-400" />
              Sugestão de resposta
            </h3>
            <div className="space-y-3">
              {message.context.suggestions.map((suggestion, index) => (
                <SuggestionCard
                  key={index}
                  suggestion={suggestion.text}
                  index={index + 1}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  </div>
);

export default ResponseMessageCard;
