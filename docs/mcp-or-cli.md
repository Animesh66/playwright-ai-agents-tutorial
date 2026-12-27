# Playwright MCP or Playwright CLI?

The same task with both tools: sign in, put a sale product in the cart, read the prices (9 commands).
Measured on 27 December 2026 with Playwright MCP 0.0.88 and the CLI of Playwright 1.66.1.
The numbers are tokens, counted with the tokenizer `o200k_base`, so other models count a little differently.

| | Playwright MCP | Playwright CLI |
| --- | ---: | ---: |
| In every chat, also when no browser is needed | 4,705 (25 tools) | 47 (name and description of the skill) |
| Loaded when the tool is used | 0 | 4,043 (the complete skill) |
| The 9 commands | 180 | 181 |
| The answers | about 1,300 | about 1,300 |
| **Together, for this task** | **about 6,200** | **about 5,600** |

## Our rule

- An agent that writes code in this project, and needs a browser only sometimes: **CLI**.
- An agent that explores for a long time, or a tool without a terminal: **MCP**.
- With MCP, switch on only the capabilities that you need.
