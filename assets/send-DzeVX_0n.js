import{jo as i,b as r}from"./index-C1Lv2Fuk.js";function s(e){return e.repo.toLowerCase().endsWith("-site")}function a(e){if(s(e))throw new Error(`Refusing to write feedback to ${e.owner}/${e.repo}: it is a public site repository.`)}function p(e,t,n){const o=n!==void 0&&n.pts!==t.pts?[i(n.pts,t.pts),e.trim()].filter(Boolean).join(`

`):e;return r(o,t)}async function c(e){return a(e.repo),{commentId:(await e.client.createIssueComment(e.repo,e.issueNumber,e.feedback.trimEnd())).id}}export{a,p as g,s as i,c as s};
