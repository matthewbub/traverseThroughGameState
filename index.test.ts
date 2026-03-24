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
const patternMatch = "loop_";

describe("traverseThroughGameState moves to the next game state as expected", () => {
  it("traverseThroughGameState moves to playerOnePick", () => {
    const result = traverseThroughGameState("gameStart", false, {
      gameStateOptions,
      loopPatternMatch: patternMatch,
    });
    expect(result).toBe("playerOnePick");
  });

  it("traverseThroughGameState moves to playerTwoPick", () => {
    const result = traverseThroughGameState("playerOnePick", false, {
      gameStateOptions,
      loopPatternMatch: patternMatch,
    });
    expect(result).toBe("playerTwoPick");
  });

  it("traverseThroughGameState moves to loop_playerOneAttack", () => {
    const result = traverseThroughGameState("playerTwoPick", false, {
      gameStateOptions,
      loopPatternMatch: patternMatch,
    });
    expect(result).toBe("loop_playerOneAttack");
  });

  it("traverseThroughGameState moves to loop_playerTwoAttack", () => {
    const result = traverseThroughGameState("loop_playerOneAttack", false, {
      gameStateOptions,
      loopPatternMatch: patternMatch,
    });
    expect(result).toBe("loop_playerTwoAttack");
  });

  // TODO: Implement loop test cases here...

  it("traverseThroughGameState moves to gameEnd", () => {
    const result = traverseThroughGameState("loop_playerTwoAttack", false, {
      gameStateOptions,
      loopPatternMatch: patternMatch,
    });
    expect(result).toBe("gameEnd");
  });
});
