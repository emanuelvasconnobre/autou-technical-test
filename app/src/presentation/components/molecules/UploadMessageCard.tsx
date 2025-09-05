import { File } from "lucide-react";
import { UploadContentMessage } from "../organisms/MessageBubble";
import { FC } from "react";

type Props = {
  message: UploadContentMessage;
};

const UploadMessageCard: FC<Props> = ({ message }) => (
  <div className="flex justify-end mb-4">
    <div className="max-w-3xl bg-purple-600 text-white rounded-2xl px-6 py-4 shadow-lg">
      <div className="flex items-start space-x-3">
        <File className="w-5 h-5 mt-0.5 flex-shrink-0" />
        <div>
          <p className="font-medium mb-2">{message.context.fileName}</p>
          <p className="text-purple-100 text-sm">
            {message.context.fileSize} • {message.context.fileType}
          </p>
        </div>
      </div>
    </div>
  </div>
);

export default UploadMessageCard;
