// components/Chat.js
import React, { useState, useEffect, useRef } from 'react';

const Chat = ({ athleteId, coachId }) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    fetchMessages();
    
    // Set up real-time updates (using WebSockets or polling)
    const interval = setInterval(fetchMessages, 5000);
    return () => clearInterval(interval);
  }, [athleteId, coachId]);

  const fetchMessages = async () => {
    try {
      const response = await fetch(`/api/chat/${athleteId}/${coachId}`);
      if (response.ok) {
        const chatMessages = await response.json();
        setMessages(chatMessages);
      }
    } catch (error) {
      console.error('Error fetching messages:', error);
    }
  };

  const sendMessage = async () => {
    if (newMessage.trim() === '') return;
    
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          sender: localStorage.getItem('userType') === 'athlete' ? athleteId : coachId,
          receiver: localStorage.getItem('userType') === 'athlete' ? coachId : athleteId,
          message: newMessage,
          timestamp: new Date()
        })
      });
      
      if (response.ok) {
        setNewMessage('');
        fetchMessages();
      }
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <div className="chat-container">
      <div className="chat-header">
        <h3>Chat</h3>
      </div>
      <div className="chat-messages">
        {messages.map((msg, index) => (
          <div 
            key={index} 
            className={`message ${msg.sender === athleteId ? 'athlete-message' : 'coach-message'}`}
          >
            <p>{msg.message}</p>
            <span className="message-time">
              {new Date(msg.timestamp).toLocaleTimeString()}
            </span>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      <div className="chat-input">
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
          placeholder="Type a message..."
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
};

export default Chat;