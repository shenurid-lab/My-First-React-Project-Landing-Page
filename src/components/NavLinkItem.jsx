export default function NavLinkItem({ href, label, isActive, onClick }) {
  return (
    <li className="relative">
      <a
        href={href}
        onClick={onClick}
        className={`relative pl-3 ${
          isActive ? "text-[#1090CB] font-medium" : "text-gray-800"
        } hover:text-[#1090CB]`}
      >
        {label}
        {isActive && (
          <span className="absolute -top-2 -left-2 w-2 h-2 rounded-full bg-[#08D3BB]"></span>
        )}
      </a>
    </li>
  );
}
