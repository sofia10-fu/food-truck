export default function Campo({ etiqueta, className = '', ...props }) {
  return (
    <label className={`block text-sm font-medium ${className}`}>
      {etiqueta}
      <input
        required
        className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 font-normal"
        {...props}
      />
    </label>
  );
}
