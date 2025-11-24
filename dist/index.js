"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let array = [1, 2, 3];
let tuple;
var Size;
(function (Size) {
    Size[Size["Small"] = 1] = "Small";
    Size[Size["Medium"] = 2] = "Medium";
    Size[Size["Large"] = 3] = "Large";
})(Size || (Size = {}));
let mySize = Size.Medium;
console.log(mySize);
function taxReturns(income, taxYear) {
    if (taxYear < 2022)
        return income * 1.2;
    return income * 1.5;
}
taxReturns(10_000, 2025);
//# sourceMappingURL=index.js.map