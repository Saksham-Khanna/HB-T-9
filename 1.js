function scoped() {
  if (true) {
    var x = "Var - function scoped";
    let y = "Let - block scoped";
    const z = "Const - block scoped but fixed";

    console.log("Inside block:");
    console.log(x);
    console.log(y);
    console.log(z);
  }

  console.log("Outside block:");
  console.log(x);
}

scoped();