import React from 'react';

export default function Footer() {
  return (
    <footer className="footer-main">
      <ul>
        <li>
          <a href="https://github.com/MorganStanley/" target="_blank" rel="noreferrer">
            Github
          </a>
        </li>
        <li>
          <a href="https://MorganStanley.com" target="_blank" rel="noreferrer">
            Morgan Stanley
          </a>
        </li>
      </ul>
      <hr />
      <p>&copy;{new Date().getFullYear()} Morgan Stanley. All rights reserved.</p>
    </footer>
  );
}
