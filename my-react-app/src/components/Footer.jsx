const Footer = () => {
  return (
    <footer className="bg-primary text-white py-10 mt-20">

      <div className="section text-center">

        <h3 className="text-2xl font-bold">
          Engr. Rasheed Adebola Shabi
        </h3>

        <p className="mt-3">
          Member, Lagos State House of Assembly
        </p>

        <p className="mt-1">
          Lagos Mainland Constituency II
        </p>

        <div className="border-t border-white/30 mt-6 pt-6">
          © {new Date().getFullYear()} All Rights Reserved
        </div>

      </div>

    </footer>
  );
};

export default Footer;