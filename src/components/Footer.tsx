const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold mb-2">Women Empowerment Thatta</h3>
            <p className="text-primary-foreground/80 text-sm">Celebrating heritage, building futures</p>
          </div>
          
          <div className="text-center md:text-right">
            <p className="text-primary-foreground/80 text-sm">
              © {new Date().getFullYear()} Women Empowerment Thatta. All rights reserved.
            </p>
            <p className="text-primary-foreground/60 text-xs mt-1">
              Empowering women through culture and community
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
