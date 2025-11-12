// Contact.js
import React from "react";
import "../components/Contact.css"; // adjust path if needed

export default function Contact() {
  return React.createElement(
    "div",
    { className: "cs-body"  ,id:"contact"},
    React.createElement(
      "div",
      { className: "wrap" },
      React.createElement("h1", { className: "neon" }, "Get In Touch"),
      React.createElement(
        "p",
        { className: "lead" },
        "Interested in a modern, high-quality website or digital solution? ",
        React.createElement("br", null),
        "Reach out to me for web development, collaboration, or any project inquiries. I'm always excited to help bring your ideas to life!"
      ),
      React.createElement(
        "div",
        { className: "cards-column" },
        // Contact Info Card
        React.createElement(
          "div",
          { className: "card" },
          React.createElement(
            "div",
            { className: "contact-list" },
            // Email
            React.createElement(
              "div",
              { className: "contact-item" },
              React.createElement(
                "div",
                { className: "icon-box icon" },
                React.createElement(
                  "svg",
                  {
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "url(#g1)",
                    strokeWidth: "1.6",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    xmlns: "http://www.w3.org/2000/svg"
                  },
                  React.createElement(
                    "defs",
                    null,
                    React.createElement("linearGradient", { id: "g1", x1: "0", x2: "1" },
                      React.createElement("stop", { offset: "0", stopColor: "#b58aff" }),
                      React.createElement("stop", { offset: "1", stopColor: "#9b6cff" })
                    )
                  ),
                  React.createElement("path", { d: "M3 7.5v9a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-9" }),
                  React.createElement("path", { d: "M21 7.5L12 13 3 7.5" })
                )
              ),
              React.createElement("div", { className: "contact-text" }, "pandukayala2@gmail.com")
            ),
            // Instagram / username
            React.createElement(
              "div",
              { className: "contact-item" },
              React.createElement(
                "div",
                { className: "icon-box icon" },
                React.createElement(
                  "svg",
                  {
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "url(#g2)",
                    strokeWidth: "1.6",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    xmlns: "http://www.w3.org/2000/svg"
                  },
                  React.createElement(
                    "defs",
                    null,
                    React.createElement("linearGradient", { id: "g2", x1: "0", x2: "1" },
                      React.createElement("stop", { offset: "0", stopColor: "#cba3ff" }),
                      React.createElement("stop", { offset: "1", stopColor: "#9b6cff" })
                    )
                  ),
                  React.createElement("rect", { x: "3", y: "3", width: "18", height: "18", rx: "5" }),
                  React.createElement("path", { d: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" }),
                  React.createElement("line", { x1: "17.5", y1: "6.5", x2: "17.5", y2: "6.5" })
                )
              ),
              React.createElement("div", { className: "contact-text" }, "freelance_webdeveloperr")
            )
          )
        ),
        // Connect With Me Card
        React.createElement(
          "div",
          { className: "card" },
          React.createElement("div", { className: "connect-title neon" }, "Connect With Me"),
          React.createElement("div", { className: "spacer" }),
          React.createElement(
            "div",
            { className: "socials" },
            // GitHub
            React.createElement(
              "a",
              {
                className: "social-btn",
                title: "GitHub",
                href: "https://github.com/pgpandu574",
                target: "_blank",
                rel: "noreferrer"
              },
              React.createElement(
                "svg",
                { xmlns: "http://www.w3.org/2000/svg", width: "28", height: "28", fill: "currentColor", viewBox: "0 0 24 24" },
                React.createElement("path", {
                  d: "M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.387.6.113.82-.263.82-.583 0-.287-.01-1.04-.015-2.04-3.338.724-4.042-1.613-4.042-1.613-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.73.083-.73 1.205.085 1.838 1.237 1.838 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.605-2.665-.303-5.467-1.334-5.467-5.933 0-1.31.467-2.382 1.235-3.222-.123-.303-.535-1.523.117-3.176 0 0 1.008-.322 3.3 1.23a11.52 11.52 0 013.003-.403c1.018.005 2.043.138 3.003.403 2.29-1.552 3.296-1.23 3.296-1.23.655 1.653.243 2.873.12 3.176.77.84 1.234 1.912 1.234 3.222 0 4.61-2.807 5.625-5.48 5.921.43.372.823 1.102.823 2.222 0 1.604-.015 2.896-.015 3.293 0 .322.216.698.825.58C20.565 21.796 24 17.296 24 12c0-6.63-5.37-12-12-12z"
                })
              )
            ),
            // LinkedIn
            React.createElement(
              "a",
              {
                className: "social-btn",
                title: "LinkedIn",
                href: "https://linkedin.com/in/yourusername",
                target: "_blank",
                rel: "noreferrer"
              },
              React.createElement(
                "svg",
                { xmlns: "http://www.w3.org/2000/svg", width: "28", height: "28", fill: "currentColor", viewBox: "0 0 24 24" },
                React.createElement("path", {
                  d: "M20.447 20.452h-3.554v-5.569c0-1.328-.024-3.036-1.849-3.036-1.851 0-2.135 1.445-2.135 2.938v5.667H9.354V9h3.414v1.561h.049c.476-.9 1.637-1.849 3.369-1.849 3.603 0 4.27 2.37 4.27 5.455v6.285zM5.337 7.433a2.062 2.062 0 11-.001-4.125 2.062 2.062 0 01.001 4.125zM6.916 20.452H3.759V9h3.157v11.452zM22.225 0H1.771C.792 0 0 .771 0 1.725v20.451C0 23.229.792 24 1.771 24h20.451C23.2 24 24 23.229 24 22.176V1.725C24 .771 23.2 0 22.225 0z"
                })
              )
            )
          )
        )
      )
    )
  );
}
