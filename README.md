# SUNSET STREET · Pass to Power

![make.fun](https://make.fun/badge/best-soccer-game-20261207-1600.svg)
![Rank](https://make.fun/badge/best-soccer-game-20261207-1600/RenaldiRenaldi/best-soccer-game-20261207/rank.svg)
![Reward](https://make.fun/badge/best-soccer-game-20261207-1600/RenaldiRenaldi/best-soccer-game-20261207/reward.svg)

An original 2v2 beach football cup for the [best soccer game competition](https://make.fun/bounty/best-soccer-game-20261207-1600).

Play OBI and KIKI against three rivals on one sunset court. Chain three passes, enter the box, and release a fire shot. First to five or the leader after 90 seconds wins. Draws go to golden goal. A loss lets you retry the same rival.

Run `node serve.ts`, then open http://localhost:8080. No dependencies, build step, fonts, assets or runtime network access. Node 22.18+ packages the static game with `node main.ts`; `MAKEFUN_OUTPUT_DIR` chooses the output directory.

Controls: WASD / arrows move; X pass; hold Space then release to shoot; Shift sprint; Z timed press; Escape / P pause; M mute. Enter starts, continues or retries. R restarts the cup from results. Touch controls use the same actions.

Every completed pass restores stamina and adds FLOW. Interceptions and steals break the opponent's chain. Fire shots need FLOW 3 inside the attacking box. Goal points are 100 × chain length × consecutive-goal streak; immediate volleys double that. Goals, points, stamina, power and FLOW are shown separately.

The code is split by responsibility under `game/src/`. All visual art is painted in Canvas and all audio is synthesized locally. Screenshot scenes are deterministic rehearsals through the actual soccer rules, not alternative painted mockups.

Deterministic scenes: `?shot=cover`, `?shot=cup`, `?shot=pass`, `?shot=win`. The cover rehearses eight actual goals to reach 4–4, and the champion scene wins all three cup matches through the scoring rules.

Licensed MIT. Build evidence and transcript bundle are recorded before handoff; this repository does not submit or seal an entry automatically.
