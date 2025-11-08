process.stdin.on("data", (chunk) => {
  main(chunk.toString());
});

/*//1.Print Hollow Inverted Pyramid
function main(input){
    const num=parseInt(input)
//s1(cond same, inside code different)
// let i=1
// while(i<2*num){
//  let op
//  if(i==1 || i == (2*num-1))
//     op=' '.repeat((i-1)/2)+'*'.repeat(2*num-i)
// else
//     op=' '.repeat((i-1)/2)+'*'+' '.repeat(2*num-i-2) +'*'
//  process.stdout.write(`${op}\n`)
// i+=2
// }

//s2(only changing while condition in previous one's and inside code remain same)
let i=2*num-1
while(i>=1){
 let op
if(i==1 || i ==(2*num-1))
   op=' '.repeat((2*num-1-i)/2)+'*'.repeat(i)
else
 op=' '.repeat((2*num-1-i)/2) +'*'+' '.repeat(i-2) +'*'
process.stdout.write(op+'\n')
 i-=2
}
}*/

/*//2.Print Butterfly Pattern
function main(input){
    const num=parseInt(input)
//s1
let i=1
while(i<2*num){
 let op
 if(i==num)
    op='*'.repeat(2*num-1)
else if(i<num)
    op='*'.repeat(i)+' '.repeat(2*num-2*i-1) +'*'.repeat(i)
  else
    op='*'.repeat(2*num-i)+' '.repeat(2*i-2*num-1) +'*'.repeat(2*num-i)

 process.stdout.write(`${op}\n`)
i++
}

}*/


/*//3.Print Diamond Pattern
function main(input){
  const num=parseInt(input)
  let i=1
  while(i<2*num){
    let op
 if(i==num)
  op='*'.repeat(2*num-1)
else if(i<num)
  op=' '.repeat(num-i)+'*'.repeat(2*i-1) 
else
  op=' '.repeat(i-num)+'*'.repeat((2*num-1)-2*(i-num))
process.stdout.write(`${op}\n`)
i++
}
}*/

/*//4.Print Hourglass Pattern
function main(input){
    const num=parseInt(input)
let i=1
while(i<2*num){
 let op
   if(i<num)
    op=' '.repeat(i-1)+'*'.repeat(2*num-2*i+1) 
  else
    op=' '.repeat(num-(i-num)-1)+'*'.repeat(2*(i-num)+1)
 process.stdout.write(`${op}\n`)
i++
}
}*/

/*//5.Print Hollow Diamond Pattern
function main(input){
    const num=parseInt(input)
let i=1
while(i<2*num){
 let op
  if(i==1 || i== (2*num-1))
    op=' '.repeat(num-1)+'*'
  else if(i<num)
    op= ' '.repeat(num-i) +'*'+' '.repeat(2*(i-1)-1) +'*'
  else
    op= ' '.repeat(i-num) +'*'+' '.repeat(2*(num-1)-1-2*(i-num)) +'*'
 process.stdout.write(`${op}\n`)
i++
}
}*/

/*//6.Print Rhombus Pattern
function main(input){
    const num=parseInt(input)
let i=1
while(i<=num){
 let op
    op= ' '.repeat(num-i) +'*'.repeat(num) 
 process.stdout.write(`${op}\n`)
i++
}
}*/


/*//7.Print Multiplication Table (Single and Upto N)*/
function main(input){
   const [str,,n]=input.split(' ')
    const num=parseInt(n)
let i=str.toLowerCase() == 'upto'? 1:num
while(i<=num){
  let j=1
 process.stdout.write(`Table of ${i}\n`)
 while(j<=10){
    process.stdout.write(`${i} X ${j} = ${i*j}\n`)
    j++
}
process.stdout.write(`\n`)
i++
}
}