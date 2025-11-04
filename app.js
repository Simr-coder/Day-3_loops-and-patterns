process.stdin.on("data", (chunk) => {
  main(chunk.toString());
});

/*//1.Print Right-Angled Star Triangle
function main(input){
    const num=parseInt(input)
    let i=1
//soln 1
// while(i<=num){
//     process.stdout.write('*'.repeat(i)+'\n')
//     i++
// }
//soln 2
while(i<=num){
    let j=1
    while(j<=i){
    process.stdout.write('*')
    j++
 }
 process.stdout.write('\n')
    i++
}
}*/

/*//2.Print Inverted Right-Angled Triangl
function main(input){
    const num=parseInt(input)
    let i=1
//soln 1
// while(i<=num){
//     process.stdout.write('*'.repeat(num-i+1)+'\n')
//     i++
// }
//soln 2
while(i<=num){
    let j=num
    while(j>=i){
    process.stdout.write('*')
    j--
 }
 process.stdout.write('\n')
    i++
}
}e*/

/*//3.Print Pyramid Pattern
function main(input){
    const num=parseInt(input)
    let i=1
//soln 1
// while(i<=2*num){
//     const op=' '.repeat(((2*num-1)-i)/2)+'*'.repeat(i)+' '.repeat(((2*num-1)-i)/2)
//     process.stdout.write(op+'\n')
//     i+=2
// }
//soln 2
while(i<2*num){
    let j=(2*num-1-i)/2
      while(j>=1){
    process.stdout.write(' ')
    j--
 } 
    j=i
    while(j>=1){
    process.stdout.write('*')
    j--
 }
 process.stdout.write('\n')
    i+=2
}
}*/

/*//4.Print Inverted Pyramid Pattern
function main(input){
    const num=parseInt(input)
    let i=1
// soln 1
while(i<=2*num){
    const op=' '.repeat((i-1)/2)+'*'.repeat(2*num-i)
    process.stdout.write(op+'\n')
    i+=2
}
//soln 2
// while(i<2*num){
//     let j=(i-1)/2
//       while(j>=1){
//     process.stdout.write(' ')
//     j--
//  } 
//     j=2*num-i
//     while(j>=1){
//     process.stdout.write('*')
//     j--
//  }
//  process.stdout.write('\n')
//     i+=2
// }
}*/

/*//5.Print Hollow Square Pattern
function main(input) {
  const num = parseInt(input);
  let i = 1;
  // soln 1
  // while(i<=num){
  //     let op
  //     if(i!==1 && i!==num)
  //         op='*'+' '.repeat(num-2) +'*'
  //     else
  //         op='*'.repeat(num)
  //     process.stdout.write(op+'\n')
  //     i++
  // }
  //soln 2
  while (i <= num) {
    process.stdout.write('*')
    j = num-2;
    while (j >= 1) {
        if (i == 1 || i == num) 
            process.stdout.write("*");
        else
            process.stdout.write(" ");
        j--;      
    }
    process.stdout.write("*\n");
    i ++;
  }
}*/

/*//6.Print Hollow Pyramid Pattern
function main(input) {
  const num = parseInt(input);
  let i = 1;

  while(i<=2*num){
      let op
    if(i==1 || i ==(2*num-1))
        op=' '.repeat((2*num-1-i)/2)+'*'.repeat(i)
    else
      op=' '.repeat((2*num-1-i)/2) +'*'+' '.repeat(i-2) +'*'
    process.stdout.write(op+'\n')
      i+=2
  }
}*/


/*//7.Print Alternating Binary Triangle
function main(input) {
  const num = parseInt(input);
  let i = 1;
  
  while(i<=num){
      let bin=(i%2)==0?'0':'1'
      let op=''
      let j=1
    while(j<=i){
        op+=bin
        j++
       bin= bin=='1'?'0':'1'
    }
    process.stdout.write(op+'\n')
      i++
  }
}*/



/*//my extra
//Print Horizontal Alternate Binary
function main(input) {
  const num = parseInt(input);
  let i = 1;
  let bin='1'

  while(i<=num){
      let op=''
      let j=1
    while(j<=i){
        op+=bin
        j++
       bin= bin=='1'?'0':'1'
    }
    process.stdout.write(op+'\n')
      i++
  }
}*/
//if k andar const let
