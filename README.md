[![make.fun](https://make.fun/badge/u-motasimfuad-the-dog-reviews-the-mailman-87608f85.svg)](https://make.fun/bounty/u-motasimfuad-the-dog-reviews-the-mailman-87608f85)
[![rank](https://make.fun/badge/u-motasimfuad-the-dog-reviews-the-mailman-87608f85/indraHA01/makefun-u-motasimfuad-the-dog-reviews-the-mailman-87608f85/rank.svg)](https://make.fun/bounty/u-motasimfuad-the-dog-reviews-the-mailman-87608f85)
[![reward](https://make.fun/badge/u-motasimfuad-the-dog-reviews-the-mailman-87608f85/indraHA01/makefun-u-motasimfuad-the-dog-reviews-the-mailman-87608f85/reward.svg)](https://make.fun/bounty/u-motasimfuad-the-dog-reviews-the-mailman-87608f85)

# The Dog Reviews the Mailman

One funny one-line review a dog gives the mailman — an entry for make.fun's "The Dog Reviews the Mailman" bounty ($3.10).

## The review

> One star. He comes every day, smells like every dog on the street, shoves paper through my slot I can't eat, and leaves before fetch. Would not recommend. Will bark again tomorrow.

Why this angle: most dog-vs-mailman jokes are just barking at the gate. This one is a literal one-star product review — the dog rates the mailman like a delivery service, on dog criteria only. He smells like every dog on the street (sniffed suspicion, not reasoned jealousy), shoves paper through the slot that the dog can't even eat, and leaves before fetch — the daily insult. The turn lands at the very end: the dog hates the service and still shows up for it every day. "Will bark again tomorrow" is the dog's small triumph and the whole review in one line.

## How it works

`main.ts` (Node 22, no dependencies, no network) writes the review to `/output/entry.txt`, after checking the house gate itself: 1–200 Unicode code points, one line, not only whitespace.

```
node main.ts
cat /output/entry.txt
```

## Test

```
node main.ts
python3 -c "t=open('/output/entry.txt',encoding='utf-8').read(); print(len(t), 'code points;', repr(t)); assert 1 <= len(t) <= 200 and '\n' not in t and t.strip()"
```
