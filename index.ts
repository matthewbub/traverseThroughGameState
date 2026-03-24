export type Options = {
  gameStateOptions: string[];
  loopPatternMatch: string;
};

export function traverseThroughGameState(
  currentGameState: string,
  pass: boolean,
  options: Options,
): string {
  let nextGameState: string | "" = "";
  const { gameStateOptions, loopPatternMatch } = options;

  // this is a game state loop
  let indexOfCurrentPos = gameStateOptions.findIndex(
    (sliceOfGameState: string) => sliceOfGameState === currentGameState,
  );

  console.log({
    dev: "dev",
    currentGameState, // startGame
    indexOfCurrentPos, // -1
    gameStateOptions, // [..]
  });
  const isAtTheEndOfGame =
    currentGameState === gameStateOptions[gameStateOptions.length - 1];
  if (isAtTheEndOfGame) {
    // restart at the start
    nextGameState = gameStateOptions[0] as string;
  } else {
    nextGameState = gameStateOptions[indexOfCurrentPos + 1] as string;
    console.log("nextGameState", nextGameState);
  }

  return nextGameState;
}

// .. but the actual return val is gameStart
