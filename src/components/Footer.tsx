import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-gray-200 text-center py-4 mt-auto">
      <p>&copy; {new Date().getFullYear()} HRApp 3 — All Rights Reserved.</p>
    </footer>
  );
};

export default Footer;
