//1-masala
// function numbers(arr){
//     let result =0
//     for (let i = 0; i < arr.length; i++) {
//      let son=arr[i]
//      if(son<0){
//         son=son
//      }
//      if(son%2===0){
//         son=son**2
//      }
//    result+=son

//     }
// return result
// }
// console.log(numbers([1,2,3,-4,-5]));

//2-masala
// function checkTwoArr(arr1, arr2) {
//     for (let i = 0; i < arr1.length; i++) {
//         if (arr2.includes(arr1[i])) {

//             return false
//         }
//     }
//     return true
// }
// console.log(checkTwoArr([1, 2, 3, 4], [2, 3]))

//3-masala
// function sortArray(arr1,arr2,word) {
//     let allLength =arr1.length+arr2.length
//     let result =[]
//     for (let i = 0; i < allLength; i++) {
//         result.push(word)
//     }
//     return result
// }
// console.log(sortArray([1, 10,13], [2, 3, 4], "javaskript"));

//4-masala
// function numberSplit(num){
//    let a=Math.floor(num/2)
//    let b=Math.ceil(num/2)
//    return[a,b]

// }
// console.log(numberSplit(30));

//5-masala
// function sortByLength(arr){
//     return arr.sort((a,b)=>a.length - b.length)

// }
// console.log(sortByLength(["a","ccc","dddd","bb"]));

//6-masala
// function numbers(arr) {
//     let result = []
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] % 2 == 0) {
//             result.push(arr[i])

//         }
//     }
//     result.sort((a,b)=>a-b)
//     for (let i = 0; i < arr.length; i++) {
//        result[i]=result[i]*2
//     }
//     return result
// }

// console.log(numbers([5, 2, 8, 1, 4, 7]));

//7-masala
// function reverseImage(matrix) {
//     let flat = matrix.flat().reverse()
//     let result =[]
//     let index =0
//     for (let i = 0; i < matrix.length; i++) {
//         result.push(flat.slice(index, index + matrix[i].length))
//         index += matrix[i].length
//     }
//     return result
// }
// console.log(
//     reverseImage([
//         [1, 2, 3],
//         [4, 5, 6],
//         [7, 8, 9]
//     ])
// )


//8-masala
// function toString(start,end){
//     const words=[
//         'zero','one','two','three','four','five','six','seven','eight','nine'
//     ]
//     let result=[]
//     for (let i = 0; i <= end; i++) {
//      result.push(words[i])
//     }
//     return result
// }
// console.log(toString(1,5));

//9-masala
// function addToArray(num) {
//     let result = []
//     let temp = []
//     for (let i = 1; i <= num; i++) {
//         temp.push(i)
//         if (temp.length === 3) {
//             result.push(temp)
//             temp = []
//         }
//     }
//     if (temp.length > 0) {
//         result.push(temp)
//     }
//     return result
// }
// console.log(addToArray(10));

