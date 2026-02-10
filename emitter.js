const { interval, timer } = require("rxjs");
const { map, takeUntil } = require("rxjs/operators");

module.exports = interval(1000).pipe(
  takeUntil(timer(7000)),
  map((index) => {
    if (index >= 5) {
      throw Error("Explosion!");
    }
    return "tick";
  })
);
