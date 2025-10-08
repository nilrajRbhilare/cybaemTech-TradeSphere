import CountdownTimer from '../CountdownTimer';

export default function CountdownTimerExample() {
  const endTime = new Date(Date.now() + 3 * 60 * 60 * 1000 + 25 * 60 * 1000);
  return <CountdownTimer endTime={endTime} />;
}
