import { useState, useEffect } from "react";
import { Menu, X, Search } from "lucide-react";
import { CommandDialog, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem } from "@/components/ui/command";

const navLinks = ["Home", "About", "Services", "Events", "Menu", "Contact"];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setSearchOpen((open) => !open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id.toLowerCase());
    el?.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
    setSearchOpen(false);
  };

  return (
    <>
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-sm shadow-sm">
      <div className="container mx-auto px-4 flex items-center justify-between h-20">
        <a href="#" className="text-3xl font-pacifico text-primary">
          Cater<span className="text-foreground">Serv</span>
        </a>

        {/* Desktop Nav */}
        <ul className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link}>
              <button
                onClick={() => scrollTo(link)}
                className="text-foreground hover:text-primary transition-colors font-semibold"
              >
                {link}
              </button>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-4">
          <button
            onClick={() => setSearchOpen(true)}
            className="w-10 h-10 rounded-full border border-primary flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-all"
          >
            <Search size={18} />
          </button>
          <button className="btn-primary">Book Now</button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-foreground"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-card border-t border-border">
          <ul className="flex flex-col py-4">
            {navLinks.map((link) => (
              <li key={link}>
                <button
                  onClick={() => scrollTo(link)}
                  className="w-full text-left px-6 py-3 text-foreground hover:text-primary hover:bg-secondary transition-colors font-semibold"
                >
                  {link}
                </button>
              </li>
            ))}
            <li className="px-6 py-3">
              <button className="btn-primary w-full">Book Now</button>
            </li>
          </ul>
        </div>
      )}
    </nav>

    <CommandDialog open={searchOpen} onOpenChange={setSearchOpen}>
      <CommandInput placeholder="Search sections..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Sections">
          {navLinks.map((link) => (
            <CommandItem key={link} onSelect={() => scrollTo(link)}>
              {link}
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
    </>
  );
};

export default Navbar;
