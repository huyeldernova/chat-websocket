import React from "react";

type Props = {
  newMessage: string;
  setNewMessage: (v: string) => void;
  sendMessage: () => void;
  disabled?: boolean;
};

export default function MessageInput({ newMessage, setNewMessage, sendMessage, disabled }: Props) {
  return (
    <footer className="pt-4 border-t border-slate-200/50 dark:border-slate-600/50">
      <div className="flex items-center space-x-3">
        <button className="p-3 rounded-md bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors duration-150" aria-label="Attach file" disabled={disabled}>
          <svg className="w-5 h-5 text-slate-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" role="img" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.172 7l-6.364 6.364a4 4 0 105.657 5.657L20.485 12.66a6 6 0 10-8.485-8.485L7.05 9.126" />
          </svg>
        </button>
        <div className="flex-1 relative">
          <input
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") sendMessage(); }}
            placeholder="Type your message..."
            className="w-full rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-3 pr-12 focus:outline-none focus:ring-1 focus:ring-slate-300 dark:focus:ring-slate-600 transition-colors duration-150"
            disabled={disabled}
          />
          <button className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 rounded-md hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors duration-150" aria-label="Open emoji picker" disabled={disabled}>
            <svg className="w-5 h-5 text-slate-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" role="img" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.828 14.828a4 4 0 01-5.656 0M9.172 9.172h.01M14.828 9.172h.01M12 2a10 10 0 100 20 10 10 0 000-20z" />
            </svg>
          </button>
        </div>
        <button
          onClick={sendMessage}
          disabled={disabled || !newMessage.trim()}
          className={`bg-sky-600 text-white px-4 py-2 rounded-md hover:bg-sky-700 transition-colors duration-150 ${(!newMessage.trim() || disabled) ? "opacity-50 cursor-not-allowed" : ""}`}
        >
          Send
        </button>
      </div>
    </footer>
  );
}


