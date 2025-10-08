import ChatInput from '../ChatInput';

export default function ChatInputExample() {
  return (
    <ChatInput
      onSend={(msg) => console.log('Send:', msg)}
      onAttach={() => console.log('Attach file')}
      onVoice={() => console.log('Voice message')}
    />
  );
}
