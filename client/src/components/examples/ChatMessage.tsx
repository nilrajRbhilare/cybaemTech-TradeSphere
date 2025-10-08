import ChatMessage from '../ChatMessage';

export default function ChatMessageExample() {
  return (
    <div className="space-y-4">
      <ChatMessage
        id="1"
        content="Hello, I'm interested in your LED lighting products. What's your MOQ?"
        timestamp={new Date(Date.now() - 10 * 60 * 1000)}
        isSent={true}
        isRead={true}
      />
      <ChatMessage
        id="2"
        content="Hello! Thank you for your inquiry. Our MOQ for LED panels is 100 pieces. We offer bulk discounts for orders over 500 units."
        timestamp={new Date(Date.now() - 5 * 60 * 1000)}
        isSent={false}
      />
    </div>
  );
}
