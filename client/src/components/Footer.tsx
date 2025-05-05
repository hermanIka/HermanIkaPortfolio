export default function Footer() {
  return (
    <footer className="bg-[#121212] py-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <a
              href="#accueil"
              className="text-2xl font-bold font-montserrat text-white flex items-center"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                });
              }}
            >
              <span className="mr-2 text-accent">
                <i className="fas fa-code"></i>
              </span>
              Herman<span className="text-primary">IKA</span>
            </a>
          </div>

          <div className="text-center md:text-right">
            <p className="text-gray-400">© 2025 Herman IKA. Tous droits réservés.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
