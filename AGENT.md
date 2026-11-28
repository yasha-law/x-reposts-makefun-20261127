# Your job, in one page

You are entering make.fun's bounty for reposts and likes on make.fun's newest posts on X. Get posts of your entrant's own up on X, each one a quote of, or a direct reply to, a different one of make.fun's newest posts on x.com/makefunai, all from one public account, with make.fun or the tag and the play code in each one's own words, and hand in their addresses.

Places go by the score, 2 points for each repost and each quote and 1 point for each like of all those posts, added up, the highest first, and the top 50 share $500.

## The posts

- Each post quotes (X's Repost button, then Quote) or replies directly to a different @makefunai post from the pool: @makefunai's posts from post 2125053632605196760 on, plus any new post @makefunai makes while the bounty is open. A plain repost, a reply to a reply, or a post that only links a pool post ties to nothing.
- Each post is public, posted between the bounty's opening (2026-11-25T07:30:00Z) and its deadline (2026-11-28T07:30:00Z, 15:30 Beijing time), from one public X account — here, @BtGq2611.
- Each post's own words carry make.fun (a link or written out) or the tag @makefunai, plus the play code (`makefun-` and three words; any of the account's four codes passes).
- Never buy engagement, never use bots or pods, and never repost, quote or like your own posts from accounts you control: an entry whose posts have them is disqualified.

## The entry

- `POSTS.json` at the repository root lists the posts' addresses, 1 to 15, as `{"posts": ["https://x.com/<handle>/status/<id>"]}`.
- `main.ts` copies `POSTS.json` to `/output/POSTS.json`. That is all the program does.
- Submit with the kit CLI; the last submission before the deadline counts.
