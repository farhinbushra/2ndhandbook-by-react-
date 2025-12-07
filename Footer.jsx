import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white text-center p-4 mt-6">
      <p>&copy; {new Date().getFullYear()} SecondHand Books. All Rights Reserved.</p>
    </footer>
  );
};

export default Footer;
