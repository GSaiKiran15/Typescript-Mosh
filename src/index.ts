let array: number[] = [1, 2, 3]; //array
let tuple: [number, string]; // tuple

const enum Size {
  Small = 1,
  Medium,
  Large,
}
let mySize: Size = Size.Medium;
console.log(mySize);

function taxReturns(income: number, taxYear: number): number {
  if (taxYear < 2022) 
    return income * 1.2;
  return income * 1.5;
}

taxReturns(10_000, 2025);