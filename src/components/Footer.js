// Footer.js
import React, { useEffect, useRef } from "react";
import "./Footer.css";
import gsap from "gsap";

export default function Footer() {
  const githubRef = useRef(null);
  const linkedinRef = useRef(null);

  useEffect(() => {
    const hoverEffect = (element, colors) => {
      const svg = element.querySelector("svg");
      element.addEventListener("mouseenter", () => {
        gsap.to(svg, {
          duration: 0.5,
          fill: colors,
          scale: 1.2,
          ease: "power1.out",
        });
      });
      element.addEventListener("mouseleave", () => {
        gsap.to(svg, {
          duration: 0.5,
          fill: "#ccc",
          scale: 1,
          ease: "power1.out",
        });
      });
    };

    hoverEffect(githubRef.current, "pink");
    hoverEffect(linkedinRef.current, "skyblue");
  }, []);

  return React.createElement(
    "footer",
    { className: "site-footer", role: "contentinfo" },
    React.createElement(
      "div",
      { className: "footer-inner" },
      React.createElement(
        "div",
        { className: "footer-left" },
        React.createElement("h2", { className: "logo" }, "Ganga"),
        React.createElement("p", { className: "subtitle" }, "Web Developer")
      ),
      React.createElement(
        "nav",
        { className: "footer-nav", "aria-label": "footer" },
        React.createElement("a", { href: "#home" }, "Home"),
        React.createElement("a", { href: "#about" }, "About"),
        React.createElement("a", { href: "#projects" }, "Projects"),
        React.createElement("a", { href: "#contact" }, "Contact")
      ),
      React.createElement(
        "div",
        { className: "footer-icons" },
        // GitHub
        React.createElement(
          "a",
          {
            ref: githubRef,
            href: "https://github.com/pgpandu574",
            target: "_blank",
            rel: "noreferrer",
            className: "icon-btn",
            "aria-label": "GitHub",
          },
          React.createElement("svg", {
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "0 0 24 24",
            fill: "#ccc",
            dangerouslySetInnerHTML: { __html: `<path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.387.6.113.82-.263.82-.583 0-.287-.01-1.04-.015-2.04-3.338.724-4.042-1.613-4.042-1.613-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.73.083-.73 1.205.085 1.838 1.237 1.838 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.605-2.665-.303-5.467-1.334-5.467-5.933 0-1.31.467-2.382 1.235-3.222-.123-.303-.535-1.523.117-3.176 0 0 1.008-.322 3.3 1.23a11.52 11.52 0 013.003-.403c1.018.005 2.043.138 3.003.403 2.29-1.552 3.296-1.23 3.296-1.23.655 1.653.243 2.873.12 3.176.77.84 1.234 1.912 1.234 3.222 0 4.61-2.807 5.625-5.48 5.921.43.372.823 1.102.823 2.222 0 1.604-.015 2.896-.015 3.293 0 .322.216.698.825.58C20.565 21.796 24 17.296 24 12c0-6.63-5.37-12-12-12z"/>` }
          })
        ),
        // LinkedIn
        React.createElement(
          "a",
          {
            ref: linkedinRef,
            href: "https://linkedin.com/in/yourusername",
            target: "_blank",
            rel: "noreferrer",
            className: "icon-btn",
            "aria-label": "LinkedIn",
          },
          React.createElement("svg", {
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "0 0 24 24",
            fill: "#ccc",
            dangerouslySetInnerHTML: { __html: `<path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM0 8h5v16H0V8zm7.5 0h4.75v2.27h.07c.66-1.25 2.27-2.57 4.67-2.57 5 0 5.92 3.29 5.92 7.57V24h-5v-7.78c0-1.85-.03-4.23-2.57-4.23-2.57 0-2.97 2.01-2.97 4.08V24h-5V8z"/>` }
          })
        )
      )
    ),
    React.createElement(
      "div",
      { className: "footer-bottom" },
      `© 2025 Ganga. All rights reserved. Made with `,
      React.createElement("span", { className: "heart" }, "❤️"),
      " and lots of coffee."
    )
  );
}
