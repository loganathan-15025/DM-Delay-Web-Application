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
    <div className="max-w-md mx-auto mt-10 p-20 border rounded-lg shadow-2xl bg-white space-y-4">
      <h2 className="text-2xl font-bold text-gray-800 ">DM Delay Button</h2>

      <Textarea
        placeholder="Enter your message here"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <Input
        type="number"
        placeholder="Enter delay in seconds"
        value={delay}
        onChange={(e) => setDelay(Number(e.target.value))}
        disabled={isSending}
      />

      {!isSending ? (
        <Button className="w-full" onClick={handleSend}>
          Send with delay
        </Button>
      ) : (
        <Button className="w-full" variant="destructive" onClick={handleCancel}>
          Cancel Sending
        </Button>
      )}

      {sentMessage && (
        <div className="bg-green-100 border rounded p-3 text-green-900">
          <p className="font-semibold">Message Sent:</p>
          <p>{sentMessage}</p>
        </div>
      )}
    </div>
  );
};

export default MessageForm;
