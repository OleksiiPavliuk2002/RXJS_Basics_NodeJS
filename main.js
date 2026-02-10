const { map, catchError } = require("rxjs");
const { of } = require("rxjs");
const clock$ = require("./emitter");

let position = 0;

const subscription = clock$
  .pipe(
    map((value) => {
      position++;
      return position % 2 === 0 ? "tock" : value;
    }),
    catchError((error) => {
      return of(error.message);
    })
  )
  .subscribe({
    next: (value) => {
      console.log(value);
    },
    error: (error) => {
      console.log(error.message);
    },
    complete: () => {
      console.log("Observer got a complete notification");
    },
  });

module.exports = subscription;
