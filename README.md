# Push to Prod

**Commit – Containerize – Conquer** · A 2-hour beginner DevOps workshop · IEEE YESS 2026, MBCET, Trivandrum

This is a small greeting website. The website is simple on purpose, so you can focus on the pipeline that takes it from your laptop to a public URL.

> **Work on your own fork.** Do not push to the instructor's repository. Every step below happens in *your* copy.

## What you will practise

| DevOps idea | Where you see it |
| --- | --- |
| Version control | Git and GitHub: fork, clone, commit, push |
| Continuous Integration (CI) | [.github/workflows/ci.yml](.github/workflows/ci.yml) tests every push |
| Containers | [Dockerfile](Dockerfile) packages the site with a web server |
| Continuous Deployment (CD) | [.github/workflows/deploy.yml](.github/workflows/deploy.yml) publishes the site |

## Project structure

```text
PUSH-TO-PROD/
├── site/                  the website (this folder is published)
│   ├── index.html
│   ├── style.css
│   ├── utils.js           logic (tested)
│   └── main.js            connects the logic to the page
├── test/
│   └── utils.test.js      automated tests
├── .github/workflows/
│   ├── ci.yml             CI: test + Docker build
│   └── deploy.yml         CD: test + deploy
├── Dockerfile
├── server.js              local preview server for "npm start"
├── package.json
└── README.md
```

## Prerequisites

| Tool | Needed? | Get it |
| --- | --- | --- |
| GitHub account with a verified email | Required | <https://github.com/signup> |
| Git | Required (or use the browser, see below) | <https://git-scm.com/downloads> |
| VS Code or any editor | Required | <https://code.visualstudio.com> |
| Node.js 24 LTS or newer (includes npm) | To run tests and preview on your laptop | <https://nodejs.org> |
| Docker Desktop | **Optional** | <https://www.docker.com/products/docker-desktop/> |

Check your tools:

```bash
git --version
node --version
npm --version
```

Tell Git who you are (once per laptop, use your GitHub email):

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

## 1. Fork the repository

1. Open <https://github.com/Saranya53430/PUSH-TO-PROD>.
2. Click **Fork**, choose your GitHub account, then **Create fork**.
3. In **your fork**, open the **Actions** tab and click **I understand my workflows, go ahead and enable them**. (GitHub switches workflows off in new forks.)
4. In **your fork**, open **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.

Do steps 3 and 4 **before your first push**. Otherwise nothing runs, or the deployment fails.

## 2. Clone your fork

Replace `YOUR-USERNAME` with your GitHub username.

```bash
git clone https://github.com/YOUR-USERNAME/PUSH-TO-PROD.git
cd PUSH-TO-PROD
code .
```

`code .` opens the folder in VS Code. If it does not work, open the folder from VS Code's **File → Open Folder**.

**No Git on your laptop?** Open your fork on github.com and press the <kbd>.</kbd> key. This opens **github.dev**, an editor in the browser. Edit files there and commit from the **Source Control** panel. You cannot run commands in github.dev, but GitHub Actions still tests and deploys your changes.

## 3. Install dependencies

There are **none**. The project uses only what comes with Node.js, so you do not need `npm install`.

## 4. Run the website on your laptop

```bash
npm start
```

Open <http://localhost:3000>. Type your name and click **Greet me**. Press <kbd>Ctrl</kbd>+<kbd>C</kbd> to stop.

Double-clicking `index.html` will **not** work, because browsers block JavaScript modules on `file://` pages. Use `npm start`.

## 5. Run the tests

```bash
npm test
```

You should see:

```text
✔ greets the user by name
✔ uses a default greeting when the name is empty
✔ treats a name with only spaces as empty
✔ version looks like x.y.z
ℹ tests 4
ℹ pass 4
ℹ fail 0
```

(The real output also shows timings and a few more counters.)

## 6. Make your first change

Open `site/index.html`, change the welcome sentence, then:

```bash
git add .
git commit -m "Change the welcome message"
git push
```

The first push may open a browser window. Sign in to GitHub there. Your account password does not work in the terminal.

## 7. Watch CI run

Open your fork → **Actions** → **CI**. Click the newest run.

| Word | Meaning |
| --- | --- |
| **Workflow** | The whole automation file, for example `ci.yml` |
| **Job** | A group of steps that runs on one machine (`test`, `docker-build`) |
| **Step** | One action or command inside a job (`npm test`) |
| **Runner** | The temporary computer GitHub gives each job (here: Ubuntu Linux) |

