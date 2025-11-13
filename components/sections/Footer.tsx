export default function Footer() {
  return (
    <footer className="bg-gray-800 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center text-sm text-gray-400">
          <p>
            © 2025 Sistema 3Q™ ·{' '}
            <a href="#" className="hover:text-white underline">
              Política de Privacidade
            </a>
            {' · '}
            <a href="#" className="hover:text-white underline">
              Termos de Uso
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

