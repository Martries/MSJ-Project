# Local development and release control

Use Git and Node with npm. Netlify pins Node 20. Check .nvmrc and installed package engines before changing versions. The following commands run from the project root unless stated otherwise.

    git clone --branch demo https://github.com/Martries/MSJ-Project.git
    cd MSJ-Project
    git status -sb
    npm ci
    git switch -c codex/community-update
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

    local feature → reviewed integration into demo
    GitHub demo → msjdemo → https://msjdemo.netlify.app/
    GitHub main → mysciencejourney-nextjs → mysciencejourney.com

Confirm both projects’ linked repository and production branches in Netlify before pushing. Run git fetch origin and git log --oneline origin/demo..HEAD. For a reviewed fast-forward from the local feature tip, git push origin HEAD:demo targets only demo. Stop on divergence. Inspect changes before reconciling.


Check the Deploys view for branch, SHA, log and publish directory out. Compare the published page with localhost and check robots.txt and noindex. A ready build can still serve an old page if publishing is locked. For a bad demo release open its last good deploy and use publish if authorized, then git revert the offending commit on demo and rerun the checks. Avoid history rewrites.


Production requires separate explicit approval. Prepare a reviewed demo-to-main comparison and rollback SHA. After approval use the repository review process, verify main context, production canonical and crawl settings. Never change production settings to fix demo.