`docker-build` has `needs: test`, so it starts only after `test` passes.

**What happens when a test fails?** The step fails, the job turns red ✗, and jobs that `needs` it are skipped. In `deploy.yml` this means **nothing is deployed** and your live site stays as it was.

A push to `main` starts both workflows. A push to another branch, or a pull request, starts CI.

## 8. Break a test, then fix it

In `site/utils.js`, change `Welcome to DevOps.` to `Welcome to IEEE.` and push:

```bash
git commit -am "Change greeting"
git push
```

CI turns red. Open the **Run tests** step and read the error: `+` is what your code returned (actual), `-` is what the test wanted (expected).

To fix it, change the expected text in `test/utils.test.js` to `Welcome to IEEE.` as well, then:

```bash
git commit -am "Update test"
git push
```

## 9. Docker

A **Docker image** is a package containing your site and a web server (Nginx). A **container** is a running copy of that image.

**On GitHub (everyone, nothing to install):** the `docker-build` job builds the image, starts a container and checks that the site answers. Open the job's log to watch it.

**On your laptop (optional, needs Docker Desktop):** start Docker Desktop, then run:

```bash
docker build -t push-to-prod .
docker run --rm -p 8080:80 push-to-prod
```

Open <http://localhost:8080>. `-p 8080:80` connects port 8080 on your laptop to port 80 in the container. Press <kbd>Ctrl</kbd>+<kbd>C</kbd> to stop.

The Docker image is a check and a demonstration. GitHub Pages publishes the files in `site/` directly; it does not run your container.

## 10. Get your live website

You chose **GitHub Actions** as the Pages source in step 1, so your push to `main` already started the deployment.

1. Open **Actions → Deploy to GitHub Pages**.
2. Wait for `test` and `deploy` to turn green (about 1 minute).
3. Open `https://YOUR-USERNAME.github.io/PUSH-TO-PROD/`. The link also appears on the `deploy` job and in **Settings → Pages**.

No run yet? Click **Actions → Deploy to GitHub Pages → Run workflow → Run workflow**.

## 11. Change it and watch it redeploy

1. In `site/utils.js`, change `APP_VERSION` to `"1.1.0"`.
2. In `site/style.css`, change `.badge { background: #15803d; }` to `#7c3aed`.
3. Push:

```bash
git add .
git commit -m "Release v1.1.0: new badge colour"
git push
```

When **Deploy to GitHub Pages** is green, refresh your site with <kbd>Ctrl</kbd>+<kbd>F5</kbd> (Mac: <kbd>Cmd</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd>). You should see **v1.1.0** and a purple badge. GitHub Pages can cache files for a few minutes, so try a private window if you still see the old version.

## Common errors and fixes

| Problem | Fix |
| --- | --- |
| `git` or `node` is not recognized | Install it, then close and reopen the terminal |
| `npm : ... running scripts is disabled on this system` (Windows PowerShell) | Use `npm.cmd test` and `npm.cmd start`, or use Command Prompt |
| `Author identity unknown` | Run the two `git config --global` commands above |
| `Password authentication is not supported` | Sign in through the browser window that Git opens |
| `403` or `Permission denied` on push | You cloned the instructor's repo. Run `git remote set-url origin https://github.com/YOUR-USERNAME/PUSH-TO-PROD.git` |
| `Updates were rejected ... (fetch first)` | You also committed on github.com. Run `git pull --rebase`, then `git push` |
| No workflow runs in your fork | Actions tab → enable workflows, then push again |
| Deploy job fails at "configure-pages" | Settings → Pages → Source: **GitHub Actions**, then **Re-run jobs** |
| Site shows 404 or the old version | Wait a minute, hard-refresh, check the URL ends with `/PUSH-TO-PROD/` |
| `EADDRINUSE` on `npm start` | Port 3000 is busy. Close the other program, or in PowerShell run `$env:PORT=3001; npm start` |
| `npm test` fails right after step 8 | Read the `+` and `-` lines, then make the code and the test agree |
| Docker says it cannot connect | Start Docker Desktop and wait until it says it is running (or skip: Docker is optional) |

Read the red error message slowly. It usually tells you exactly what is wrong.

## For the instructor

See [INSTRUCTOR.md](INSTRUCTOR.md) for the minute-by-minute plan and backup options.

## License

[MIT](LICENSE)
