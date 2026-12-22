// Build trang tĩnh ra thư mục dist/, thay các placeholder {{TÊN_BIẾN}} bằng biến môi trường.
//   - Trên Render: lấy từ Environment Variables của service.
//   - Trên máy: lấy từ file .env (copy từ .env.example).
// Chạy: node build.mjs
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(ROOT, "dist");
const VARS = ["CDN_DOMAIN", "WISH_API_URL"];
const EXCLUDE = new Set([".git", ".github", "node_modules", "dist", "worker", ".env", ".env.example", ".gitignore", "build.mjs", "README.md"]);
const TEXT_EXT = new Set([".html", ".js", ".css"]);

// Đọc .env (nếu có); biến môi trường thật (Render) được ưu tiên
const envFile = path.join(ROOT, ".env");
if (fs.existsSync(envFile)) {
    for (const line of fs.readFileSync(envFile, "utf8").split(/\r?\n/)) {
        const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
        if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^(["'])(.*)\1$/, "$2");
    }
}

// Bỏ khoảng trắng / xuống dòng thừa (hay bị dính khi dán giá trị vào Render)
VARS.forEach(v => { if (process.env[v] !== undefined) process.env[v] = process.env[v].trim(); });

const missing = VARS.filter(v => !process.env[v]);
if (missing.length) {
    console.error(`Thiếu biến môi trường: ${missing.join(", ")} (đặt trong .env hoặc Render > Environment)`);
    process.exit(1);
}
const values = Object.fromEntries(VARS.map(v => [v, process.env[v].replace(/\/+$/, "")]));

fs.rmSync(OUT, { recursive: true, force: true });

let replaced = 0;
function copy(src, dest) {
    for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
        if (src === ROOT && EXCLUDE.has(entry.name)) continue;
        const from = path.join(src, entry.name);
        const to = path.join(dest, entry.name);
        if (entry.isDirectory()) {
            fs.mkdirSync(to, { recursive: true });
            copy(from, to);
        } else if (TEXT_EXT.has(path.extname(entry.name)) && !from.includes(path.join(ROOT, "lib"))) {
            const text = fs.readFileSync(from, "utf8").replace(/\{\{([A-Z0-9_]+)\}\}/g, (all, name) => {
                if (!(name in values)) return all;
                replaced++;
                return values[name];
            });
            fs.writeFileSync(to, text);
        } else {
            fs.copyFileSync(from, to);
        }
    }
}

fs.mkdirSync(OUT, { recursive: true });
copy(ROOT, OUT);
console.log(`Build xong -> dist/ (đã thay ${replaced} placeholder: ${VARS.join(", ")})`);
