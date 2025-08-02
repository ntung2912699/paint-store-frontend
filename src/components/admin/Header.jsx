import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="bg-blue-600 text-white py-4">
      <div className="container mx-auto flex justify-between items-center px-4">
        <Link to="/" className="text-xl font-bold">🖌️ Sơn Đẹp</Link>
        <nav>
          <Link to="/login" className="hover:underline">Đăng nhập</Link>
        </nav>
      </div>
    </header>
  );
}
