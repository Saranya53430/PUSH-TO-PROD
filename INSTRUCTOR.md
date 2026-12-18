# Instructor guide

## Before the workshop

- [ ] CI and Deploy are green on `main`, and the live site opens.
- [ ] Do the whole student flow once from a **second GitHub account** (or ask a friend): fork → enable Actions → set Pages source → push → open the URL.
- [ ] Create a branch for your demo so `main` stays clean for students: `git switch -c demo/break-test`
- [ ] Record a short screen video of fork → push → green run → live site.
- [ ] Keep these slides and the video on your laptop, not only online.
- [ ] Ask students beforehand to create a GitHub account and install Git, VS Code and Node.js 24.

## Session 1: theory (60 minutes)

| Minutes | Slides | Topic |
| --- | --- | --- |
| 0–3 | 1–2 | Welcome, agenda |
| 3–5 | 3–4 | Outcomes |
| 5–15 | 5–7 | What is DevOps, why, traditional vs DevOps |
| 15–21 | 8 | Lifecycle |
| 21–32 | 9–11 | Git, GitHub, branches |
| 32–40 | 12–13 | CI/CD and pipelines |
| 40–49 | 14–15 | Docker, containers vs VMs |
| 49–55 | 16–17 | Cloud, monitoring and logging |
| 55–60 | 18–19 | Tools and real-world workflow |

## Session 2: practical (60 minutes)

| Minutes | Slides | Activity |
| --- | --- | --- |
| 0–6 | 20–22 | Project tour |
| 6–10 | 23 | Check tools |
| 10–19 | 24 | Fork, enable Actions and Pages, clone, run locally |
| 19–25 | 25 | Read `ci.yml`, how the Docker image is built |
| 25–34 | 26 | First push, watch CI, break a test (demo), fix |
| 34–46 | 27–28 | Read `deploy.yml`, open the live URL |
| 46–54 | 29 | Change, redeploy, verify |
| 54–60 | 30–32 | Troubleshooting, takeaways, questions |

**If you are running late:** skip the local Docker demo and Vercel (Option B), and leave breaking a test as your demo only.

## Fallback plan

| Problem | What to do |
| --- | --- |
| A student cannot log in to GitHub | Pair them with a neighbour |
| Git or Node will not install | Use github.dev or the pencil icon on github.com; Actions does the testing |
| Slow or no internet | Run `npm start` and `npm test` locally, show your recording for the GitHub steps |
| GitHub Actions is queued or slow | Show your own earlier green and red runs while waiting |
| Pages takes long to publish | Continue with troubleshooting and come back to it |
| Many students are stuck at once | Demonstrate on the projector and let them finish at home with the README |

## Demo: a failing test

```bash
git switch -c demo/break-test
```

Change `Welcome to DevOps.` to `Welcome to IEEE.` in `site/utils.js`.

```bash
git commit -am "Demo: break the greeting test"
git push -u origin demo/break-test
```

Show the red CI run. `main` and the live site are not touched. Then update the expected text in `test/utils.test.js`, commit and push to show it turn green. Return with `git switch main`.
