# Streethva by Pinky Jirawla — Website (iPad-friendly)

All files are in ONE folder (no sub-folders) so they're easy to upload from an iPad.
Nothing to install. You only upload these files and click Deploy.

============================================================
HOW TO PUBLISH FROM YOUR iPad
============================================================

TIP: In Safari, tap "aA" (top-left of address bar) → "Request Desktop Website"
when using GitHub and Vercel. The buttons are easier to see.

------------------------------------------------------------
STEP 1 — Create your GitHub storage box (repository)
------------------------------------------------------------
1. Go to https://github.com and make a free account (or log in)
2. Tap the "+" near the top → "New repository"
3. Repository name: streethva-website
4. Keep it Public → tap "Create repository"

------------------------------------------------------------
STEP 2 — Upload your website files
------------------------------------------------------------
1. On the new repository page, tap "Add file" → "Upload files"
   (or tap the "uploading an existing file" link)
2. Tap "choose your files"
3. Your iPad Files app opens → go to the unzipped streethva-website folder
4. Tap "Select", choose ALL the files (App.jsx, index.html, main.jsx,
   index.css, package.json, vite.config.js, tailwind.config.js,
   postcss.config.js, .gitignore) → tap Open
5. Scroll down → tap the green "Commit changes" button
   ✓ All files now sit at the top level of your repository

IMPORTANT: Upload the FILES themselves, not the folder. They must sit
directly inside the repository (you should see App.jsx, index.html, etc.
listed on the main repository page).

------------------------------------------------------------
STEP 3 — Publish on Vercel (free)
------------------------------------------------------------
1. Go to https://vercel.com → "Continue with GitHub" (free, no card)
2. Tap "Add New" → "Project"
3. Find streethva-website → tap "Import"
4. Don't change anything → tap "Deploy"
5. Wait about 1 minute → your site is LIVE 🎉
   You'll get a free link like streethva-website.vercel.app

------------------------------------------------------------
STEP 4 — Connect your domain (streethva.com)
------------------------------------------------------------
1. In your Vercel project → Settings → Domains
2. Type your domain → Add
3. Paste the values Vercel gives you into Hostinger (where you bought it)
4. Wait a little → your site shows at streethva.com ✓

============================================================
TO CHANGE YOUR WHATSAPP NUMBER LATER
============================================================
It's near the top of App.jsx:   const WA = '917073253654';
Change the numbers → re-upload App.jsx to GitHub → Vercel updates by itself.

============================================================
PREFER TO HIRE SOMEONE? (Fiverr, ~1 hour)
============================================================
Send them this folder and this message:
"This is a ready-made Vite + React website. Please push it to GitHub,
deploy to Vercel (free), and connect my domain. All dependencies are
in package.json. Thank you!"

Made with love. You're almost there, Mam. 💕
