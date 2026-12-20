# Local development and release control

Use Git and Node with npm. Netlify pins Node 20. Check .nvmrc and installed package engines before changing versions. The following commands run from the project root unless stated otherwise.

    git clone --branch proposed-update https://github.com/Martries/MSJ-Project.git
    cd MSJ-Project
    git status -sb
    npm ci
    git switch proposed-update
    npm run dev

Open http://localhost:3000. Edit a route and check the updated view. Stop the development server before a production build.


## Every content and code update

    npm run images
    npm run lint
    npm run build
    npx tsc --noEmit
    npm run validate
    npx serve out

The last command may download the preview utility. Use its printed localhost URL. Check direct loads and refresh deep links. next start is unsuitable for output: export. Verify navigation, keyboard controls, images and content on mobile as well as desktop. Stop the preview before rebuilding.

    git status --short
    git diff --check
    git diff
    git add -- app data public/media public/images
    git diff --cached --stat
    git commit -m "Update reviewed community content"

Stage only files relevant to your update, including any reports or documentation intentionally changed. Never stage private material.


## GitHub and Netlify

    proposed-update    isolated modernization and review
    demo               msjdemo.netlify.app, reference only
    main               mysciencejourney.com, production only

Run git fetch origin and git status -sb. Check git log origin/proposed-update..HEAD and push only with git push origin proposed-update. Confirm preview commits and the non-indexing directive before sharing. Branch creation alone does not provision a site. Never use a production deploy to create a preview.

Demo commit 4192652 reverts the two modernization commits in one step. Its tree matches 16fbf45. The proposal retains 21fbe2e as an ancestor. A routine merge can omit the reverted work or conflict with it. After explicit approval, plan a separate integration that reverses the revert on an isolated branch and checks the full tree against the approved proposal. Do not merge a preview request. Production requires a separate decision.

For a broken preview inspect Netlify build logs and branch SHA, then revert only the faulty proposal commit and repeat validation. Leave the published demo and production deploys alone.
