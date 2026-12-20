# BSD article explorer

An embeddable, single-page widget for exploring the BlogLLM article
[896 Pages, 40 Lean Checks, Still Not a Solved Prize](https://blogllm.com/p/openai-bsd-896-pages-40-lean-checks),
about OpenAI's claimed proof of the rank part of the Birch and Swinnerton-Dyer conjecture.

It explains the problem first, then walks through the claim in six steps: the problem in plain words (elliptic curves, rank, the L-function idea), the claim, what was checked, what remains open, a curve you can try with live integer points and point counts modulo primes, and sources with the embed snippet.

![The problem panel](screenshots/problem.png)

![Trying the curve y^2 = x^3 + 17, with integer points and counts modulo primes](screenshots/curve.png)

Live URL: https://blogllm.com/widgets/bsd-article-explorer.html

## Embed

```html
<iframe src="https://blogllm.com/widgets/bsd-article-explorer.html" title="BSD article explorer" width="100%" height="880" style="border:0" loading="lazy" allow="clipboard-write"></iframe>
```

## Query parameters

| Param  | Values            | Default | Effect                |
|--------|-------------------|---------|-----------------------|
| `step` | 1 to 6            | 1       | Opens that step       |
| `a`    | integer -10 to 10 | -1      | Curve coefficient `a` |
| `b`    | integer -20 to 20 | 0       | Curve coefficient `b` |

Out-of-range numbers are clamped, decimals are rounded and non-numbers fall back to the default.

Example: `bsd-article-explorer.html?step=5&a=0&b=17`

## Self-host

Copy the `widget/` folder to any static host. Keep `curve.js` next to
`bsd-article-explorer.html`. There is no build step and there are no external assets.
Point the iframe `src` at your copy. The embed snippet shown inside the widget
still uses the blogllm.com URL, so edit it in the HTML if you want it to show yours.

## Tests

Requires Node 18 or newer.

```sh
npm test
```

The tests cover the math in `widget/curve.js`, not the page's interface.

## Honest limits

- It does not compute the rank of any curve.
- It does not compute L-functions.
- It does not check the claimed proof or any Lean code.
- Integer points are not rank. The search only covers x from -10 to 10.
- Point counts modulo primes are ingredients of the L-function, not the L-function itself.
- The article facts are a fixed snapshot and do not update.

## License

MIT
