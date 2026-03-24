import { traverseThroughGameState } from "./index";
import { describe, it, expect } from "vitest";

const gameStateOptions = [
  "gameStart",
  "playerOnePick",
  "playerTwoPick",
  "loop_playerOneAttack",
  "loop_playerTwoAttack",
  "gameEnd",
];

describe("traverseThroughGameState moves to the next game state as expected", () => {
  it("traverseThroughGameState moves to playerOnePick", () => {
    const result = traverseThroughGameState("gameStart", false, {
      gameStateOptions,
      loopPatternMatch: "loop_",
    });
    console.log("Res", result);

    expect(result).toBe("playerOnePick");
  });
});
