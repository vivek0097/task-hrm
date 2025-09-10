export default function Badge({children, color='green'}) {
  const map = { green: 'bg-green-600', red: 'bg-red-600', yellow:'bg-yellow-400' };
  return <span className={`text-white px-2 py-0.5 rounded text-xs ${map[color]||map.green}`}>{children}</span>;
}
