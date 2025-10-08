import ChatListItem from '../ChatListItem';

export default function ChatListItemExample() {
  return (
    <ChatListItem
      id="1"
      name="Tech Electronics Co."
      lastMessage="Thank you for your inquiry about the bluetooth speakers..."
      timestamp={new Date(Date.now() - 5 * 60 * 1000)}
      unread={2}
      online={true}
      onClick={() => console.log('Chat opened')}
    />
  );
}
