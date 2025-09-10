export default function Button({children, variant='primary', className='', ...props}){
  const map = {
    primary: 'bg-red-600 text-white hover:bg-red-700',
    ghost: 'bg-transparent text-gray-700 border',
    outline: 'border border-gray-300 text-gray-700'
  };
  return (
    <button className={`inline-flex items-center px-3 py-1.5 rounded-md text-sm ${map[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
