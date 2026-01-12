"use client";

import { useState } from 'react';

export default function ChatPage() {
  const [message, setMessage] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!message.trim()) return;
    
    setLoading(true);
    try {
      const res = await fetch('http://localhost:8000/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          user_id: 'demo_user',
          message: message
        })
      });
      
      const data = await res.json();
      setResponse(data.response || 'No response received');
    } catch (error) {
      setResponse('Error connecting to backend');
      console.error('Error:', error);
    } finally {
      setLoading(false);
      setMessage('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-2xl">🤖</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Todo AI Assistant</h1>
              <p className="text-gray-600">Manage your todos through chat</p>
            </div>
          </div>

          {/* Chat Area */}
          <div className="mb-6">
            <div className="h-64 border border-gray-200 rounded-xl p-4 bg-gray-50 overflow-y-auto mb-4">
              {response ? (
                <div className="space-y-4">
                  <div className="flex justify-end">
                    <div className="bg-blue-100 text-gray-800 px-4 py-2 rounded-2xl rounded-tr-none max-w-[80%]">
                      <div className="font-medium text-sm text-blue-600">You</div>
                      <div>{message}</div>
                    </div>
                  </div>
                  <div className="flex justify-start">
                    <div className="bg-gray-100 text-gray-800 px-4 py-2 rounded-2xl rounded-tl-none max-w-[80%]">
                      <div className="font-medium text-sm text-gray-600">AI Assistant</div>
                      <div>{response}</div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-gray-500">
                  <div className="text-4xl mb-4">👋</div>
                  <p className="text-lg">Start chatting with your AI todo assistant!</p>
                  <p className="text-sm mt-2">Try: "Add task to buy groceries"</p>
                </div>
              )}
            </div>

            {/* Input Area */}
            <div className="flex gap-2">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message here... (e.g., 'Add task to buy milk')"
                className="flex-1 border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                disabled={loading}
              />
              <button
                onClick={sendMessage}
                disabled={loading || !message.trim()}
                className="bg-blue-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Sending...
                  </>
                ) : (
                  'Send'
                )}
              </button>
            </div>
          </div>

          {/* Quick Commands */}
          <div className="border-t pt-6">
            <h3 className="font-semibold text-gray-700 mb-3">💡 Try these commands:</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {[
                { cmd: "Add task to buy groceries", desc: "Create new task" },
                { cmd: "Show all my tasks", desc: "List tasks" },
                { cmd: "Mark task 1 as complete", desc: "Complete task" },
                { cmd: "What can you do?", desc: "Get help" }
              ].map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => setMessage(item.cmd)}
                  className="text-left bg-gray-50 hover:bg-gray-100 px-4 py-3 rounded-lg border border-gray-200 transition-colors"
                >
                  <div className="font-medium text-gray-800">"{item.cmd}"</div>
                  <div className="text-sm text-gray-600 mt-1">{item.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Status */}
          <div className="mt-6 text-sm text-gray-500 flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Backend: http://localhost:8000</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Frontend: http://localhost:3000</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}