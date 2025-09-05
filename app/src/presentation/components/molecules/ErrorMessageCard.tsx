import { ErrorResponseMessage } from "../organisms/MessageBubble";
import { FC } from "react";

type Props = {
  message: ErrorResponseMessage;
};

const ErrorMessageCard: FC<Props> = ({ message }) => (
  <div className="flex justify-start mb-4">
    <div className="max-w-3xl bg-red-500 text-white rounded-2xl px-6 py-4 shadow-lg">
      <div className="flex items-start space-x-3">
        <div>
          <p className="font-medium mb-2">Erro</p>
          <p className="text-red-100 text-xs min-sm:text-sm">
            {message.context.message}
          </p>
        </div>
      </div>
    </div>
  </div>
);

export default ErrorMessageCard;
