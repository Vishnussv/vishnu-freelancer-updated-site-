const http = require("http");
const fs = require("fs");
const path = require("path");

const host = "127.0.0.1";
const port = Number(process.env.PORT || 4173);
const workspaceRoot = __dirname;
const sourceFile = path.join(workspaceRoot, "vishnu_premium_portfolio_website.jsx");

const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".jsx": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
};

function send(res, statusCode, body, contentType) {
  res.writeHead(statusCode, {
    "Content-Type": contentType,
    "Cache-Control": "no-store",
  });
  res.end(body);
}

function transformPortfolioSource(source) {
  const sanitizedSource = source
    .replace(/^\s*"use client";\s*$/m, "")
    .replace(/^import\s+.*$/gm, "")
    .replace(/^export default function\s+/m, "function ")
    .replace(/^export function\s+/gm, "function ")
    .replace(/^export const\s+/gm, "const ");

  const runtimePrelude = `
const { useEffect, useMemo, useRef, useState } = React;

const motion = new Proxy({}, {
  get(_target, tagName) {
    const MotionTag = React.forwardRef(function MotionTag(props, ref) {
      const {
        animate,
        initial,
        transition,
        whileHover,
        whileTap,
        whileInView,
        variants,
        viewport,
        layout,
        exit,
        children,
        ...rest
      } = props;

      return React.createElement(tagName, { ...rest, ref }, children);
    });

    MotionTag.displayName = "Motion(" + String(tagName) + ")";
    return MotionTag;
  },
});
`;

  const runtimeSuffix = `

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<VishnuPortfolio />);
`;

  return `${runtimePrelude}\n${sanitizedSource}\n${runtimeSuffix}`;
}

function serveFile(res, filePath) {
  fs.readFile(filePath, (error, data) => {
    if (error) {
      send(res, 404, "Not found", contentTypes[".txt"]);
      return;
    }

    const extension = path.extname(filePath).toLowerCase();
    const contentType = contentTypes[extension] || contentTypes[".txt"];
    send(res, 200, data, contentType);
  });
}

const server = http.createServer((req, res) => {
  const requestPath = new URL(req.url, `http://${host}:${port}`).pathname;

  if (requestPath === "/" || requestPath === "/index.html") {
    serveFile(res, path.join(workspaceRoot, "index.html"));
    return;
  }

  if (requestPath === "/app.jsx") {
    fs.readFile(sourceFile, "utf8", (error, source) => {
      if (error) {
        send(res, 500, "Unable to read portfolio source file.", contentTypes[".txt"]);
        return;
      }

      send(res, 200, transformPortfolioSource(source), contentTypes[".jsx"]);
    });
    return;
  }

  const safePath = path.normalize(requestPath).replace(/^(\.\.[/\\])+/, "");
  const filePath = path.join(workspaceRoot, safePath);

  if (!filePath.startsWith(workspaceRoot)) {
    send(res, 403, "Forbidden", contentTypes[".txt"]);
    return;
  }

  serveFile(res, filePath);
});

server.listen(port, host, () => {
  console.log(`Preview server running at http://${host}:${port}`);
});
