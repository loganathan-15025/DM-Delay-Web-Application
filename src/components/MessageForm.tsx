import { useState } from "react";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

const MessageForm = () => {
  const [message, setMessage] = useState<string>("");
  const [delay, setDelay] = useState<number>(10);
  const [isSending, setIsSending] = useState<boolean>(false);
  const [timerId, setTimerId] = useState<NodeJS.Timeout | null>(null);
  const [sentMessage, setSentMessage] = useState<string>("");

  const handleSend = () => {
    if (!delay || delay <= 0) {
      alert("Please enter a valid delay in seconds.");
      return;
    }

    setIsSending(true);

    const id = setTimeout(() => {
      setSentMessage(message);
      setMessage("");
      setDelay(NaN);
      setIsSending(false);
    }, delay * 1000);

    setTimerId(id);
  };

  const handleCancel = () => {
    if (timerId) {
      clearTimeout(timerId);
      setIsSending(false);
    }
  };
  return (
    <div className="w-full max-w-md bg-white/90 backdrop-blur-md rounded-2xl shadow-xl p-8 space-y-5 border border-white/30">
      <h2 className="text-3xl font-bold text-center text-gray-900">
        💌 DM Delay Button
      </h2>

      <div className="space-y-3">
        <label className="block text-sm font-medium text-gray-700">
          Your Message
        </label>
        <Textarea
          placeholder="Type your message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="resize-none"
        />
      </div>

      <div className="space-y-3">
        <label className="block text-sm font-medium text-gray-700">
          Delay (in seconds)
        </label>
        <Input
          type="number"
          placeholder="Enter delay in seconds"
          value={delay || ""}
          onChange={(e) => setDelay(Number(e.target.value))}
          disabled={isSending}
          min="1"
        />
      </div>

      {!isSending ? (
        <Button
          className="w-full bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 text-white font-bold transition-all duration-300"
          onClick={handleSend}
        >
          {" "}
          ⏳Send with Delay
        </Button>
      ) : (
        <Button className="w-full" variant="destructive" onClick={handleCancel}>
          Cancel Sending
        </Button>
      )}

      {sentMessage && (
        <div className="bg-green-200 border rounded p-3 text-green-900 space-y-2">
          <p className="font-semibold">✅ Message Sent:</p>
          <p className="text-black">{sentMessage}</p>
        </div>
      )}
    </div>
  );
};

export default MessageForm;
