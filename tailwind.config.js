/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  safelist: [
    'bg-white', 'rounded-lg', 'shadow-md', 'p-4', 'mb-3', 'cursor-move', 'hover:shadow-lg', 'transition-shadow', 'border', 'border-gray-100',
    'flex', 'justify-between', 'items-start', 'mb-2', 'font-semibold', 'text-gray-800', 'text-sm', 'flex-1', 'gap-1', 'ml-2',
    'text-blue-500', 'hover:text-blue-700', 'p-1', 'w-4', 'h-4', 'text-red-500', 'hover:text-red-700',
    'text-gray-600', 'text-xs', 'mb-3', 'line-clamp-2', 'flex-wrap', 'px-2', 'py-1', 'rounded', 'bg-gray-100', 'text-gray-600', 'hover:bg-gray-200',
    'bg-blue-100', 'text-blue-600', 'hover:bg-blue-200', 'bg-green-100', 'text-green-600', 'hover:bg-green-200',
    'bg-gray-50', 'rounded-xl', 'p-4', 'min-h-[400px]', 'items-center', 'gap-2', 'mb-4', 'w-3', 'h-3', 'rounded-full', 'bg-gray-400',
    'font-bold', 'text-gray-700', 'text-gray-500', 'bg-gray-200', 'px-2', 'py-0.5', 'rounded-full', 'space-y-2',
    'border-2', 'border-dashed', 'border-gray-200', 'p-8', 'text-center', 'text-gray-400',
    'fixed', 'inset-0', 'bg-black', 'bg-opacity-50', 'items-center', 'justify-center', 'z-50', 'p-4', 'bg-white', 'shadow-2xl', 'w-full', 'max-w-md', 'p-6',
    'text-xl', 'mb-4', 'mb-1', 'w-full', 'px-3', 'py-2', 'border', 'border-gray-300', 'focus:ring-2', 'focus:ring-blue-500', 'focus:border-blue-500', 'outline-none',
    'resize-none', 'gap-3', 'justify-end', 'text-gray-600', 'bg-gray-100', 'hover:bg-gray-200', 'transition-colors',
    'text-white', 'bg-blue-500', 'hover:bg-blue-600', 'disabled:opacity-50', 'disabled:cursor-not-allowed',
    'min-h-screen', 'bg-gradient-to-br', 'from-slate-50', 'to-blue-50', 'shadow-sm', 'sticky', 'top-0', 'z-40',
    'max-w-7xl', 'mx-auto', 'px-4', 'sm:px-6', 'lg:px-8', 'py-4', 'flex-col', 'sm:flex-row', 'sm:items-center', 'sm:justify-between', 'gap-4',
    'w-10', 'h-10', 'bg-gradient-to-r', 'from-blue-500', 'to-purple-600', 'w-6', 'h-6', 'text-white',
    'relative', 'pl-10', 'pr-4', 'py-2', 'border-gray-200', 'sm:w-64', 'absolute', 'left-3', 'top-1/2', '-translate-y-1/2',
    'hover:from-blue-600', 'hover:to-purple-700', 'transition-all', 'shadow-md', 'hover:shadow-lg', 'hidden', 'sm:inline',
    'py-6', 'grid', 'grid-cols-1', 'md:grid-cols-3', 'gap-6', 'bg-blue-500', 'bg-green-500'
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
