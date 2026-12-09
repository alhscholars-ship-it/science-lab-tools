export function isWebsiteCodeRequest(question: string): boolean {
  const lower = question.toLowerCase();
  return /\b(website|web\s*page|landing\s*page|html|css|react|nextjs|next\.js|code\s+likh|code\s+bna|code\s+bnana|bnana\s+k\s+liye\s+code|write\s+code|build\s+a\s+website|create\s+a\s+website)\b/.test(
    lower,
  );
}

export function buildWebsiteStarterResponse(isRomanUrdu: boolean): string {
  const htmlStarter = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>My Website</title>
  <style>
    body { font-family: system-ui, sans-serif; margin: 0; background: #0f172a; color: #f8fafc; }
    header { display: flex; justify-content: space-between; align-items: center; padding: 1rem 2rem; background: #1e293b; }
    .hero { max-width: 720px; margin: 4rem auto; padding: 0 1.5rem; text-align: center; }
    .btn { display: inline-block; margin-top: 1rem; padding: 0.75rem 1.5rem; border-radius: 8px; background: #38bdf8; color: #0f172a; font-weight: 600; text-decoration: none; }
  </style>
</head>
<body>
  <header>
    <strong>BrandName</strong>
    <nav>Home · About · Contact</nav>
  </header>
  <main class="hero">
    <h1>Welcome to My Website</h1>
    <p>Clean responsive starter layout built with HTML and CSS.</p>
    <a class="btn" href="#about">Get Started</a>
  </main>
</body>
</html>`;

  if (isRomanUrdu) {
    return `Yeh aik buniyadi aur responsive website ka HTML + CSS starter code hai. Aap isay index.html mein save kar ke browser mein khol sakte hain:\n\n${htmlStarter}`;
  }

  return `Here is a clean, responsive HTML + CSS starter template you can save as index.html and open in your browser:\n\n${htmlStarter}`;
}
