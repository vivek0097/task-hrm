export default function Input({label, className='', ...props}){
  return (
    <label className="block">
      {label && <span className="text-sm font-medium text-gray-700">{label}</span>}
      <input className={`mt-1 block w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-200 ${className}`} {...props} />
    </label>
  );
}
