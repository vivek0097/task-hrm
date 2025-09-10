import Badge from "../ui/Badge";

export default function StatusCell({ value }) {
  if(!value) return null;
  const v = value.toLowerCase();
  const color = v.includes('on track') ? 'green' : v.includes('delayed') ? 'red' : 'yellow';
  return <Badge color={color}>{value}</Badge>;
}
